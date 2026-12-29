"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { useApp } from "@/lib/app-context";

export default function ContactPage() {
  const { addContactMessage } = useApp();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("يرجى تعبئة الحقول المطلوبة.");
      return;
    }
    addContactMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || "استفسار عام",
      message: form.message.trim(),
    });
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-[#f7fafc] min-h-screen">
      <section className="bg-primary-900 text-white py-14 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="container-page relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm font-semibold text-turquoise-200 mb-4">
            نحن هنا لمساعدتك
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">اتصل بنا</h1>
          <p className="text-slate-200 text-lg max-w-2xl leading-8">
            يسعدنا تواصلك معنا للإجابة عن استفساراتك أو استقبال اقتراحاتك. فريق أطلس جاهز لخدمتك.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Info */}
            <div className="space-y-5">
              <div className="card p-6">
                <h2 className="text-xl font-extrabold text-primary-900 mb-5">معلومات التواصل</h2>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-primary-900 text-sm mb-1">العنوان</p>
                      <p className="text-sm text-slate-600 leading-7">الرياض، المملكة العربية السعودية<br />طريق الملك فهد، حي العليا</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-primary-900 text-sm mb-1">الهاتف</p>
                      <p className="text-sm text-slate-600" dir="ltr">+966 50 123 4567</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-primary-900 text-sm mb-1">البريد الإلكتروني</p>
                      <p className="text-sm text-slate-600">support@atlas.sa</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-primary-900 text-sm mb-1">ساعات العمل</p>
                      <p className="text-sm text-slate-600 leading-7">الأحد - الخميس: 9 صباحاً - 6 مساءً<br />الجمعة والسبت: مغلق</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card p-6 bg-primary-900 text-white border-none">
                <div className="flex items-center gap-3 mb-3">
                  <MessageSquare className="h-6 w-6 text-turquoise-300" />
                  <h3 className="font-bold text-white">تحتاج مساعدة سريعة؟</h3>
                </div>
                <p className="text-sm text-slate-200 leading-7 mb-4">
                  يمكنك الاطلاع على صفحة الأسئلة الشائعة للحصول على إجابات فورية لأكثر الاستفسارات شيوعاً.
                </p>
                <a href="/faq" className="inline-flex items-center gap-2 text-sm font-bold text-turquoise-300 hover:text-turquoise-200">
                  الذهاب للأسئلة الشائعة ←
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="card p-6 md:p-8">
                <h2 className="text-xl font-extrabold text-primary-900 mb-2">أرسل لنا رسالة</h2>
                <p className="text-slate-600 text-sm mb-6">املأ النموذج التالي وسنعاود التواصل معك في أقرب وقت ممكن.</p>

                {sent ? (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center">
                    <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-primary-900 mb-2">تم إرسال رسالتك بنجاح!</h3>
                    <p className="text-slate-600 mb-6">شكراً لتواصلك معنا. سيقوم فريقنا بالرد عليك خلال 24 ساعة عمل.</p>
                    <button onClick={() => setSent(false)} className="btn-primary">
                      إرسال رسالة جديدة
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-5">
                    {error && (
                      <div className="rounded-xl bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">
                        {error}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="label" htmlFor="name">الاسم الكامل <span className="text-rose-500">*</span></label>
                        <input id="name" name="name" value={form.name} onChange={onChange} className="input-field" placeholder="اكتب اسمك" required />
                      </div>
                      <div>
                        <label className="label" htmlFor="email">البريد الإلكتروني <span className="text-rose-500">*</span></label>
                        <input id="email" name="email" type="email" value={form.email} onChange={onChange} className="input-field" placeholder="ahmad@atlas.sa" dir="ltr" required />
                      </div>
                    </div>
                    <div>
                      <label className="label" htmlFor="subject">الموضوع</label>
                      <select id="subject" name="subject" value={form.subject} onChange={onChange} className="input-field">
                        <option value="">اختر موضوع الرسالة</option>
                        <option value="استفسار عن دورة">استفسار عن دورة</option>
                        <option value="مشكلة تقنية">مشكلة تقنية</option>
                        <option value="الاشتراكات والدفع">الاشتراكات والدفع</option>
                        <option value="الانضمام كمعلم">الانضمام كمعلم</option>
                        <option value="اقتراح">اقتراح</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                    </div>
                    <div>
                      <label className="label" htmlFor="message">الرسالة <span className="text-rose-500">*</span></label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        className="input-field min-h-[160px] resize-y"
                        placeholder="اكتب رسالتك هنا..."
                        required
                      />
                    </div>
                    <button type="submit" className="btn-primary">
                      <Send className="h-4 w-4 rotate-180" />
                      إرسال الرسالة
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

