"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { LayoutDashboard, BookOpen, Users, Search, Star, MessageSquare, Award } from "lucide-react";

const navItems = [
  { href: "/teacher", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/teacher/courses", label: "دوراتي", icon: BookOpen },
  { href: "/teacher/students", label: "الطلاب", icon: Users },
];

const demoStudents = [
  { id: 1, name: "أحمد محمد", course: "إتقان اللغة الإنجليزية", progress: 78, grade: "ممتاز", lastActive: "اليوم" },
  { id: 2, name: "ريم المطيري", course: "تطوير تطبيقات الويب", progress: 92, grade: "ممتاز", lastActive: "أمس" },
  { id: 3, name: "عبدالله القحطاني", course: "إتقان اللغة الإنجليزية", progress: 45, grade: "جيد جداً", lastActive: "قبل يومين" },
  { id: 4, name: "نوف السبيعي", course: "تطوير تطبيقات الويب", progress: 100, grade: "ممتاز", lastActive: "اليوم" },
  { id: 5, name: "فيصل الدوسري", course: "إتقان اللغة الإنجليزية", progress: 30, grade: "جيد", lastActive: "قبل 3 أيام" },
  { id: 6, name: "سارة الغامدي", course: "تطوير تطبيقات الويب", progress: 65, grade: "جيد جداً", lastActive: "أمس" },
];

export default function TeacherStudentsPage() {
  const [query, setQuery] = useState("");
  const [evaluations, setEvaluations] = useState<Record<number, string>>({});
  const [notice, setNotice] = useState("");

  const filtered = demoStudents.filter((s) =>
    s.name.includes(query.trim()) || s.course.includes(query.trim())
  );

  const evaluate = (id: number, name: string) => {
    const current = evaluations[id] || "ممتاز";
    const grades = ["ممتاز", "جيد جداً", "جيد", "يحتاج متابعة"];
    const next = grades[(grades.indexOf(current) + 1) % grades.length];
    setEvaluations((p) => ({ ...p, [id]: next }));
    setNotice(`تم تحديث تقييم الطالب ${name} إلى «${next}»`);
    setTimeout(() => setNotice(""), 3000);
  };

  return (
    <AuthGuard roles={["teacher"]}>
      <DashboardShell title="الطلاب والتقييم" subtitle="تابع تقدم طلابك وقيّم أداءهم." navItems={navItems}>
        {notice && <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm font-medium">{notice}</div>}

        <div className="card p-5 mb-6">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث باسم الطالب أو الدورة..." className="input-field pr-12" />
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[680px]">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-right font-bold px-5 py-4">الطالب</th>
                  <th className="text-right font-bold px-5 py-4">الدورة</th>
                  <th className="text-right font-bold px-5 py-4">التقدم</th>
                  <th className="text-right font-bold px-5 py-4">التقييم</th>
                  <th className="text-right font-bold px-5 py-4">آخر نشاط</th>
                  <th className="text-right font-bold px-5 py-4">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((s) => {
                  const grade = evaluations[s.id] || s.grade;
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="h-9 w-9 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center font-bold text-sm">{s.name.charAt(0)}</span>
                          <span className="font-semibold text-primary-900">{s.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{s.course}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-turquoise-500 rounded-full" style={{ width: `${s.progress}%` }} />
                          </div>
                          <span className="text-xs font-semibold text-primary-900">{s.progress}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge ${grade === "ممتاز" ? "bg-emerald-50 text-emerald-700" : grade === "يحتاج متابعة" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"}`}>
                          {grade}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-500 text-xs">{s.lastActive}</td>
                      <td className="px-5 py-4">
                        <button onClick={() => evaluate(s.id, s.name)} className="inline-flex items-center gap-1.5 rounded-lg border border-turquoise-200 bg-turquoise-50 px-3 py-1.5 text-xs font-bold text-turquoise-700 hover:bg-turquoise-100 transition">
                          <Star className="h-3.5 w-3.5" />
                          تقييم
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <div className="p-8 text-center text-slate-500">لا توجد نتائج مطابقة.</div>}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Award className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">٣</p><p className="text-xs text-slate-500">شهادات صادرة</p></div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center"><MessageSquare className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">٤</p><p className="text-xs text-slate-500">استفسارات جديدة</p></div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center"><Users className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">{demoStudents.length}</p><p className="text-xs text-slate-500">طلاب نشطون</p></div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
