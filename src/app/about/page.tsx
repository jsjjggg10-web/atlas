import Image from "next/image";
import Link from "next/link";
import { Target, Eye, Heart, ArrowLeft, Users, BookOpen, Award, Globe } from "lucide-react";

export const metadata = {
  title: "من نحن | أطلس",
  description: "تعرف على رسالة أطلس ورؤيتها وقيمها في بناء مستقبل التعليم العربي.",
};

const values = [
  { icon: Target, title: "الجودة أولاً", desc: "نلتزم بتقديم محتوى تعليمي عالي الجودة يحقق قيمة حقيقية للمتعلم." },
  { icon: Heart, title: "الشغف بالتعليم", desc: "نؤمن بأن التعليم رسالة، ونعمل بشغف لتمكين كل متعلم من الوصول إلى هدفه." },
  { icon: Users, title: "مجتمع داعم", desc: "نبني مجتمعاً تعليمياً يربط بين المتعلمين والمعلمين في بيئة إيجابية محفزة." },
  { icon: Globe, title: "إتاحة للجميع", desc: "نسعى لجعل التعليم النوعي متاحاً لكل متعلم عربي في أي مكان وزمان." },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-4">
            تعرّف علينا
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">من نحن</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">
            أطلس منصة تعليمية عربية وُلدت من إيمان عميق بأن المعرفة حق للجميع، وأن التعليم الجيد قادر على تغيير حياة الإنسان.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 bg-turquoise-50 text-turquoise-700">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise-500" />
                قصتنا
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-900 mb-5 leading-tight">
                نضيء طريق المعرفة لكل متعلم عربي
              </h2>
              <p className="text-slate-600 leading-8 mb-4">
                انطلقت منصة <span className="font-bold text-primary-900">أطلس</span> بهدف سد الفجوة بين الرغبة في التعلم والوصول إلى محتوى عربي احترافي وموثوق. نؤمن بأن كل شخص يستحق فرصة للتطور واكتساب مهارات جديدة تفتح له آفاقاً أوسع.
              </p>
              <p className="text-slate-600 leading-8 mb-6">
                نعمل مع نخبة من المعلمين والخبراء لتقديم دورات عملية، واضحة، ومصممة لتناسب احتياجات المتعلم العربي سواء كان طالباً، موظفاً، أو صاحب طموح يسعى لتطوير نفسه.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, value: "+25,000", label: "متعلم" },
                  { icon: BookOpen, value: "+150", label: "دورة" },
                  { icon: Award, value: "+80", label: "معلم" },
                  { icon: Globe, value: "+12", label: "دولة" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-3 bg-slate-50 rounded-xl p-4">
                    <div className="h-10 w-10 rounded-lg bg-turquoise-50 text-turquoise-600 flex items-center justify-center">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xl font-extrabold text-primary-900">{s.value}</p>
                      <p className="text-xs text-slate-500">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=900&fit=crop"
                  alt="فريق أطلس"
                  width={700}
                  height={520}
                  className="object-cover w-full h-[460px]"
                />
              </div>
              <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-xl p-5 border border-slate-100 max-w-[260px]">
                <p className="text-sm font-bold text-primary-900 mb-1">هدفنا</p>
                <p className="text-xs text-slate-600 leading-6">تمكين مليون متعلم عربي من اكتساب مهارات المستقبل بحلول 2030.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f7fafc]">
        <div className="container-page">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="card p-8">
              <div className="h-12 w-12 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center mb-4">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-primary-900 mb-3">رؤيتنا</h2>
              <p className="text-slate-600 leading-8">
                أن نكون المنصة التعليمية العربية الأولى التي يلجأ إليها كل متعلم يبحث عن محتوى موثوق وتجربة تعلم استثنائية تصنع فرقاً حقيقياً في حياته.
              </p>
            </div>
            <div className="card p-8">
              <div className="h-12 w-12 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center mb-4">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-primary-900 mb-3">رسالتنا</h2>
              <p className="text-slate-600 leading-8">
                تقديم تعليم عربي عالي الجودة، عملي ومتاح، يمكّن الأفراد من تطوير مهاراتهم وتحقيق طموحاتهم الشخصية والمهنية في عالم سريع التغير.
              </p>
            </div>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-primary-900 mb-3">قيمنا</h2>
            <p className="text-slate-600">المبادئ التي تقود عملنا كل يوم</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card p-6 text-center hover:shadow-soft transition">
                <div className="h-14 w-14 rounded-2xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="h-7 w-7" />
                </div>
                <h3 className="font-bold text-primary-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-600 leading-7">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="bg-primary-900 rounded-3xl p-8 md:p-12 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-hero-pattern opacity-60" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">كن جزءاً من مجتمع أطلس</h2>
              <p className="text-slate-200 leading-8 mb-8">
                سواء كنت متعلماً تبحث عن التطور أو معلماً يرغب في مشاركة خبرته، مكانك معنا.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register" className="btn-white">
                  ابدأ رحلتك الآن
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
    </div>
  );
}

