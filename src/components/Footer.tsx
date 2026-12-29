import Link from "next/link";
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";

const quickLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/courses", label: "الدورات" },
  { href: "/teachers", label: "المعلمون" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "اتصل بنا" },
];

const supportLinks = [
  { href: "/faq", label: "الأسئلة الشائعة" },
  { href: "/terms", label: "الشروط والأحكام" },
  { href: "/privacy", label: "سياسة الخصوصية" },
  { href: "/contact", label: "مركز المساعدة" },
];

const categories = [
  { href: "/courses?category=اللغات", label: "اللغات" },
  { href: "/courses?category=البرمجة والتقنية", label: "البرمجة والتقنية" },
  { href: "/courses?category=إدارة الأعمال", label: "إدارة الأعمال" },
  { href: "/courses?category=التصميم", label: "التصميم" },
];

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container-page section-padding pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-turquoise-500 text-white">
                <BookOpen className="h-6 w-6" />
              </span>
              <div className="leading-tight">
                <span className="block text-2xl font-extrabold text-white">أطلس</span>
                <span className="block text-[11px] font-semibold text-turquoise-200 -mt-0.5">منصة التعليم العربية</span>
              </div>
            </Link>
            <p className="text-slate-300 text-sm leading-7 mb-6">
              منصة تعليمية عربية رائدة تهدف إلى تمكين المتعلمين من اكتساب مهارات جديدة وبناء مستقبل أفضل من خلال محتوى عالي الجودة ومعلمون متميزون.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: "تويتر" },
                { icon: Instagram, label: "انستغرام" },
                { icon: Youtube, label: "يوتيوب" },
                { icon: Facebook, label: "فيسبوك" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-turquoise-500 hover:text-white transition"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">روابط سريعة</h3>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-slate-300 text-sm hover:text-turquoise-300 transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">التخصصات</h3>
            <ul className="space-y-3">
              {categories.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-300 text-sm hover:text-turquoise-300 transition">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/courses" className="text-turquoise-300 text-sm font-semibold hover:text-turquoise-200 transition">
                  عرض كل التخصصات ←
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-5">تواصل معنا</h3>
            <ul className="space-y-4 text-sm text-slate-300 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-turquoise-400 shrink-0 mt-0.5" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-turquoise-400 shrink-0" />
                <span dir="ltr" className="text-right">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-turquoise-400 shrink-0" />
                <span>support@atlas.sa</span>
              </li>
            </ul>
            <div>
              <p className="text-sm font-semibold text-white mb-3">اشترك في نشرتنا البريدية</p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} منصة أطلس. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-6">
            {supportLinks.slice(1, 3).map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-turquoise-300 transition">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

