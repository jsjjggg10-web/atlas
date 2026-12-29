"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { ArrowRight, PlayCircle, FileText, CheckCircle2, Calendar, Download, CheckCheck, Clock, BookMarked, GraduationCap, Settings, LayoutDashboard } from "lucide-react";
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

const typeIcon = (type: string) => {
  switch (type) {
    case "فيديو": return <PlayCircle className="h-4 w-4" />;
    case "ملف": return <FileText className="h-4 w-4" />;
    case "اختبار": return <CheckCheck className="h-4 w-4" />;
    case "مباشر": return <Calendar className="h-4 w-4" />;
    default: return <PlayCircle className="h-4 w-4" />;
  }
};

export default function CourseLearningPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { getEnrollment, toggleLessonComplete } = useApp();
  const course = courses.find((c) => c.id === id);
  const lessons = useMemo(() => (course ? getLessonsForCourse(course.id) : []), [course]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"content" | "assignments" | "notes">("content");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  if (!course) return notFound();

  const enrollment = getEnrollment(course.id);
  const current = lessons[currentIndex] || lessons[0];
  const isCompleted = (lessonId: string) => enrollment?.completedLessons.includes(lessonId);

  const handleDownload = (lessonTitle: string) => {
    const content = `منصة أطلس التعليمية\n\nالمادة: ${course.title}\nالمورد: ${lessonTitle}\n\nهذا ملف تجريبي للتوضيح. في النسخة الكاملة سيتم ربط الملفات بقاعدة البيانات والتخزين السحابي.`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${lessonTitle}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const quizQuestions = [
    {
      q: "ما هو الهدف الأساسي من هذه الدورة؟",
      options: ["بناء أساس قوي في الموضوع", "حفظ المعلومات فقط", "تجاوز الاختبار دون فهم", "لا شيء مما سبق"],
      correct: 0,
    },
  ];

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell
        title={course.title}
        subtitle={`بإشراف ${course.instructorName}`}
        navItems={navItems}
      >
        {!enrollment ? (
          <div className="card p-8 text-center">
            <h2 className="text-xl font-bold text-primary-900 mb-2">أنت غير مشترك في هذه الدورة</h2>
            <p className="text-slate-600 mb-5">اشترك في الدورة أولاً لتتمكن من الوصول إلى المحتوى.</p>
            <Link href={`/courses/${course.id}`} className="btn-primary">الذهاب إلى صفحة الدورة</Link>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <button onClick={() => router.push("/dashboard/courses")} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary-900">
                <ArrowRight className="h-4 w-4" />
                العودة إلى دوراتي
              </button>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-slate-600">نسبة الإنجاز:</span>
                <div className="w-40 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-turquoise-500 rounded-full" style={{ width: `${enrollment.progress}%` }} />
                </div>
                <span className="font-bold text-primary-900">{enrollment.progress}%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Player / content */}
              <div className="xl:col-span-2 space-y-4">
                <div className="card overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-primary-900 to-primary-700 relative flex items-center justify-center">
                    <div className="absolute inset-0 opacity-20" style={{backgroundImage: "radial-gradient(circle at 20% 30%, #2dd4bf 0, transparent 35%), radial-gradient(circle at 80% 70%, #60a5fa 0, transparent 35%)"}} />
                    <div className="relative text-center text-white p-8">
                      <div className="h-20 w-20 rounded-full bg-white/15 border border-white/20 flex items-center justify-center mx-auto mb-5 backdrop-blur">
                        {typeIcon(current?.type || "فيديو")}
                        <PlayCircle className="h-10 w-10" />
                      </div>
                      <p className="text-turquoise-200 text-sm mb-2">{current?.type} • {current?.duration}</p>
                      <h2 className="text-2xl font-extrabold text-white mb-2">{current?.title}</h2>
                      <p className="text-slate-200 text-sm max-w-md mx-auto">مشغل الدرس التجريبي. في النسخة المتصلة سيتم عرض الفيديو أو المحتوى الفعلي هنا.</p>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-primary-900">{current?.title}</p>
                      <p className="text-sm text-slate-500 mt-1">الدرس {currentIndex + 1} من {lessons.length}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {current?.type === "ملف" && (
                        <button onClick={() => handleDownload(current.title)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-primary-800 hover:bg-slate-50">
                          <Download className="h-4 w-4" />
                          تحميل الملف
                        </button>
                      )}
                      <button
                        onClick={() => current && toggleLessonComplete(course.id, current.id, lessons.length)}
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${isCompleted(current?.id || "") ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-turquoise-600 text-white hover:bg-turquoise-700"}`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        {isCompleted(current?.id || "") ? "تم الإكمال" : "تحديد كمكتمل"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="card">
                  <div className="border-b border-slate-100 px-4 flex gap-2">
                    {[
                      { k: "content", l: "نظرة عامة" },
                      { k: "assignments", l: "الاختبارات والواجبات" },
                      { k: "notes", l: "ملاحظاتي" },
                    ].map((t) => (
                      <button
                        key={t.k}
                        onClick={() => setActiveTab(t.k as typeof activeTab)}
                        className={`px-4 py-4 text-sm font-semibold border-b-2 transition ${activeTab === t.k ? "border-turquoise-600 text-turquoise-700" : "border-transparent text-slate-500 hover:text-primary-900"}`}
                      >
                        {t.l}
                      </button>
                    ))}
                  </div>
                  <div className="p-6">
                    {activeTab === "content" && (
                      <div>
                        <h3 className="font-bold text-primary-900 mb-3">عن هذا الدرس</h3>
                        <p className="text-slate-600 leading-8 text-sm mb-4">
                          في هذا الدرس ستتعلم مفاهيم أساسية ضمن دورة «{course.title}». احرص على متابعة الدرس بالكامل وتدوين ملاحظاتك، ثم قم بتحديد الدرس كمكتمل للانتقال إلى الخطوة التالية.
                        </p>
                        <div className="bg-slate-50 rounded-xl p-4">
                          <p className="text-sm font-semibold text-primary-900 mb-2">نصائح للاستفادة القصوى:</p>
                          <ul className="text-sm text-slate-600 space-y-2 list-disc pr-5">
                            <li>شاهد الدرس بتركيز ودوّن النقاط المهمة.</li>
                            <li>طبّق ما تعلمته من خلال التمارين المرفقة.</li>
                            <li>لا تنتقل للدرس التالي قبل فهم الحالي.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeTab === "assignments" && (
                      <div>
                        <h3 className="font-bold text-primary-900 mb-4">اختبار قصير</h3>
                        <div className="space-y-5">
                          {quizQuestions.map((qq, qi) => (
                            <div key={qi} className="bg-slate-50 rounded-xl p-5">
                              <p className="font-semibold text-primary-900 mb-4">{qi + 1}. {qq.q}</p>
                              <div className="space-y-2">
                                {qq.options.map((opt, oi) => (
                                  <label key={oi} className={`flex items-center gap-3 rounded-lg border px-4 py-3 cursor-pointer transition ${quizAnswer === oi ? "border-turquoise-500 bg-turquoise-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}>
                                    <input type="radio" name={`q-${qi}`} checked={quizAnswer === oi} onChange={() => { setQuizAnswer(oi); setQuizSubmitted(false); }} className="text-turquoise-600" />
                                    <span className="text-sm text-slate-700">{opt}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          ))}
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setQuizSubmitted(true)}
                              disabled={quizAnswer === null}
                              className="btn-primary !py-2.5 disabled:opacity-50"
                            >
                              إرسال الإجابة
                            </button>
                            {quizSubmitted && (
                              <span className={`text-sm font-semibold ${quizAnswer === quizQuestions[0].correct ? "text-emerald-600" : "text-rose-600"}`}>
                                {quizAnswer === quizQuestions[0].correct ? "إجابة صحيحة! أحسنت." : "إجابة غير صحيحة، حاول مرة أخرى."}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                          <h3 className="font-bold text-primary-900 mb-3">الواجبات</h3>
                          <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-primary-900">واجب تطبيقي: ملخص ما تعلمته</p>
                                <p className="text-xs text-slate-500">اكتب ملخصاً من 5 نقاط لأهم ما تعلمته في هذا الدرس.</p>
                              </div>
                            </div>
                            <button onClick={() => alert("في النسخة الكاملة سيتم فتح نموذج رفع الواجب. تم تسجيل اهتمامك بالواجب.")} className="text-sm font-semibold text-turquoise-700 hover:underline shrink-0">
                              رفع الواجب
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "notes" && (
                      <div>
                        <h3 className="font-bold text-primary-900 mb-3">ملاحظاتي على الدرس</h3>
                        <p className="text-sm text-slate-500 mb-3">دوّن ملاحظاتك الخاصة بهذا الدرس (تُحفظ على جهازك).</p>
                        <textarea
                          value={notes[current?.id || ""] || ""}
                          onChange={(e) => setNotes((p) => ({ ...p, [current?.id || ""]: e.target.value }))}
                          className="input-field min-h-[180px] resize-y"
                          placeholder="اكتب ملاحظاتك هنا..."
                        />
                        <p className="text-xs text-slate-400 mt-2">يتم حفظ الملاحظات محلياً أثناء جلسة التصفح.</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Lessons list */}
              <div className="card p-5 h-fit">
                <h3 className="font-bold text-primary-900 mb-4">محتوى الدورة</h3>
                <div className="space-y-2">
                  {lessons.map((lesson, index) => {
                    const active = index === currentIndex;
                    const done = isCompleted(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        onClick={() => { setCurrentIndex(index); setQuizAnswer(null); setQuizSubmitted(false); }}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-right transition border ${active ? "bg-turquoise-50 border-turquoise-200" : "border-transparent hover:bg-slate-50"}`}
                      >
                        <span className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${done ? "bg-emerald-100 text-emerald-600" : active ? "bg-turquoise-100 text-turquoise-700" : "bg-slate-100 text-slate-500"}`}>
                          {done ? <CheckCircle2 className="h-4 w-4" /> : typeIcon(lesson.type)}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold truncate ${active ? "text-turquoise-800" : "text-primary-900"}`}>{lesson.title}</p>
                          <p className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                            <span>{lesson.type}</span>
                            <span className="text-slate-300">•</span>
                            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{lesson.duration}</span>
                          </p>
                        </div>
                        {lesson.isFree && <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">مجاني</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </DashboardShell>
    </AuthGuard>
  );
}
