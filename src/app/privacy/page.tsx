import Link from "next/link";

export const metadata = {
  title: "سياسة الخصوصية | أطلس",
  description: "سياسة الخصوصية الخاصة بمنصة أطلس التعليمية.",
};

const sections = [
  { title: "المعلومات التي نجمعها", body: "نجمع المعلومات التي تقدمها لنا مباشرة عند إنشاء الحساب أو التواصل معنا، مثل الاسم والبريد الإلكتروني ومعلومات الملف الشخصي. كما قد نجمع بيانات الاستخدام لتحسين تجربة التعلم." },
  { title: "كيف نستخدم معلوماتك", body: "نستخدم معلوماتك لتوفير خدمات المنصة، إدارة حسابك، تحسين المحتوى، التواصل معك بشأن التحديثات المهمة، ودعم تجربتك التعليمية." },
  { title: "حماية البيانات", body: "نتخذ إجراءات تقنية وتنظيمية مناسبة لحماية بياناتك من الوصول غير المصرح به أو التعديل أو الإفصاح أو الإتلاف." },
  { title: "مشاركة المعلومات", body: "لا نبيع بياناتك الشخصية. قد نشارك معلومات محدودة مع مزودي الخدمات الذين يساعدوننا في تشغيل المنصة (مثل خدمات الاستضافة والدفع) وفق التزامات سرية." },
  { title: "ملفات تعريف الارتباط", body: "قد نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لتحسين أداء المنصة وتذكر تفضيلاتك وتحليل الاستخدام." },
  { title: "حقوقك", body: "يحق لك الوصول إلى بياناتك الشخصية أو تحديثها أو طلب حذفها، وفق الأنظمة المعمول بها. يمكنك تعديل معظم بياناتك من صفحة الإعدادات." },
  { title: "الاحتفاظ بالبيانات", body: "نحتفظ ببياناتك طالما كان حسابك نشطاً أو حسب الحاجة لتقديم الخدمات والالتزام بالمتطلبات النظامية." },
  { title: "التواصل معنا", body: "إذا كان لديك أي سؤال حول سياسة الخصوصية، تواصل معنا عبر البريد: support@atlas.sa." },
];

export default function PrivacyPage() {
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">سياسة الخصوصية</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">نلتزم بحماية خصوصيتك وبياناتك الشخصية على منصة أطلس.</p>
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
              <Link href="/contact" className="text-turquoise-700 font-semibold hover:underline">تواصل معنا بخصوص الخصوصية</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
