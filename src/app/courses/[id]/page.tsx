import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Star, Clock, BookOpen, Users, Award, PlayCircle, FileText, CheckCircle2,
  Globe, BarChart3, ArrowLeft, BadgeCheck, Calendar, ShieldCheck
} from "lucide-react";
import { getCourseById, getLessonsForCourse, getTeacherById, courses } from "@/lib/data";
import { formatNumber, formatPrice } from "@/lib/utils";
import { EnrollButton } from "@/components/EnrollButton";
import { CourseCard } from "@/components/CourseCard";

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) return { title: "الدورة غير موجودة | أطلس" };
  return {
    title: `${course.title} | أطلس`,
    description: course.description,
  };
}

const lessonIcon = (type: string) => {
  switch (type) {
    case "فيديو": return <PlayCircle className="h-4 w-4" />;
    case "ملف": return <FileText className="h-4 w-4" />;
    case "اختبار": return <CheckCircle2 className="h-4 w-4" />;
    case "مباشر": return <Calendar className="h-4 w-4" />;
    default: return <PlayCircle className="h-4 w-4" />;
  }
};

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = getCourseById(id);
  if (!course) notFound();

  const lessons = getLessonsForCourse(course.id);
  const teacher = getTeacherById(course.instructorId);
  const related = courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3);

  return (
    <div className="bg-[#f7fafc] min-h-screen">
      {/* Hero */}
      <section className="bg-primary-900 text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <div className="flex items-center gap-2 text-sm text-slate-300 mb-6">
            <Link href="/" className="hover:text-white">الرئيسية</Link>
            <span className="text-slate-500">/</span>
            <Link href="/courses" className="hover:text-white">الدورات</Link>
            <span className="text-slate-500">/</span>
            <span className="text-turquoise-300">{course.category}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="badge bg-turquoise-500/20 text-turquoise-200 border border-turquoise-400/30">{course.category}</span>
                <span className="badge bg-white/10 text-slate-200 border border-white/10">{course.level}</span>
                {course.popular && <span className="badge bg-amber-400/20 text-amber-200 border border-amber-400/30">الأكثر طلباً</span>}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-4 text-white">{course.title}</h1>
              <p className="text-slate-200 text-lg leading-8 mb-6 max-w-3xl">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-slate-200 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-white">{course.rating}</span>
                  <span className="text-slate-300">({formatNumber(course.reviewsCount)} تقييم)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-turquoise-300" />
                  {formatNumber(course.studentsCount)} طالب
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-turquoise-300" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-turquoise-300" />
                  {course.lessonsCount} درس
                </span>
              </div>

              <div className="flex items-center gap-3">
                {teacher && (
                  <img src={teacher.avatar} alt={teacher.name} className="h-12 w-12 rounded-full object-cover border-2 border-white/20" />
                )}
                <div>
                  <p className="text-sm text-slate-300">إعداد وتقديم</p>
                  <p className="font-bold text-white">{course.instructorName}</p>
                </div>
              </div>
            </div>

            {/* Side card (desktop) */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden text-primary-900 sticky top-24">
                <div className="relative aspect-video">
                  <Image src={course.image} alt={course.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-primary-900/20 flex items-center justify-center">
                    <div className="h-16 w-16 rounded-full bg-white/90 text-primary-900 flex items-center justify-center shadow-lg">
                      <PlayCircle className="h-8 w-8 mr-[-2px]" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-end gap-3 mb-5">
                    <span className="text-3xl font-extrabold text-primary-900">{formatPrice(course.price)}</span>
                    {course.oldPrice && (
                      <span className="text-lg text-slate-400 line-through mb-1">{formatPrice(course.oldPrice)}</span>
                    )}
                    {course.oldPrice && (
                      <span className="mr-auto badge bg-rose-50 text-rose-600">خصم {Math.round((1 - course.price / course.oldPrice) * 100)}%</span>
                    )}
                  </div>
                  <EnrollButton courseId={course.id} priceLabel={formatPrice(course.price)} />
                  <ul className="mt-6 space-y-3 text-sm text-slate-600">
                    <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-turquoise-600" /><span>مدة الدورة: {course.duration}</span></li>
                    <li className="flex items-center gap-3"><BookOpen className="h-4 w-4 text-turquoise-600" /><span>{course.lessonsCount} درساً تعليمياً</span></li>
                    <li className="flex items-center gap-3"><BarChart3 className="h-4 w-4 text-turquoise-600" /><span>المستوى: {course.level}</span></li>
                    <li className="flex items-center gap-3"><Globe className="h-4 w-4 text-turquoise-600" /><span>وصول كامل مدى الحياة</span></li>
                    <li className="flex items-center gap-3"><Award className="h-4 w-4 text-turquoise-600" /><span>شهادة إتمام معتمدة</span></li>
                    <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-turquoise-600" /><span>ضمان استرجاع خلال 7 أيام</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              {/* What you'll learn */}
              <div className="card p-6 md:p-8">
                <h2 className="text-2xl font-extrabold text-primary-900 mb-5">ماذا ستتعلم في هذه الدورة؟</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "فهم الأساسيات وبناء قاعدة معرفية قوية",
                    "تطبيق عملي من خلال مشاريع وتمارين حقيقية",
                    "اكتساب مهارات مطلوبة في سوق العمل",
                    "التعلم على يد معلم خبير في المجال",
                    "الحصول على موارد وملفات قابلة للتحميل",
                    "بناء الثقة للانطلاق إلى المستوى التالي",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-turquoise-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-7">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curriculum */}
              <div className="card p-6 md:p-8">
                <div className="flex items-center justify-between gap-4 mb-6">
                  <h2 className="text-2xl font-extrabold text-primary-900">محتوى الدورة</h2>
                  <span className="text-sm text-slate-500">{lessons.length} دروس</span>
                </div>
                <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                  {lessons.map((lesson, index) => (
                    <div key={lesson.id} className="flex items-center gap-4 p-4 hover:bg-slate-50 transition">
                      <span className="h-9 w-9 rounded-lg bg-primary-50 text-primary-800 flex items-center justify-center text-sm font-bold shrink-0">
                        {index + 1}
                      </span>
                      <div className="h-9 w-9 rounded-lg bg-turquoise-50 text-turquoise-700 flex items-center justify-center shrink-0">
                        {lessonIcon(lesson.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-primary-900 text-sm truncate">{lesson.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{lesson.type}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        {lesson.isFree && <span className="badge bg-emerald-50 text-emerald-700">معاينة مجانية</span>}
                        <span className="text-xs text-slate-500">{lesson.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructor */}
              {teacher && (
                <div className="card p-6 md:p-8">
                  <h2 className="text-2xl font-extrabold text-primary-900 mb-6">عن المعلم</h2>
                  <div className="flex flex-col sm:flex-row gap-6">
                    <img src={teacher.avatar} alt={teacher.name} className="h-28 w-28 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-primary-900">{teacher.name}</h3>
                        <BadgeCheck className="h-5 w-5 text-turquoise-600" />
                      </div>
                      <p className="text-turquoise-700 font-medium text-sm mb-3">{teacher.title}</p>
                      <p className="text-slate-600 leading-8 text-sm mb-4">{teacher.bio}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1.5"><Star className="h-4 w-4 text-amber-400 fill-amber-400" /><span className="font-semibold text-primary-900">{teacher.rating}</span> تقييم</span>
                        <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-turquoise-600" />{formatNumber(teacher.studentsCount)} طالب</span>
                        <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-turquoise-600" />{teacher.coursesCount} دورات</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile purchase card */}
            <div className="lg:col-span-1">
              <div className="lg:hidden card p-6 mb-6">
                <div className="flex items-end gap-3 mb-5">
                  <span className="text-3xl font-extrabold text-primary-900">{formatPrice(course.price)}</span>
                  {course.oldPrice && <span className="text-lg text-slate-400 line-through mb-1">{formatPrice(course.oldPrice)}</span>}
                </div>
                <EnrollButton courseId={course.id} priceLabel={formatPrice(course.price)} />
              </div>

              <div className="card p-6">
                <h3 className="font-bold text-primary-900 mb-4">مميزات الدورة</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-center gap-3"><Globe className="h-4 w-4 text-turquoise-600" />تعلم من أي مكان وفي أي وقت</li>
                  <li className="flex items-center gap-3"><PlayCircle className="h-4 w-4 text-turquoise-600" />دروس فيديو عالية الجودة</li>
                  <li className="flex items-center gap-3"><FileText className="h-4 w-4 text-turquoise-600" />ملفات وموارد قابلة للتحميل</li>
                  <li className="flex items-center gap-3"><Award className="h-4 w-4 text-turquoise-600" />شهادة إتمام عند الانتهاء</li>
                  <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-turquoise-600" />ضمان استرجاع المبلغ خلال 7 أيام</li>
                </ul>
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <Link href="/contact" className="text-sm font-semibold text-turquoise-700 hover:text-turquoise-800 inline-flex items-center gap-2">
                    هل لديك سؤال عن الدورة؟
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="pb-16 md:pb-20">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-primary-900 mb-2">دورات قد تهمك</h2>
                <p className="text-slate-600">دورات أخرى ضمن نفس التخصص</p>
              </div>
              <Link href={`/courses?category=${encodeURIComponent(course.category)}`} className="text-sm font-bold text-turquoise-700 hover:text-turquoise-800 inline-flex items-center gap-2">
                عرض المزيد
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => <CourseCard key={c.id} course={c} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

