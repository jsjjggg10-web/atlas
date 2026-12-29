"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 4000);
  };

  if (done) {
    return (
      <div className="flex items-center gap-2 text-xs font-semibold text-turquoise-300 bg-white/10 rounded-lg px-3 py-3">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        تم تسجيل بريدك بنجاح، شكراً لانضمامك!
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="بريدك الإلكتروني"
        className="w-full rounded-lg bg-white/10 border border-white/15 px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-turquoise-400"
      />
      <button
        type="submit"
        aria-label="اشتراك"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-turquoise-500 hover:bg-turquoise-400 text-white transition"
      >
        <Send className="h-4 w-4 rotate-180" />
      </button>
    </form>
  );
}
