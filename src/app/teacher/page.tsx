"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { courses } from "@/lib/data";
import { LayoutDashboard, BookOpen, Users, PlusCircle, Star, TrendingUp, Clock } from "lucide-react";

const navItems = [
  { href: "/teacher", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/teacher/courses", label: "دوراتي", icon: BookOpen },
  { href: "/teacher/students", label: "الطلاب", icon: Users },
];

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  // Demo: show courses by teacher t1 or first 2 as "my courses"
  const myCourses = courses.filter((c) => c.instructorName === user?.name).length > 0
    ? courses.filter((c) => c.instructorName === user?.name)
    : courses.slice(0, 2);

  const totalStudents = myCourses.reduce((a, c) => a + c.studentsCount, 0);
  const avgRating = myCourses.length ? (myCourses.reduce((a, c) => a + c.rating, 0) / myCourses.length).toFixed(1) : "0";

  const stats = [
    { label: "إجمالي الدورات", value: myCourses.length, icon: BookOpen, color: "bg-sky-50 text-sky-700" },
    { label: "إجمالي الطلاب", value: totalStudents.toLocaleString("ar-SA"), icon: Users, color: "bg-emerald-50 text-emerald-700" },
    { label: "متوسط التقييم", value: avgRating, icon: Star, color: "bg-amber-50 text-amber-700" },
    { label: "الإيرادات (تجريبي)", value: "١٢,٤٥٠ ر.س", icon: TrendingUp, color: "bg-turquoise-50 text-turquoise-700" },
  ];

  return (
    <AuthGuard roles={["teacher"]}>
      <DashboardShell
        title={`أهلاً، ${user?.name?.split(" ")[0] || "أستاذنا"} 👋`}
        subtitle="إدارة دوراتك ومتابعة طلابك من مكان واحد."
        navItems={navItems}
      >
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
          <div className="xl:col-span-2 card p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-lg font-extrabold text-primary-900">دوراتي الأخيرة</h2>
              <Link href="/teacher/courses" className="text-sm font-semibold text-turquoise-700 hover:text-turquoise-800">إدارة الدورات</Link>
            </div>
            <div className="space-y-4">
              {myCourses.map((course) => (
                <div key={course.id} className="flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                  <img src={course.image} alt={course.title} className="w-full sm:w-32 h-24 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-primary-900 text-sm mb-1 line-clamp-1">{course.title}</h3>
                    <p className="text-xs text-slate-500 mb-3">{course.category} • {course.level}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5 text-turquoise-600" />{course.studentsCount.toLocaleString("ar-SA")} طالب</span>
                      <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />{course.rating}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-turquoise-600" />{course.duration}</span>
                    </div>
                  </div>
                  <div className="self-start">
                    <span className="badge bg-emerald-50 text-emerald-700">منشورة</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-extrabold text-primary-900 mb-4">إجراءات سريعة</h2>
              <div className="space-y-3">
                <Link href="/teacher/courses?new=1" className="flex items-center gap-3 p-3 rounded-xl bg-turquoise-50 text-turquoise-800 hover:bg-turquoise-100 transition font-semibold text-sm">
                  <PlusCircle className="h-5 w-5" />
                  إنشاء دورة جديدة
                </Link>
                <Link href="/teacher/students" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-primary-800 hover:bg-slate-100 transition font-semibold text-sm">
                  <Users className="h-5 w-5 text-slate-500" />
                  متابعة الطلاب
                </Link>
                <Link href="/teacher/courses" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-primary-800 hover:bg-slate-100 transition font-semibold text-sm">
                  <BookOpen className="h-5 w-5 text-slate-500" />
                  إدارة المحتوى
                </Link>
              </div>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-extrabold text-primary-900 mb-4">آخر التقييمات</h2>
              <div className="space-y-4">
                {[
                  { name: "عبدالله القحطاني", text: "شرح ممتاز وواضح جداً، استفدت كثيراً.", rating: 5 },
                  { name: "ريم المطيري", text: "الدورة منظمة والمحتوى عملي.", rating: 5 },
                  { name: "سلمان العبدالله", text: "تجربة رائعة، أنصح بها بشدة.", rating: 4 },
                ].map((r, i) => (
                  <div key={i} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold text-primary-900">{r.name}</p>
                      <div className="flex text-amber-400">{[...Array(r.rating)].map((_, j) => <Star key={j} className="h-3 w-3 fill-amber-400" />)}</div>
                    </div>
                    <p className="text-xs text-slate-600 leading-6">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
