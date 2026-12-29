"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, Mail, Lock, Eye, EyeOff, User, UserPlus, GraduationCap, Presentation } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Role } from "@/types";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const { register, user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [accept, setAccept] = useState(true);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }
    if (!accept) {
      setError("يرجى الموافقة على الشروط والأحكام للمتابعة.");
      return;
    }
    setLoading(true);
    const res = await register({ name, email, password, role });
    setLoading(false);
    if (!res.ok) {
      setError(res.error || "تعذر إنشاء الحساب.");
      return;
    }
    router.push(role === "teacher" ? "/teacher" : "/dashboard");
  };

  if (user) {
    const dest = user.role === "admin" ? "/admin" : user.role === "teacher" ? "/teacher" : "/dashboard";
    return (
      <div className="min-h-[70vh] bg-[#f7fafc] flex items-center justify-center py-12 px-4">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="h-16 w-16 rounded-full bg-turquoise-50 text-turquoise-600 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-primary-900 mb-2">لديك حساب بالفعل</h1>
          <p className="text-slate-600 mb-6">أنت مسجل الدخول حالياً باسم {user.name}.</p>
          <Link href={dest} className="btn-primary w-full !justify-center">الانتقال إلى لوحة التحكم</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#f7fafc] py-12 px-4">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Visual side */}
        <div className="hidden lg:block bg-primary-900 text-white rounded-3xl p-10 relative overflow-hidden min-h-[620px]">
          <div className="absolute inset-0 bg-hero-pattern" />
          <div className="absolute -top-16 -left-16 h-64 w-64 rounded-full bg-turquoise-500/20 blur-3xl" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-turquoise-500 text-white">
                <BookOpen className="h-6 w-6" />
              </span>
              <span className="text-2xl font-extrabold text-white">أطلس</span>
            </Link>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-4 text-white">
              ابدأ رحلتك التعليمية اليوم
            </h2>
            <p className="text-slate-200 leading-8 mb-10 max-w-md">
              أنشئ حسابك مجاناً وانضم إلى مجتمع من المتعلمين الطموحين والمعلمين المتميزين.
            </p>
            <div className="space-y-5">
              {[
                { title: "تعلم بلا حدود", desc: "وصول إلى دورات متنوعة في مختلف المجالات." },
                { title: "تجربة تفاعلية", desc: "دروس، اختبارات، وواجبات تعزز فهمك." },
                { title: "شهادات معتمدة", desc: "احصل على شهادة تثبت إنجازك بعد كل دورة." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-turquoise-300 shrink-0">✦</span>
                  <div>
                    <p className="font-bold text-white">{item.title}</p>
                    <p className="text-sm text-slate-300 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:justify-self-center">
          <div className="card p-8 md:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-turquoise-50 text-turquoise-600 mb-4 lg:hidden">
                <BookOpen className="h-7 w-7" />
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-primary-900 mb-2">إنشاء حساب جديد</h1>
              <p className="text-slate-600">انضم إلى أطلس وابدأ التعلم الآن</p>
            </div>

            {error && (
              <div className="mb-5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role selector */}
              <div>
                <p className="label">نوع الحساب</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-right transition",
                      role === "student" ? "border-turquoise-500 bg-turquoise-50 text-turquoise-800" : "border-slate-200 hover:bg-slate-50 text-slate-700"
                    )}
                  >
                    <GraduationCap className={cn("h-5 w-5", role === "student" ? "text-turquoise-600" : "text-slate-400")} />
                    <div>
                      <p className="text-sm font-bold">طالب</p>
                      <p className="text-[11px] text-slate-500">أريد تعلم مهارات جديدة</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("teacher")}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3 text-right transition",
                      role === "teacher" ? "border-turquoise-500 bg-turquoise-50 text-turquoise-800" : "border-slate-200 hover:bg-slate-50 text-slate-700"
                    )}
                  >
                    <Presentation className={cn("h-5 w-5", role === "teacher" ? "text-turquoise-600" : "text-slate-400")} />
                    <div>
                      <p className="text-sm font-bold">معلم</p>
                      <p className="text-[11px] text-slate-500">أريد تقديم دوراتي</p>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="label" htmlFor="name">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-field pr-12"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="email">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field pr-12"
                    placeholder="ahmad@atlas.sa"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="password">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pr-12 pl-12"
                    placeholder="6 أحرف على الأقل"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="label" htmlFor="confirm">تأكيد كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="confirm"
                    type={showPassword ? "text" : "password"}
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="input-field pr-12"
                    placeholder="أعد إدخال كلمة المرور"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={accept}
                  onChange={(e) => setAccept(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-turquoise-600 focus:ring-turquoise-500"
                />
                <span>
                  أوافق على{" "}
                  <Link href="/terms" className="text-turquoise-700 font-semibold hover:underline">الشروط والأحكام</Link>
                  {" "}و{" "}
                  <Link href="/privacy" className="text-turquoise-700 font-semibold hover:underline">سياسة الخصوصية</Link>
                </span>
              </label>

              <button type="submit" disabled={loading} className="btn-primary w-full !justify-center !py-3.5 disabled:opacity-70">
                <UserPlus className="h-5 w-5" />
                {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              لديك حساب بالفعل؟{" "}
              <Link href="/login" className="text-turquoise-700 font-bold hover:underline">
                تسجيل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


