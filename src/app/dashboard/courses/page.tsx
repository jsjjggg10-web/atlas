"use client";

import Link from "next/link";
import { BookOpen, PlayCircle, Clock, BookMarked, GraduationCap, Settings, LayoutDashboard } from "lucide-react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useApp } from "@/lib/app-context";
import { courses, getLessonsForCourse } from "@/lib/data";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "دوراتي", icon: BookMarked },
  { href: "/dashboard/certificates", label: "شهاداتي", icon: GraduationCap },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

export default function StudentCoursesPage() {
  const { enrollments, unenroll } = useApp();

  const myCourses = enrollments
    .map((e) => {
      const course = courses.find((c) => c.id === e.courseId);
      return course ? { ...course, enrollment: e } : null;
    })
    .filter(Boolean) as ((typeof courses)[number] & { enrollment: (typeof enrollments)[number] })[];

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell
        title="دوراتي"
        subtitle="جميع الدورات التي اشتركت بها في مكان واحد."
        navItems={navItems}
      >
        {myCourses.length === 0 ? (
          <div className="card p-10 text-center">
            <div className="h-16 w-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-primary-900 mb-2">لا توجد دورات مسجلة</h3>
            <p className="text-slate-600 mb-6">لم تشترك في أي دورة حتى الآن. استكشف الدورات المتاحة وابدأ التعلم.</p>
            <Link href="/courses" className="btn-primary">استكشف الدورات</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myCourses.map((course) => {
              const lessons = getLessonsForCourse(course.id);
              const nextLesson = lessons.find((l) => !course.enrollment.completedLessons.includes(l.id)) || lessons[0];
              return (
                <div key={course.id} className="card overflow-hidden flex flex-col">
                  <div className="relative h-44 bg-slate-100">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 right-3">
                      <span className="badge bg-white/95 text-primary-800 shadow-sm">{course.category}</span>
                    </div>
                    {course.enrollment.completed && (
                      <div className="absolute top-3 left-3">
                        <span className="badge bg-emerald-500 text-white">مكتملة</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-bold text-primary-900 mb-1 line-clamp-2">{course.title}</h3>
                    <p className="text-xs text-slate-500 mb-4">{course.instructorName}</p>

                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-slate-600">التقدم</span>
                        <span className="font-bold text-primary-900">{course.enrollment.progress}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-turquoise-500 rounded-full transition-all" style={{ width: `${course.enrollment.progress}%` }} />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-2">
                        {course.enrollment.completedLessons.length} من {lessons.length} درس مكتمل
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="truncate">التالي: {nextLesson?.title || "اكتملت الدورة"}</span>
                    </div>

                    <div className="mt-auto flex items-center gap-3">
                      <Link href={`/dashboard/courses/${course.id}`} className="btn-primary !py-2.5 !px-4 flex-1 !justify-center text-xs">
                        <PlayCircle className="h-4 w-4" />
                        متابعة التعلم
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm("هل أنت متأكد من إلغاء الاشتراك في هذه الدورة؟")) unenroll(course.id);
                        }}
                        className="px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition"
                      >
                        إلغاء
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DashboardShell>
    </AuthGuard>
  );
}
