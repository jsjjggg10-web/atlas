"use client";

import Link from "next/link";
import { BookOpen, Clock, Award, TrendingUp, PlayCircle, ArrowLeft, CheckCircle2, BookMarked, GraduationCap, Settings, LayoutDashboard } from "lucide-react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { useApp } from "@/lib/app-context";
import { courses, getLessonsForCourse } from "@/lib/data";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "دوراتي", icon: BookMarked },
  { href: "/dashboard/certificates", label: "شهاداتي", icon: GraduationCap },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

export default function StudentDashboardPage() {
  const { user } = useAuth();
  const { enrollments } = useApp();

  const myCourses = enrollments
    .map((e) => {
      const course = courses.find((c) => c.id === e.courseId);
      return course ? { ...course, enrollment: e } : null;
    })
    .filter(Boolean) as ((typeof courses)[number] & { enrollment: (typeof enrollments)[number] })[];

  const completedCount = enrollments.filter((e) => e.completed).length;
  const inProgressCount = enrollments.filter((e) => !e.completed).length;
  const avgProgress = enrollments.length
    ? Math.round(enrollments.reduce((a, b) => a + b.progress, 0) / enrollments.length)
    : 0;

  const stats = [
    { label: "الدورات المسجلة", value: enrollments.length, icon: BookOpen, color: "bg-sky-50 text-sky-700" },
    { label: "دورات قيد التعلم", value: inProgressCount, icon: Clock, color: "bg-amber-50 text-amber-700" },
    { label: "دورات مكتملة", value: completedCount, icon: Award, color: "bg-emerald-50 text-emerald-700" },
    { label: "متوسط التقدم", value: `${avgProgress}%`, icon: TrendingUp, color: "bg-turquoise-50 text-turquoise-700" },
  ];

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell
        title={`مرحباً، ${user?.name?.split(" ")[0] || "طالبنا"} 👋`}
        subtitle="تابع تقدمك التعليمي وواصل رحلتك نحو النجاح."
        navItems={navItems}
      >
        {/* Stats */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-extrabold text-primary-900">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Continue learning */}
          <div className="xl:col-span-2 card p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-lg font-extrabold text-primary-900">تابع التعلم</h2>
              <Link href="/dashboard/courses" className="text-sm font-semibold text-turquoise-700 hover:text-turquoise-800 inline-flex items-center gap-1">
                عرض الكل <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            {myCourses.length === 0 ? (
              <div className="text-center py-10">
                <div className="h-14 w-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-primary-900 mb-2">لم تشترك في أي دورة بعد</h3>
                <p className="text-sm text-slate-600 mb-5">ابدأ رحلتك التعليمية الآن واستكشف دوراتنا المميزة.</p>
                <Link href="/courses" className="btn-primary !py-2.5">تصفح الدورات</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {myCourses.slice(0, 3).map((course) => {
                  const lessons = getLessonsForCourse(course.id);
                  const nextLesson = lessons.find((l) => !course.enrollment.completedLessons.includes(l.id)) || lessons[0];
                  return (
                    <div key={course.id} className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                      <img src={course.image} alt={course.title} className="w-full sm:w-36 h-24 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <p className="text-xs text-turquoise-700 font-semibold mb-1">{course.category}</p>
                            <h3 className="font-bold text-primary-900 text-sm line-clamp-1">{course.title}</h3>
                          </div>
                          <span className="text-xs font-bold text-primary-800 bg-primary-50 px-2 py-1 rounded-md shrink-0">
                            {course.enrollment.progress}%
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
                          <div className="h-full bg-turquoise-500 rounded-full" style={{ width: `${course.enrollment.progress}%` }} />
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs text-slate-500 truncate">
                            الدرس التالي: {nextLesson?.title || "اكتملت الدورة"}
                          </p>
                          <Link href={`/dashboard/courses/${course.id}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-turquoise-700 hover:text-turquoise-800 shrink-0">
                            <PlayCircle className="h-4 w-4" />
                            متابعة
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick tips / achievements */}
          <div className="card p-6">
            <h2 className="text-lg font-extrabold text-primary-900 mb-5">إنجازاتك</h2>
            <div className="space-y-4">
              {[
                { title: "إنشاء الحساب", done: true, desc: "مرحباً بك في أطلس!" },
                { title: "الاشتراك في أول دورة", done: enrollments.length > 0, desc: "سجّل في دورة لبدء التعلم." },
                { title: "إكمال أول درس", done: enrollments.some((e) => e.completedLessons.length > 0), desc: "شاهد درساً كاملاً." },
                { title: "إتمام دورة كاملة", done: completedCount > 0, desc: "أكمل جميع دروس دورة واحدة." },
                { title: "الحصول على شهادة", done: completedCount > 0, desc: "أتم دورة واحصل على شهادتك." },
              ].map((a) => (
                <div key={a.title} className="flex items-start gap-3">
                  <span className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${a.done ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"}`}>
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className={`text-sm font-semibold ${a.done ? "text-primary-900" : "text-slate-500"}`}>{a.title}</p>
                    <p className="text-xs text-slate-500">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <div className="bg-primary-900 text-white rounded-xl p-4">
                <p className="font-bold mb-1 text-white">نصيحة اليوم</p>
                <p className="text-xs text-slate-200 leading-6">خصص 20 دقيقة يومياً للتعلم. الاستمرارية الصغيرة تصنع فرقاً كبيراً.</p>
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
