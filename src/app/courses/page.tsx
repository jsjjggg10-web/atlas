import { Suspense } from "react";
import { CoursesCatalog } from "@/components/CoursesCatalog";

export const metadata = {
  title: "الدورات | أطلس",
  description: "تصفح جميع الدورات التعليمية المتاحة على منصة أطلس.",
};

export default function CoursesPage() {
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-4">
            اكتشف مستقبلك
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">استكشف الدورات التعليمية</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">
            اختر من بين عشرات الدورات المصممة بعناية لتساعدك على تطوير مهاراتك وتحقيق أهدافك المهنية والشخصية.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <Suspense fallback={<div className="text-center py-20 text-slate-500">جاري تحميل الدورات...</div>}>
            <CoursesCatalog />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

