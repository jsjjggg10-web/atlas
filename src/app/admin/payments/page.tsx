"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { LayoutDashboard, Users, BookOpen, CreditCard, CheckCircle2, Clock, XCircle, MessageSquare } from "lucide-react";

const navItems = [
  { href: "/admin", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/users", label: "الطلاب والمعلمون", icon: Users },
  { href: "/admin/courses", label: "الدورات والمحتوى", icon: BookOpen },
  { href: "/admin/payments", label: "الاشتراكات والمدفوعات", icon: CreditCard },
];

const transactions = [
  { id: "1", student: "أحمد محمد", course: "إتقان اللغة الإنجليزية", amount: 199, method: "بطاقة بنكية", status: "مكتملة", date: "2026/01/12" },
  { id: "2", student: "ريم المطيري", course: "تطوير تطبيقات الويب", amount: 299, method: "بطاقة بنكية", status: "مكتملة", date: "2026/01/11" },
  { id: "3", student: "عبدالله القحطاني", course: "مهارات القيادة", amount: 179, method: "محفظة إلكترونية", status: "قيد التحقق", date: "2026/01/11" },
  { id: "4", student: "نوف السبيعي", course: "البرمجة بلغة بايثون", amount: 159, method: "بطاقة بنكية", status: "مكتملة", date: "2026/01/10" },
  { id: "5", student: "فيصل الدوسري", course: "فن إدارة الوقت", amount: 99, method: "بطاقة بنكية", status: "مرفوضة", date: "2026/01/09" },
];

export default function AdminPaymentsPage() {
  return (
    <AuthGuard roles={["admin"]}>
      <DashboardShell title="الاشتراكات والمدفوعات" subtitle="متابعة عمليات الاشتراك وحالة المدفوعات." navItems={navItems}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><CheckCircle2 className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">٨٧,٦٠٠ ر.س</p><p className="text-xs text-slate-500">إجمالي الإيرادات</p></div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Clock className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">٣</p><p className="text-xs text-slate-500">معاملات قيد التحقق</p></div>
          </div>
          <div className="card p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center"><XCircle className="h-5 w-5" /></div>
            <div><p className="text-xl font-extrabold text-primary-900">٢</p><p className="text-xs text-slate-500">معاملات مرفوضة</p></div>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-4">
            <h2 className="font-bold text-primary-900">سجل العمليات</h2>
            <Link href="/contact" className="text-xs font-semibold text-turquoise-700 hover:underline inline-flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" />
              مراجعة استفسارات الدفع
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[720px]">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-right font-bold px-5 py-4">الطالب</th>
                  <th className="text-right font-bold px-5 py-4">الدورة</th>
                  <th className="text-right font-bold px-5 py-4">المبلغ</th>
                  <th className="text-right font-bold px-5 py-4">وسيلة الدفع</th>
                  <th className="text-right font-bold px-5 py-4">الحالة</th>
                  <th className="text-right font-bold px-5 py-4">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-semibold text-primary-900">{t.student}</td>
                    <td className="px-5 py-4 text-slate-600">{t.course}</td>
                    <td className="px-5 py-4 font-bold text-primary-900">{t.amount} ر.س</td>
                    <td className="px-5 py-4 text-slate-600">{t.method}</td>
                    <td className="px-5 py-4">
                      <span className={`badge ${t.status === "مكتملة" ? "bg-emerald-50 text-emerald-700" : t.status === "قيد التحقق" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`}>{t.status}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-500 text-xs">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
