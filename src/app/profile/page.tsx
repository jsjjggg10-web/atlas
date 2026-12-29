"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { LayoutDashboard, BookOpen, GraduationCap, Settings, Mail, User, ShieldCheck, ArrowLeft } from "lucide-react";

export default function GenericProfilePage() {
  const { user } = useAuth();

  const roleLabel = user?.role === "admin" ? "مدير النظام" : user?.role === "teacher" ? "معلم" : "طالب";
  const dashboardHref =
    user?.role === "admin" ? "/admin" : user?.role === "teacher" ? "/teacher" : "/dashboard";

  const navItems = [
    { href: dashboardHref, label: "لوحة التحكم", icon: LayoutDashboard },
    ...(user?.role === "student"
      ? [{ href: "/dashboard/courses", label: "دوراتي", icon: BookOpen }]
      : []),
    { href: "/profile", label: "الملف الشخصي", icon: User },
  ];

  return (
    <AuthGuard>
      <DashboardShell title="الملف الشخصي" subtitle="معلومات حسابك وصلاحياتك في منصة أطلس." navItems={navItems}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-6 lg:col-span-2">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="h-24 w-24 rounded-full bg-primary-800 text-white flex items-center justify-center text-3xl font-extrabold shrink-0">
                {user?.name?.charAt(0) || "م"}
              </div>
              <div className="text-center sm:text-right flex-1">
                <h2 className="text-2xl font-extrabold text-primary-900 mb-1">{user?.name}</h2>
                <span className="badge bg-turquoise-50 text-turquoise-700 mb-3">{roleLabel}</span>
                {user?.title && <p className="text-sm text-slate-600 mb-3">{user.title}</p>}
                <p className="text-sm text-slate-600 leading-7">{user?.bio || "لم تتم إضافة نبذة عنك بعد."}</p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
                <Mail className="h-5 w-5 text-turquoise-600 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 mb-0.5">البريد الإلكتروني</p>
                  <p className="text-sm font-semibold text-primary-900 truncate" dir="ltr">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50">
                <ShieldCheck className="h-5 w-5 text-turquoise-600 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">نوع الحساب</p>
                  <p className="text-sm font-semibold text-primary-900">{roleLabel}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6 h-fit">
            <h3 className="font-bold text-primary-900 mb-4">وصول سريع</h3>
            <div className="space-y-3">
              <Link href={dashboardHref} className="flex items-center gap-3 p-3 rounded-xl bg-turquoise-50 text-turquoise-800 hover:bg-turquoise-100 transition font-semibold text-sm">
                <LayoutDashboard className="h-5 w-5" />
                الانتقال إلى لوحة التحكم
                <ArrowLeft className="h-4 w-4 mr-auto" />
              </Link>
              {user?.role === "student" && (
                <Link href="/dashboard/settings" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-primary-800 hover:bg-slate-100 transition font-semibold text-sm">
                  <Settings className="h-5 w-5 text-slate-500" />
                  تعديل المعلومات الشخصية
                </Link>
              )}
              <Link href="/courses" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-primary-800 hover:bg-slate-100 transition font-semibold text-sm">
                <BookOpen className="h-5 w-5 text-slate-500" />
                تصفح الدورات
              </Link>
              <Link href="/dashboard/certificates" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-primary-800 hover:bg-slate-100 transition font-semibold text-sm">
                <GraduationCap className="h-5 w-5 text-slate-500" />
                الشهادات
              </Link>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
