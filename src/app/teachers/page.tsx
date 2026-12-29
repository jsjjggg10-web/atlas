import Link from "next/link";
import { Star, Users, BookOpen, BadgeCheck, ArrowLeft } from "lucide-react";
import { teachers, courses } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export const metadata = {
  title: "المعلمون | أطلس",
  description: "تعرف على نخبة المعلمين والخبراء على منصة أطلس.",
};

export default function TeachersPage() {
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-4">
            نخبة من الخبراء
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">معلمونا المتميزون</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">
            تعلّم على يد خبراء يجمعون بين المعرفة العميقة والخبرة العملية، ويحرصون على تقديم تجربة تعليمية ملهمة ومثمرة.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teachers.map((teacher) => {
              const teacherCourses = courses.filter((c) => c.instructorId === teacher.id);
              return (
                <div key={teacher.id} className="card p-6 md:p-8 hover:shadow-soft transition-all duration-300">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="relative shrink-0 self-start">
                      <img
                        src={teacher.avatar}
                        alt={teacher.name}
                        className="h-28 w-28 rounded-2xl object-cover ring-4 ring-slate-50"
                      />
                      <span className="absolute -bottom-2 -left-2 h-8 w-8 rounded-full bg-turquoise-500 text-white flex items-center justify-center ring-2 ring-white">
                        <BadgeCheck className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-extrabold text-primary-900 mb-1">{teacher.name}</h2>
                      <p className="text-turquoise-700 font-medium text-sm mb-3">{teacher.title}</p>
                      <p className="text-slate-600 text-sm leading-7 mb-4">{teacher.bio}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {teacher.specialties.map((s) => (
                          <span key={s} className="badge bg-slate-100 text-slate-700">{s}</span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-5">
                        <span className="inline-flex items-center gap-1.5">
                          <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                          <span className="font-semibold text-primary-900">{teacher.rating}</span> تقييم
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-turquoise-600" />
                          {formatNumber(teacher.studentsCount)} طالب
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-4 w-4 text-turquoise-600" />
                          {teacher.coursesCount} دورات
                        </span>
                      </div>

                      {teacherCourses.length > 0 && (
                        <div className="pt-4 border-t border-slate-100">
                          <p className="text-xs font-bold text-slate-500 mb-2">دورات المعلم:</p>
                          <div className="flex flex-wrap gap-2">
                            {teacherCourses.slice(0, 2).map((c) => (
                              <Link
                                key={c.id}
                                href={`/courses/${c.id}`}
                                className="text-xs font-semibold text-primary-800 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition"
                              >
                                {c.title.length > 35 ? c.title.slice(0, 35) + "..." : c.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-primary-900 text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-hero-pattern opacity-60" />
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-extrabold mb-2 text-white">هل أنت معلم أو خبير؟</h2>
              <p className="text-slate-200 leading-7">انضم إلى فريق معلمي أطلس وشارك معرفتك مع آلاف المتعلمين حول العالم العربي.</p>
            </div>
            <Link href="/register" className="btn-white relative shrink-0">
              انضم كمعلم
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

