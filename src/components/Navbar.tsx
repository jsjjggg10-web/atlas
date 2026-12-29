"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BookOpen, Menu, X, LogOut, User, LayoutDashboard, ChevronDown } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/courses", label: "الدورات" },
  { href: "/teachers", label: "المعلمون" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "اتصل بنا" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);

  const dashboardHref =
    user?.role === "admin" ? "/admin" : user?.role === "teacher" ? "/teacher" : "/dashboard";

  const dashboardLabel =
    user?.role === "admin" ? "لوحة الإدارة" : user?.role === "teacher" ? "لوحة المعلم" : "لوحتي التعليمية";

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 shadow-sm">
      <div className="container-page">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-800 text-white shadow-md group-hover:bg-primary-700 transition">
              <BookOpen className="h-6 w-6" />
            </span>
            <div className="leading-tight">
              <span className="block text-2xl font-extrabold text-primary-900 tracking-tight">أطلس</span>
              <span className="block text-[11px] font-semibold text-turquoise-700 -mt-0.5">منصة التعليم العربية</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-semibold transition-colors",
                    active ? "text-turquoise-700 bg-turquoise-50" : "text-primary-800 hover:text-turquoise-700 hover:bg-slate-50"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 hover:bg-slate-50 transition"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-turquoise-100 text-turquoise-800 text-sm font-bold">
                    {user.name.charAt(0)}
                  </span>
                  <span className="text-sm font-semibold text-primary-900 max-w-[120px] truncate">{user.name}</span>
                  <ChevronDown className="h-4 w-4 text-slate-500" />
                </button>
                {userMenu && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-slate-100 bg-white shadow-lg p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 mb-2">
                      <p className="text-sm font-bold text-primary-900 truncate">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link
                      href={dashboardHref}
                      onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-primary-800 hover:bg-slate-50"
                    >
                      <LayoutDashboard className="h-4 w-4 text-turquoise-600" />
                      {dashboardLabel}
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setUserMenu(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-primary-800 hover:bg-slate-50"
                    >
                      <User className="h-4 w-4 text-turquoise-600" />
                      الملف الشخصي
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-50"
                    >
                      <LogOut className="h-4 w-4" />
                      تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2.5 text-sm font-bold text-primary-800 hover:text-turquoise-700 transition">
                  تسجيل الدخول
                </Link>
                <Link href="/register" className="btn-primary !py-2.5 !px-5">
                  إنشاء حساب
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-primary-800 hover:bg-slate-50"
            onClick={() => setOpen((v) => !v)}
            aria-label="فتح القائمة"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-slate-100 py-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "px-4 py-3 rounded-lg text-sm font-semibold",
                      active ? "text-turquoise-700 bg-turquoise-50" : "text-primary-800 hover:bg-slate-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
              {user ? (
                <>
                  <div className="px-4 py-2 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-turquoise-100 text-turquoise-800 font-bold">
                      {user.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-primary-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                  <Link href={dashboardHref} onClick={() => setOpen(false)} className="mx-4 btn-primary !justify-center">
                    {dashboardLabel}
                  </Link>
                  <button
                    onClick={() => { logout(); setOpen(false); }}
                    className="mx-4 btn-secondary !justify-center !border-rose-200 !text-rose-700 hover:!bg-rose-50 hover:!text-rose-700"
                  >
                    تسجيل الخروج
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)} className="mx-4 btn-secondary !justify-center">
                    تسجيل الدخول
                  </Link>
                  <Link href="/register" onClick={() => setOpen(false)} className="mx-4 btn-primary !justify-center">
                    إنشاء حساب جديد
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

