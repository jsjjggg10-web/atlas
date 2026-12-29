import Link from "next/link";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { faqs } from "@/lib/data";

export const metadata = {
  title: "الأسئلة الشائعة | أطلس",
  description: "إجابات على أكثر الأسئلة شيوعاً حول منصة أطلس التعليمية.",
};

const extraFaqs = [
  { question: "كيف أنضم كمعلم في المنصة؟", answer: "يمكنك إنشاء حساب واختيار نوع الحساب \"معلم\" أثناء التسجيل. بعد ذلك ستتمكن من الوصول إلى لوحة المعلم وإضافة دوراتك. في النسخة الكاملة يتم مراجعة طلبات المعلمين من قبل الإدارة." },
  { question: "هل يمكنني تحميل الدروس لمشاهدتها بدون إنترنت؟", answer: "حالياً يمكن مشاهدة الدروس عبر المنصة مباشرة. ميزة التحميل للمشاهدة دون اتصال سيتم توفيرها في التحديثات القادمة." },
  { question: "كيف أحصل على فاتورة الاشتراك؟", answer: "تظهر تفاصيل اشتراكاتك في لوحة التحكم، ويمكنك تحميل الفاتورة من صفحة المدفوعات (في النسخة المتصلة بنظام الدفع)." },
  { question: "هل المحتوى مناسب للمبتدئين؟", answer: "نعم، نوفر دورات بمستويات مختلفة (مبتدئ، متوسط، متقدم) ويمكنك تصفية الدورات حسب المستوى المناسب لك." },
];

export default function FAQPage() {
  const allFaqs = [...faqs, ...extraFaqs];
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-4">مركز المساعدة</span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">الأسئلة الشائعة</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">إجابات سريعة على أكثر الأسئلة التي تصلنا من المتعلمين والمعلمين.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page max-w-4xl">
          <div className="space-y-4">
            {allFaqs.map((faq, index) => (
              <details key={index} className="group card p-0 overflow-hidden" open={index === 0}>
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

          <div className="mt-10 card p-8 text-center">
            <h2 className="text-xl font-extrabold text-primary-900 mb-2">لم تجد إجابة سؤالك؟</h2>
            <p className="text-slate-600 mb-5">تواصل معنا مباشرة وسيسعد فريقنا بمساعدتك.</p>
            <Link href="/contact" className="btn-primary">
              تواصل معنا
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
