"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error || "حدث خطأ أثناء تسجيل الدخول.");
      return;
    }
    // توجيه المستخدم إلى لوحة التحكم المناسبة لصلاحيته
    const destination =
      res.role === "admin" ? "/admin" : res.role === "teacher" ? "/teacher" : "/dashboard";
    router.push(destination);
  };

  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError("");
  };

  // If already logged in, show quick link
  if (user) {
    const dest = user.role === "admin" ? "/admin" : user.role === "teacher" ? "/teacher" : "/dashboard";
    return (
      <div className="min-h-[70vh] bg-[#f7fafc] flex items-center justify-center py-12 px-4">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="h-16 w-16 rounded-full bg-turquoise-50 text-turquoise-600 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-primary-900 mb-2">أهلاً بعودتك، {user.name}</h1>
          <p className="text-slate-600 mb-6">أنت مسجل الدخول بالفعل.</p>
          <Link href={dest} className="btn-primary w-full !justify-center">الانتقال إلى لوحة التحكم</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#f7fafc] py-12 px-4">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Visual side */}
        <div className="hidden lg:block bg-primary-900 text-white rounded-3xl p-10 relative overflow-hidden min-h-[560px]">
          <div className="absolute inset-0 bg-hero-pattern" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-turquoise-500/20 blur-3xl" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-10">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-turquoise-500 text-white">
                <BookOpen className="h-6 w-6" />
              </span>
              <span className="text-2xl font-extrabold text-white">أطلس</span>
            </Link>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-4 text-white">
              مرحباً بك مجدداً في رحلة التعلم
            </h2>
            <p className="text-slate-200 leading-8 mb-10 max-w-md">
              سجّل دخولك للوصول إلى دوراتك، متابعة تقدمك، والاستمرار من حيث توقفت.
            </p>
            <div className="space-y-4">
              {[
                "وصول فوري لجميع دوراتك",
                "تابع تقدمك وأنجز أهدافك",
                "تواصل مع معلميك وزملائك",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-100">
                  <span className="h-6 w-6 rounded-full bg-turquoise-500/30 text-turquoise-300 flex items-center justify-center text-xs">✓</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-12 bg-white/10 border border-white/10 rounded-2xl p-5">
              <p className="text-sm font-bold text-white mb-3">حسابات تجريبية سريعة:</p>
              <div className="space-y-2 text-sm">
                <button onClick={() => fillDemo("student@atlas.sa", "123456")} className="w-full text-right px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition">
                  <span className="text-turquoise-300 font-semibold">طالب:</span> student@atlas.sa / 123456
                </button>
                <button onClick={() => fillDemo("teacher@atlas.sa", "123456")} className="w-full text-right px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition">
                  <span className="text-turquoise-300 font-semibold">معلم:</span> teacher@atlas.sa / 123456
                </button>
                <button onClick={() => fillDemo("admin@atlas.sa", "123456")} className="w-full text-right px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 transition">
                  <span className="text-turquoise-300 font-semibold">مدير:</span> admin@atlas.sa / 123456
                </button>
              </div>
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
              <h1 className="text-2xl md:text-3xl font-extrabold text-primary-900 mb-2">تسجيل الدخول</h1>
              <p className="text-slate-600">أدخل بياناتك للوصول إلى حسابك</p>
            </div>

            {error && (
              <div className="mb-5 rounded-xl bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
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
                <div className="flex items-center justify-between mb-2">
                  <label className="label !mb-0" htmlFor="password">كلمة المرور</label>
                  <button type="button" onClick={() => alert("في النسخة التجريبية يمكنك استخدام الحسابات الجاهزة المعروضة.")} className="text-xs text-turquoise-700 hover:underline font-semibold">
                    نسيت كلمة المرور؟
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input-field pr-12 pl-12"
                    placeholder="أدخل كلمة المرور"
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

              <button type="submit" disabled={loading} className="btn-primary w-full !justify-center !py-3.5 disabled:opacity-70">
                <LogIn className="h-5 w-5" />
                {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              ليس لديك حساب؟{" "}
              <Link href="/register" className="text-turquoise-700 font-bold hover:underline">
                إنشاء حساب جديد
              </Link>
            </p>

            {/* Mobile demo accounts */}
            <div className="mt-6 pt-6 border-t border-slate-100 lg:hidden">
              <p className="text-xs font-bold text-slate-500 mb-3">تجربة سريعة:</p>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => fillDemo("student@atlas.sa", "123456")} className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-primary-800 hover:bg-slate-200">طالب</button>
                <button onClick={() => fillDemo("teacher@atlas.sa", "123456")} className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-primary-800 hover:bg-slate-200">معلم</button>
                <button onClick={() => fillDemo("admin@atlas.sa", "123456")} className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-semibold text-primary-800 hover:bg-slate-200">مدير</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


