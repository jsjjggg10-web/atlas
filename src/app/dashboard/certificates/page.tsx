"use client";

import Link from "next/link";
import { Award, Download, BookOpen, Calendar, BadgeCheck, BookMarked, GraduationCap, Settings, LayoutDashboard } from "lucide-react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { useApp } from "@/lib/app-context";
import { courses } from "@/lib/data";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "دوراتي", icon: BookMarked },
  { href: "/dashboard/certificates", label: "شهاداتي", icon: GraduationCap },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

export default function CertificatesPage() {
  const { user } = useAuth();
  const { enrollments } = useApp();

  const completed = enrollments
    .filter((e) => e.completed)
    .map((e) => ({ enrollment: e, course: courses.find((c) => c.id === e.courseId) }))
    .filter((x) => x.course);

  const downloadCertificate = (courseTitle: string) => {
    const name = user?.name || "طالب";
    const date = new Date().toLocaleDateString("ar-SA");
    const content = `
════════════════════════════════════════════════════
                    منصة أطلس التعليمية
════════════════════════════════════════════════════

                    شهادة إتمام دورة

    تشهد منصة أطلس بأن المتعلم/ـة:

                      ${name}

    قد أتم/ت بنجاح متطلبات دورة:

                  "${courseTitle}"

    وذلك بتاريخ: ${date}

    نتمنى له/ها دوام التوفيق والنجاح.

════════════════════════════════════════════════════
                هذه شهادة تجريبية للعرض
════════════════════════════════════════════════════
`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `شهادة-${courseTitle}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell
        title="شهاداتي"
        subtitle="الشهادات التي حصلت عليها بعد إتمام الدورات."
        navItems={navItems}
      >
        {completed.length === 0 ? (
          <div className="card p-10 text-center">
            <div className="h-16 w-16 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-primary-900 mb-2">لا توجد شهادات بعد</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">
              أكمل جميع دروس أي دورة مسجلة للحصول على شهادة إتمام معتمدة من منصة أطلس.
            </p>
            <Link href="/dashboard/courses" className="btn-primary">الذهاب إلى دوراتي</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completed.map(({ course }) => (
              <div key={course!.id} className="card overflow-hidden">
                <div className="bg-gradient-to-l from-primary-900 to-primary-800 p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-turquoise-500/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-turquoise-300 font-bold text-sm">منصة أطلس</span>
                      <BadgeCheck className="h-7 w-7 text-turquoise-300" />
                    </div>
                    <p className="text-slate-300 text-xs mb-2">شهادة إتمام</p>
                    <h3 className="text-lg font-extrabold text-white leading-7 mb-4">{course!.title}</h3>
                    <p className="text-sm text-slate-200">تُمنح إلى: <span className="font-bold text-white">{user?.name}</span></p>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4">
                    <span className="inline-flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" />{course!.lessonsCount} درس</span>
                    <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{new Date().toLocaleDateString("ar-SA")}</span>
                  </div>
                  <button onClick={() => downloadCertificate(course!.title)} className="btn-primary w-full !justify-center !py-2.5 text-sm">
                    <Download className="h-4 w-4" />
                    تحميل الشهادة
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Show in-progress as encouragement */}
        {enrollments.some((e) => !e.completed) && (
          <div className="mt-8 card p-6">
            <h2 className="font-bold text-primary-900 mb-2">دورات قريبة من الإنجاز</h2>
            <p className="text-sm text-slate-600 mb-4">أكمل هذه الدورات للحصول على شهاداتك.</p>
            <div className="space-y-3">
              {enrollments.filter((e) => !e.completed).map((e) => {
                const course = courses.find((c) => c.id === e.courseId);
                if (!course) return null;
                return (
                  <div key={e.courseId} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50">
                    <img src={course.image} alt={course.title} className="h-12 w-16 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-primary-900 truncate">{course.title}</p>
                      <div className="mt-1.5 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-turquoise-500 rounded-full" style={{ width: `${e.progress}%` }} />
                      </div>
                    </div>
                    <span className="text-xs font-bold text-primary-800">{e.progress}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </DashboardShell>
    </AuthGuard>
  );
}
