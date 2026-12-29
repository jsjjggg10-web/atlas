import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ArrowLeft,
  PlayCircle,
  Star,
  Users,
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Headphones,
  GraduationCap,
  Languages,
  Code2,
  Briefcase,
  Palette,
  Sparkles,
  Quote,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeading } from "@/components/SectionHeading";
import { courses, teachers, categories, testimonials, faqs, stats } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages,
  Code2,
  Briefcase,
  Palette,
  Sparkles,
  GraduationCap,
  Users,
  BookOpen,
  Award,
  Star,
};

export default function HomePage() {
  const popularCourses = courses.filter((c) => c.popular).slice(0, 6);

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section className="relative overflow-hidden bg-primary-900 text-white">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-turquoise-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-turquoise-400/10 blur-3xl" />

        <div className="container-page relative py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-up">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-6">
                <span className="h-2 w-2 rounded-full bg-turquoise-400 animate-pulse" />
                منصتك العربية للتعلم والتميّز
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.25] mb-6 text-white">
                ابدأ رحلتك نحو{" "}
                <span className="text-turquoise-400 relative">
                  التفوق والنجاح
                  <span className="absolute -bottom-1 right-0 left-0 h-1.5 bg-turquoise-400/30 rounded-full" />
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-200 leading-9 mb-8 max-w-xl">
                تعلّم مهارات جديدة مع أفضل المعلمين العرب عبر دورات تفاعلية عالية الجودة، في أي وقت ومن أي مكان.
              </p>

              {/* Search */}
              <form action="/courses" method="GET" className="mb-8">
                <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white shadow-xl max-w-xl">
                  <div className="relative flex-1">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      type="text"
                      name="q"
                      placeholder="ابحث عن دورة، مهارة، أو معلم..."
                      className="w-full rounded-xl py-3.5 pr-12 pl-4 text-primary-900 placeholder:text-slate-400 focus:outline-none text-sm"
                    />
                  </div>
                  <button type="submit" className="btn-primary !rounded-xl whitespace-nowrap">
                    ابحث الآن
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                </div>
              </form>

              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2 space-x-reverse">
                    {[
                      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
                      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face",
                      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="طالب"
                        className="h-9 w-9 rounded-full border-2 border-primary-900 object-cover"
                      />
                    ))}
                  </div>
                  <span className="font-medium">انضم إلى <span className="text-turquoise-300 font-bold">+25,000</span> متعلم</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="font-medium">تقييم 4.9 من 5</span>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 animate-float">
                <Image
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&h=900&fit=crop"
                  alt="طلاب يتعلمون معاً"
                  width={720}
                  height={540}
                  className="object-cover w-full h-[480px]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 right-6 left-6">
                  <div className="bg-white/95 backdrop-blur rounded-2xl p-4 flex items-center gap-4 text-primary-900 shadow-lg">
                    <div className="h-12 w-12 rounded-xl bg-turquoise-100 text-turquoise-700 flex items-center justify-center shrink-0">
                      <PlayCircle className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">تعلم بطريقة تفاعلية وممتعة</p>
                      <p className="text-xs text-slate-500 mt-0.5">دروس فيديو عالية الجودة + تمارين عملية</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -right-8 top-10 bg-white rounded-2xl shadow-xl p-4 text-primary-900 w-52">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-primary-900">+150</p>
                    <p className="text-xs text-slate-500">دورة متاحة</p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 bottom-24 bg-white rounded-2xl shadow-xl p-4 text-primary-900">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-sm font-bold">منصة موثوقة</p>
                <p className="text-xs text-slate-500">بآلاف التقييمات الإيجابية</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 leading-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-12 md:h-20" preserveAspectRatio="none">
            <path d="M0 80L60 74.7C120 69 240 59 360 53.3C480 48 600 48 720 53.3C840 59 960 69 1080 69.3C1200 69 1320 59 1380 53.3L1440 48V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#f7fafc"/>
          </svg>
        </div>
      </section>

      {/* ==================== STATS ==================== */}
      <section className="py-8 bg-[#f7fafc]">
        <div className="container-page">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat) => {
              const Icon = iconMap[stat.icon] || Star;
              return (
                <div key={stat.label} className="bg-white rounded-2xl border border-slate-100 p-5 md:p-6 flex items-center gap-4 shadow-sm">
                  <div className="h-12 w-12 md:h-14 md:w-14 rounded-2xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-extrabold text-primary-900">{stat.value}</p>
                    <p className="text-xs md:text-sm text-slate-500 font-medium mt-0.5">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== CATEGORIES ==================== */}
      <section className="section-padding bg-[#f7fafc]" id="categories">
        <div className="container-page">
          <SectionHeading
            eyebrow="تخصصات متنوعة"
            title="استكشف التخصصات التعليمية"
            description="اختر المسار الذي يناسب أهدافك من بين مجموعة واسعة من التخصصات المصممة بعناية."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || BookOpen;
              return (
                <Link
                  key={cat.id}
                  href={`/courses?category=${encodeURIComponent(cat.name)}`}
                  className="card p-6 flex items-start gap-4 hover:shadow-soft transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 ${cat.color}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary-900 mb-1 group-hover:text-turquoise-700 transition-colors">{cat.name}</h3>
                    <p className="text-sm text-slate-500 leading-7 mb-2">{cat.description}</p>
                    <span className="text-xs font-semibold text-turquoise-700">{cat.coursesCount} دورة متاحة</span>
                  </div>
                  <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-turquoise-500 transition mt-1 shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== POPULAR COURSES ==================== */}
      <section className="section-padding bg-white" id="popular-courses">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 bg-turquoise-50 text-turquoise-700">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise-500" />
                الأكثر اختياراً
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight mb-4">
                الدورات الأكثر شعبية
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-8">
                دورات مميزة اختارها آلاف المتعلمين وحققوا من خلالها نتائج ملموسة.
              </p>
            </div>
            <Link href="/courses" className="btn-secondary self-start md:self-auto shrink-0">
              عرض جميع الدورات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURES / WHY US ==================== */}
      <section className="section-padding bg-[#f7fafc]">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-soft border border-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&h=900&fit=crop"
                  alt="بيئة تعليمية احترافية"
                  width={700}
                  height={520}
                  className="object-cover w-full h-[420px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-4 md:-left-6 bg-primary-900 text-white rounded-2xl p-6 shadow-xl max-w-[260px]">
                <p className="text-3xl font-extrabold text-turquoise-400 mb-1">4.9/5</p>
                <p className="text-sm text-slate-200 leading-6">متوسط تقييم المتعلمين لجودة الدورات والتجربة</p>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 bg-turquoise-50 text-turquoise-700">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise-500" />
                لماذا أطلس؟
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight mb-5">
                تجربة تعليمية مصممة من أجل{" "}
                <span className="text-turquoise-600">نجاحك</span>
              </h2>
              <p className="text-slate-600 leading-8 mb-8">
                نوفر لك كل ما تحتاجه لتتعلم بفعالية وتحقق أهدافك، من محتوى احترافي إلى دعم مستمر وتجربة استخدام سلسة.
              </p>

              <div className="space-y-5">
                {[
                  { icon: BadgeCheck, title: "محتوى عربي عالي الجودة", desc: "دورات مُعدّة بعناية من خبراء متخصصين ومحتوى عملي يواكب سوق العمل." },
                  { icon: Clock, title: "تعلم بالوتيرة التي تناسبك", desc: "وصول مدى الحياة للدورات مع إمكانية التعلم في أي وقت ومن أي جهاز." },
                  { icon: ShieldCheck, title: "شهادات موثوقة", desc: "احصل على شهادة إتمام معتمدة تعزز سيرتك الذاتية وفرصك المهنية." },
                  { icon: Headphones, title: "دعم ومتابعة مستمرة", desc: "فريق دعم جاهز لمساعدتك ومعلمون يتابعون تقدمك خطوة بخطوة." },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4">
                    <div className="h-12 w-12 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary-900 mb-1">{f.title}</h3>
                      <p className="text-sm text-slate-600 leading-7">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TEACHERS ==================== */}
      <section className="section-padding bg-white" id="teachers">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 bg-turquoise-50 text-turquoise-700">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise-500" />
                نخبة من الخبراء
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight mb-4">
                تعلّم على يد أفضل المعلمين
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-8">
                معلمون متمرسون يجمعون بين الخبرة الأكاديمية والعملية لتقديم تجربة تعليمية ملهمة.
              </p>
            </div>
            <Link href="/teachers" className="btn-secondary self-start md:self-auto shrink-0">
              عرض جميع المعلمين
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="card p-6 text-center hover:shadow-soft transition-all duration-300 hover:-translate-y-1 group">
                <div className="relative inline-block mb-4">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="h-28 w-28 rounded-full object-cover mx-auto ring-4 ring-turquoise-50 group-hover:ring-turquoise-100 transition"
                  />
                  <span className="absolute bottom-1 left-1 h-7 w-7 rounded-full bg-turquoise-500 text-white flex items-center justify-center ring-2 ring-white">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="text-lg font-bold text-primary-900 mb-1">{teacher.name}</h3>
                <p className="text-sm text-turquoise-700 font-medium mb-3">{teacher.title}</p>
                <p className="text-xs text-slate-500 leading-6 mb-4 line-clamp-2">{teacher.bio}</p>
                <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-primary-900">{teacher.rating}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-turquoise-600" />
                    {formatNumber(teacher.studentsCount)} طالب
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-turquoise-600" />
                    {teacher.coursesCount} دورات
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="section-padding bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-turquoise-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-turquoise-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        <div className="container-page relative">
          <SectionHeading
            eyebrow="آراء طلابنا"
            title="قصص نجاح تلهمك"
            description="اكتشف كيف ساعدت أطلس آلاف المتعلمين على تحقيق أهدافهم وتطوير مهاراتهم."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition">
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-turquoise-400/40 mb-3" />
                <p className="text-slate-200 leading-8 text-sm mb-6">{t.content}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img src={t.avatar} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-300">{t.role} • {t.course}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="section-padding bg-[#f7fafc]" id="faq">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 bg-turquoise-50 text-turquoise-700">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise-500" />
                الأسئلة الشائعة
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-900 leading-tight mb-5">
                إجابات على أكثر الأسئلة شيوعاً
              </h2>
              <p className="text-slate-600 leading-8 mb-8">
                جمعنا لك إجابات لأهم الأسئلة التي قد تخطر ببالك. وإن لم تجد ما تبحث عنه، فريقنا جاهز لمساعدتك.
              </p>
              <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                <p className="font-bold text-primary-900 mb-2">لا تزال لديك أسئلة؟</p>
                <p className="text-sm text-slate-600 mb-4 leading-7">يسعدنا تواصلك معنا وسنرد عليك في أقرب وقت.</p>
                <Link href="/contact" className="btn-primary !py-2.5">
                  تواصل معنا
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details key={index} className="group card p-0 overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 font-bold text-primary-900 hover:text-turquoise-700 transition">
                    <span className="leading-7">{faq.question}</span>
                    <span className="h-8 w-8 rounded-full bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0 group-open:rotate-180 transition-transform">
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-8 border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-primary-900 to-primary-800 text-white p-8 md:p-14">
            <div className="absolute top-0 left-0 w-64 h-64 bg-turquoise-500/20 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-turquoise-400/10 rounded-full blur-2xl" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl text-center lg:text-right">
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white leading-tight">
                  جاهز لبدء رحلة التعلم؟
                </h2>
                <p className="text-slate-200 text-lg leading-8">
                  انضم إلى آلاف المتعلمين الذين يطورون مهاراتهم يومياً مع أطلس. ابدأ اليوم بخطوة صغيرة نحو مستقبل أكبر.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Link href="/register" className="btn-white">
                  أنشئ حسابك مجاناً
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link href="/courses" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3 text-sm font-bold text-white hover:bg-white/10 transition">
                  تصفح الدورات
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

