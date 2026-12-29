"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./auth-context";

export interface Enrollment {
  courseId: string;
  enrolledAt: string;
  progress: number; // 0-100
  completedLessons: string[];
  completed: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface AppContextType {
  enrollments: Enrollment[];
  enrolledCourseIds: string[];
  enroll: (courseId: string) => { ok: boolean; message: string };
  unenroll: (courseId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string, totalLessons: number) => void;
  getEnrollment: (courseId: string) => Enrollment | undefined;
  bookmarks: string[];
  toggleBookmark: (courseId: string) => void;
  isBookmarked: (courseId: string) => boolean;
  contactMessages: ContactMessage[];
  addContactMessage: (msg: Omit<ContactMessage, "id" | "createdAt">) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function keyFor(userId: string | undefined, suffix: string) {
  return `atlas_${suffix}_${userId || "guest"}`;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);

  // Load per-user data
  useEffect(() => {
    if (typeof window === "undefined") return;
    const e = localStorage.getItem(keyFor(user?.id, "enrollments"));
    const b = localStorage.getItem(keyFor(user?.id, "bookmarks"));
    const c = localStorage.getItem("atlas_contact_messages");
    setEnrollments(e ? JSON.parse(e) : []);
    setBookmarks(b ? JSON.parse(b) : []);
    setContactMessages(c ? JSON.parse(c) : []);
  }, [user?.id]);

  const persistEnrollments = (next: Enrollment[]) => {
    setEnrollments(next);
    if (typeof window !== "undefined") localStorage.setItem(keyFor(user?.id, "enrollments"), JSON.stringify(next));
  };
  const persistBookmarks = (next: string[]) => {
    setBookmarks(next);
    if (typeof window !== "undefined") localStorage.setItem(keyFor(user?.id, "bookmarks"), JSON.stringify(next));
  };

  const enroll = (courseId: string) => {
    if (!user) return { ok: false, message: "يرجى تسجيل الدخول أولاً للاشتراك في الدورة." };
    if (user.role !== "student") return { ok: false, message: "الاشتراك في الدورات متاح لحسابات الطلاب فقط." };
    if (enrollments.some((e) => e.courseId === courseId)) {
      return { ok: false, message: "أنت مشترك في هذه الدورة بالفعل." };
    }
    const next: Enrollment[] = [
      ...enrollments,
      { courseId, enrolledAt: new Date().toISOString(), progress: 0, completedLessons: [], completed: false },
    ];
    persistEnrollments(next);
    return { ok: true, message: "تم الاشتراك في الدورة بنجاح! يمكنك البدء بالتعلم الآن." };
  };

  const unenroll = (courseId: string) => {
    persistEnrollments(enrollments.filter((e) => e.courseId !== courseId));
  };

  const toggleLessonComplete = (courseId: string, lessonId: string, totalLessons: number) => {
    const next = enrollments.map((e) => {
      if (e.courseId !== courseId) return e;
      const exists = e.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? e.completedLessons.filter((l) => l !== lessonId)
        : [...e.completedLessons, lessonId];
      const progress = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;
      return { ...e, completedLessons, progress, completed: progress >= 100 };
    });
    persistEnrollments(next);
  };

  const getEnrollment = (courseId: string) => enrollments.find((e) => e.courseId === courseId);

  const toggleBookmark = (courseId: string) => {
    const next = bookmarks.includes(courseId) ? bookmarks.filter((id) => id !== courseId) : [...bookmarks, courseId];
    persistBookmarks(next);
  };
  const isBookmarked = (courseId: string) => bookmarks.includes(courseId);

  const addContactMessage = (msg: Omit<ContactMessage, "id" | "createdAt">) => {
    const next: ContactMessage[] = [
      { ...msg, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() },
      ...contactMessages,
    ];
    setContactMessages(next);
    if (typeof window !== "undefined") localStorage.setItem("atlas_contact_messages", JSON.stringify(next));
  };

  const value = useMemo(
    () => ({
      enrollments,
      enrolledCourseIds: enrollments.map((e) => e.courseId),
      enroll,
      unenroll,
      toggleLessonComplete,
      getEnrollment,
      bookmarks,
      toggleBookmark,
      isBookmarked,
      contactMessages,
      addContactMessage,
    }),
    [enrollments, bookmarks, contactMessages, user]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

