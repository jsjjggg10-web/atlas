import Link from "next/link";

export const metadata = {
  title: "الشروط والأحكام | أطلس",
  description: "الشروط والأحكام الخاصة باستخدام منصة أطلس التعليمية.",
};

const sections = [
  { title: "القبول بالشروط", body: "باستخدامك لمنصة أطلس، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام المنصة." },
  { title: "إنشاء الحساب", body: "يجب تقديم معلومات صحيحة وكاملة عند إنشاء الحساب. أنت مسؤول عن الحفاظ على سرية بيانات الدخول الخاصة بك وعن جميع الأنشطة التي تتم عبر حسابك." },
  { title: "استخدام المنصة", body: "يُسمح باستخدام المنصة للأغراض التعليمية الشخصية فقط. لا يجوز نسخ أو إعادة نشر أو توزيع محتوى الدورات دون إذن كتابي مسبق من المنصة أو صاحب المحتوى." },
  { title: "المحتوى والملكية الفكرية", body: "جميع المواد التعليمية والتصاميم والعلامات التجارية المعروضة على المنصة مملوكة لأطلس أو للمعلمين المرخصين، ومحمية بموجب قوانين الملكية الفكرية." },
  { title: "الاشتراكات والمدفوعات", body: "تكون أسعار الدورات واضحة قبل إتمام عملية الاشتراك. في حال وجود سياسة استرجاع، يتم توضيح شروطها في صفحة الدورة أو سياسة الدفع المعتمدة." },
  { title: "حسابات المعلمين", body: "يتحمل المعلم مسؤولية دقة وجودة المحتوى الذي يقدمه. تحتفظ المنصة بحق مراجعة المحتوى وإزالته في حال مخالفته للسياسات المعتمدة." },
  { title: "إيقاف الحساب", body: "تحتفظ منصة أطلس بحق تعليق أو إيقاف أي حساب يخالف هذه الشروط أو يسيء استخدام المنصة، وذلك وفقاً لتقديرها." },
  { title: "التعديلات على الشروط", body: "قد نقوم بتحديث هذه الشروط من وقت لآخر. سيتم إشعار المستخدمين بأي تغييرات جوهرية، ويُعد استمرار استخدام المنصة موافقة على الشروط المحدثة." },
  { title: "التواصل", body: "لأي استفسارات تتعلق بهذه الشروط، يمكنك التواصل معنا عبر صفحة اتصل بنا أو البريد الإلكتروني: support@atlas.sa." },
];

export default function TermsPage() {
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">الشروط والأحكام</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">يرجى قراءة هذه الشروط بعناية قبل استخدام منصة أطلس.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-page max-w-4xl">
          <div className="card p-6 md:p-10 space-y-8">
            <p className="text-sm text-slate-500">آخر تحديث: 15 يناير 2026</p>
            {sections.map((s, i) => (
              <div key={i}>
                <h2 className="text-xl font-extrabold text-primary-900 mb-3">{i + 1}. {s.title}</h2>
                <p className="text-slate-600 leading-8">{s.body}</p>
              </div>
            ))}
            <div className="pt-6 border-t border-slate-100">
              <Link href="/contact" className="text-turquoise-700 font-semibold hover:underline">هل لديك سؤال؟ تواصل معنا</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
