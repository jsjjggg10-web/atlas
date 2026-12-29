"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, PlayCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useApp } from "@/lib/app-context";

export function EnrollButton({ courseId, priceLabel }: { courseId: string; priceLabel: string }) {
  const { user } = useAuth();
  const { getEnrollment, enroll } = useApp();
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const enrollment = getEnrollment(courseId);

  const handleEnroll = async () => {
    setMessage(null);
    setLoading(true);
    // Simulate small delay for UX
    await new Promise((r) => setTimeout(r, 400));
    const res = enroll(courseId);
    setMessage({ type: res.ok ? "success" : "error", text: res.message });
    setLoading(false);
  };

  if (enrollment) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 text-emerald-700 px-4 py-3 text-sm font-semibold border border-emerald-100">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          أنت مشترك في هذه الدورة
        </div>
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-slate-600">نسبة التقدم</span>
            <span className="font-bold text-primary-900">{enrollment.progress}%</span>
          </div>
          <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-turquoise-500 rounded-full transition-all" style={{ width: `${enrollment.progress}%` }} />
          </div>
        </div>
        <Link href="/dashboard" className="btn-primary w-full !justify-center">
          <PlayCircle className="h-5 w-5" />
          متابعة التعلم
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button onClick={handleEnroll} disabled={loading} className="btn-primary w-full !justify-center !py-3.5 disabled:opacity-70">
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {user ? `اشترك الآن مقابل ${priceLabel}` : "سجّل الدخول للاشتراك"}
      </button>
      {!user && (
        <p className="text-xs text-slate-500 text-center">
          <Link href="/login" className="text-turquoise-700 font-semibold hover:underline">سجّل الدخول</Link>
          {" "}أو{" "}
          <Link href="/register" className="text-turquoise-700 font-semibold hover:underline">أنشئ حساباً جديداً</Link>
          {" "}للاشتراك في الدورة.
        </p>
      )}
      {message && (
        <div className={`rounded-xl px-4 py-3 text-sm font-medium ${message.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-rose-50 text-rose-700 border border-rose-100"}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
