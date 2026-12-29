"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { User, Role } from "@/types";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface StoredUser extends User {
  password?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; role?: Role; error?: string }>;
  register: (data: { name: string; email: string; password: string; role: Role }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = "atlas_users";
const SESSION_KEY = "atlas_session";

const defaultUsers: StoredUser[] = [
  {
    id: "u-student-1",
    name: "أحمد محمد",
    email: "student@atlas.sa",
    password: "123456",
    role: "student",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    title: "طالب",
    bio: "طالب شغوف بتعلم المهارات الرقمية واللغات.",
  },
  {
    id: "u-teacher-1",
    name: "د. سارة الأحمد",
    email: "teacher@atlas.sa",
    password: "123456",
    role: "teacher",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
    title: "معلمة لغة إنجليزية",
    bio: "خبيرة في تعليم اللغة الإنجليزية لأكثر من 12 عاماً.",
  },
  {
    id: "u-admin-1",
    name: "مدير المنصة",
    email: "admin@atlas.sa",
    password: "123456",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
    title: "مدير النظام",
    bio: "مشرف عام على منصة أطلس التعليمية.",
  },
];

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function stripPassword(user: StoredUser): User {
  const { password, ...rest } = user;
  void password;
  return rest;
}

function seedUsers(): StoredUser[] {
  if (typeof window === "undefined") return defaultUsers;
  const existing = safeParse<StoredUser[] | null>(localStorage.getItem(USERS_KEY), null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    // ensure defaults exist (by email)
    const emails = new Set(existing.map((u) => u.email.toLowerCase()));
    const merged = [...existing];
    for (const d of defaultUsers) {
      if (!emails.has(d.email.toLowerCase())) merged.push(d);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(merged));
    return merged;
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      // Try Supabase session first if configured
      if (isSupabaseConfigured()) {
        const supabase = createClient();
        if (supabase) {
          const { data } = await supabase.auth.getUser();
          if (data.user) {
            const meta = (data.user.user_metadata || {}) as Record<string, string>;
            const mapped: User = {
              id: data.user.id,
              name: meta.name || data.user.email?.split("@")[0] || "مستخدم",
              email: data.user.email || "",
              role: (meta.role as Role) || "student",
              avatar: meta.avatar,
              title: meta.title,
            };
            setUser(mapped);
            setLoading(false);
            return;
          }
        }
      }

      // Fallback: local demo auth
      const users = seedUsers();
      const sessionId = localStorage.getItem(SESSION_KEY);
      if (sessionId) {
        const found = users.find((u) => u.id === sessionId);
        if (found) setUser(stripPassword(found));
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured()) {
      const supabase = createClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });
        if (error || !data.user) {
          return { ok: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
        }
        const meta = (data.user.user_metadata || {}) as Record<string, string>;
        const mapped: User = {
          id: data.user.id,
          name: meta.name || data.user.email?.split("@")[0] || "مستخدم",
          email: data.user.email || normalizedEmail,
          role: (meta.role as Role) || "student",
          avatar: meta.avatar,
          title: meta.title,
        };
        setUser(mapped);
        return { ok: true, role: mapped.role };
      }
    }

    const users = seedUsers();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail && u.password === password);
    if (!found) {
      return { ok: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
    }
    localStorage.setItem(SESSION_KEY, found.id);
    const clean = stripPassword(found);
    setUser(clean);
    return { ok: true, role: clean.role };
  };

  const register = async (data: { name: string; email: string; password: string; role: Role }) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (!data.name.trim() || !normalizedEmail || data.password.length < 6) {
      return { ok: false, error: "يرجى التأكد من إدخال جميع البيانات بشكل صحيح (كلمة المرور 6 أحرف على الأقل)." };
    }

    if (isSupabaseConfigured()) {
      const supabase = createClient();
      if (supabase) {
        const { data: res, error } = await supabase.auth.signUp({
          email: normalizedEmail,
          password: data.password,
          options: {
            data: { name: data.name, role: data.role },
          },
        });
        if (error) {
          return { ok: false, error: "تعذر إنشاء الحساب. قد يكون البريد مستخدماً من قبل." };
        }
        if (res.user) {
          const mapped: User = {
            id: res.user.id,
            name: data.name,
            email: normalizedEmail,
            role: data.role,
          };
          setUser(mapped);
          return { ok: true };
        }
      }
    }

    const users = seedUsers();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: "هذا البريد الإلكتروني مسجل بالفعل." };
    }
    const newUser: StoredUser = {
      id: `u-${Date.now()}`,
      name: data.name.trim(),
      email: normalizedEmail,
      password: data.password,
      role: data.role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name.trim())}&background=0B2B4A&color=fff&bold=true`,
      title: data.role === "teacher" ? "معلم جديد" : "طالب جديد",
    };
    const next = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(next));
    localStorage.setItem(SESSION_KEY, newUser.id);
    setUser(stripPassword(newUser));
    return { ok: true };
  };

  const logout = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      if (supabase) await supabase.auth.signOut();
    }
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const updateProfile = (patch: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...patch };
    setUser(updated);
    const users = seedUsers();
    const next = users.map((u) => (u.id === user.id ? { ...u, ...patch } : u));
    localStorage.setItem(USERS_KEY, JSON.stringify(next));
  };

  const value = useMemo(() => ({ user, loading, login, register, logout, updateProfile }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

