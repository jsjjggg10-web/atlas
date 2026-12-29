"use client";

import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { useApp } from "@/lib/app-context";
import { courses } from "@/lib/data";
import { BookMarked, GraduationCap, Settings, LayoutDashboard, Mail, User, BookOpen, Award, Calendar } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "دوراتي", icon: BookMarked },
  { href: "/dashboard/certificates", label: "شهاداتي", icon: GraduationCap },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

export default function ProfilePage() {
  const { user } = useAuth();
  const { enrollments } = useApp();

  const completed = enrollments.filter((e) => e.completed).length;
  const totalLessonsDone = enrollments.reduce((acc, e) => acc + e.completedLessons.length, 0);

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell title="الملف الشخصي" subtitle="نظرة عامة على معلوماتك ونشاطك التعليمي." navItems={navItems}>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="card p-6 xl:col-span-1">
            <div className="text-center">
              <div className="h-24 w-24 rounded-full bg-primary-800 text-white flex items-center justify-center text-3xl font-extrabold mx-auto mb-4">
                {user?.name?.charAt(0) || "م"}
              </div>
              <h2 className="text-xl font-extrabold text-primary-900">{user?.name}</h2>
              <p className="text-sm text-turquoise-700 font-medium mt-1">{user?.title || "طالب في منصة أطلس"}</p>
              <p className="text-sm text-slate-600 leading-7 mt-4">{user?.bio || "لم تتم إضافة نبذة بعد. يمكنك تحديث ملفك الشخصي من صفحة الإعدادات."}</p>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-100 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-600">
                <Mail className="h-4 w-4 text-turquoise-600" />
                <span dir="ltr" className="truncate">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <User className="h-4 w-4 text-turquoise-600" />
                <span>حساب طالب</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600">
                <Calendar className="h-4 w-4 text-turquoise-600" />
                <span>عضو في منصة أطلس</span>
              </div>
            </div>
          </div>

          <div className="xl:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="card p-5">
                <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-3"><BookOpen className="h-5 w-5" /></div>
                <p className="text-2xl font-extrabold text-primary-900">{enrollments.length}</p>
                <p className="text-sm text-slate-500 mt-1">دورة مسجلة</p>
              </div>
              <div className="card p-5">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3"><Award className="h-5 w-5" /></div>
                <p className="text-2xl font-extrabold text-primary-900">{completed}</p>
                <p className="text-sm text-slate-500 mt-1">شهادة مكتسبة</p>
              </div>
              <div className="card p-5">
                <div className="h-10 w-10 rounded-xl bg-turquoise-50 text-turquoise-700 flex items-center justify-center mb-3"><GraduationCap className="h-5 w-5" /></div>
                <p className="text-2xl font-extrabold text-primary-900">{totalLessonsDone}</p>
                <p className="text-sm text-slate-500 mt-1">درس مكتمل</p>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-bold text-primary-900 mb-4">الدورات الحالية</h3>
              {enrollments.length === 0 ? (
                <p className="text-sm text-slate-500">لم تشترك في أي دورة بعد.</p>
              ) : (
                <div className="space-y-4">
                  {enrollments.map((e) => {
                    const course = courses.find((c) => c.id === e.courseId);
                    if (!course) return null;
                    return (
                      <div key={e.courseId}>
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <p className="text-sm font-semibold text-primary-900 truncate">{course.title}</p>
                          <span className="text-xs font-bold text-slate-600">{e.progress}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-turquoise-500 rounded-full" style={{ width: `${e.progress}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
