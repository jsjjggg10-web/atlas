"use client";

import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { LayoutDashboard, Users, BookOpen, CreditCard, TrendingUp, UserCheck, CheckCircle2, Clock, BarChart3, ArrowLeft } from "lucide-react";

const navItems = [
  { href: "/admin", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/users", label: "الطلاب والمعلمون", icon: Users },
  { href: "/admin/courses", label: "الدورات والمحتوى", icon: BookOpen },
  { href: "/admin/payments", label: "الاشتراكات والمدفوعات", icon: CreditCard },
];

const monthlyData = [
  { month: "يناير", value: 42 },
  { month: "فبراير", value: 55 },
  { month: "مارس", value: 48 },
  { month: "أبريل", value: 70 },
  { month: "مايو", value: 65 },
  { month: "يونيو", value: 88 },
  { month: "يوليو", value: 95 },
];

export default function AdminDashboardPage() {
  const stats = [
    { label: "إجمالي الطلاب", value: "٢٥,٤٢٠", icon: Users, color: "bg-sky-50 text-sky-700" },
    { label: "إجمالي المعلمين", value: "٨٤", icon: UserCheck, color: "bg-emerald-50 text-emerald-700" },
    { label: "الدورات المنشورة", value: "١٥٢", icon: BookOpen, color: "bg-amber-50 text-amber-700" },
    { label: "الإيرادات هذا الشهر", value: "٨٧,٦٠٠ ر.س", icon: TrendingUp, color: "bg-turquoise-50 text-turquoise-700" },
  ];

  return (
    <AuthGuard roles={["admin"]}>
      <DashboardShell
        title="لوحة تحكم الإدارة"
        subtitle="إطلالة شاملة على أداء المنصة والمستخدمين."
        navItems={navItems}
      >
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-extrabold text-primary-900">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
          {/* Chart */}
          <div className="xl:col-span-2 card p-6">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-extrabold text-primary-900">نمو الاشتراكات</h2>
                <p className="text-xs text-slate-500 mt-1">عدد الاشتراكات الجديدة خلال الأشهر الأخيرة (بيانات تجريبية)</p>
              </div>
              <span className="badge bg-emerald-50 text-emerald-700 inline-flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                +24%
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 h-56 pt-4 border-b border-slate-100">
              {monthlyData.map((d) => (
                <div key={d.month} className="flex-1 flex flex-col items-center justify-end h-full">
                  <span className="text-xs font-bold text-primary-800 mb-2">{d.value}</span>
                  <div className="w-full max-w-12 bg-gradient-to-t from-primary-800 to-turquoise-500 rounded-t-lg transition-all hover:opacity-80" style={{ height: `${d.value}%` }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-3 pt-3">
              {monthlyData.map((d) => (
                <span key={d.month} className="flex-1 text-center text-xs text-slate-500">{d.month}</span>
              ))}
            </div>
          </div>

          {/* Pending items */}
          <div className="card p-6">
            <h2 className="text-lg font-extrabold text-primary-900 mb-5">مهام تحتاج انتباهك</h2>
            <div className="space-y-3">
              {[
                { icon: UserCheck, title: "طلبات معلمين جديدة", count: 3, href: "/admin/users", color: "bg-amber-50 text-amber-600" },
                { icon: BookOpen, title: "دورات بانتظار المراجعة", count: 2, href: "/admin/courses", color: "bg-sky-50 text-sky-600" },
                { icon: CreditCard, title: "مدفوعات قيد التحقق", count: 1, href: "/admin/payments", color: "bg-turquoise-50 text-turquoise-600" },
              ].map((t) => (
                <Link key={t.title} href={t.href} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${t.color}`}><t.icon className="h-5 w-5" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-primary-900">{t.title}</p>
                    <p className="text-xs text-slate-500">{t.count} عناصر</p>
                  </div>
                  <ArrowLeft className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <h3 className="text-sm font-bold text-primary-900 mb-3">حالة المنصة</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between"><span className="text-slate-600">جاهزية الخوادم</span><span className="font-semibold text-emerald-600 inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" />ممتازة</span></div>
                <div className="flex items-center justify-between"><span className="text-slate-600">الدروس المباشرة اليوم</span><span className="font-semibold text-primary-900 inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />٦ حصص</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/admin/users" className="card p-5 flex items-center gap-4 hover:shadow-soft transition">
            <div className="h-11 w-11 rounded-xl bg-primary-50 text-primary-700 flex items-center justify-center"><Users className="h-5 w-5" /></div>
            <div><p className="font-bold text-primary-900">إدارة المستخدمين</p><p className="text-xs text-slate-500 mt-0.5">الطلاب والمعلمين وطلبات الانضمام</p></div>
          </Link>
          <Link href="/admin/courses" className="card p-5 flex items-center gap-4 hover:shadow-soft transition">
            <div className="h-11 w-11 rounded-xl bg-turquoise-50 text-turquoise-700 flex items-center justify-center"><BookOpen className="h-5 w-5" /></div>
            <div><p className="font-bold text-primary-900">إدارة المحتوى</p><p className="text-xs text-slate-500 mt-0.5">الدورات والدروس والملفات</p></div>
          </Link>
          <Link href="/contact" className="card p-5 flex items-center gap-4 hover:shadow-soft transition">
            <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center"><BarChart3 className="h-5 w-5" /></div>
            <div><p className="font-bold text-primary-900">رسائل المستخدمين</p><p className="text-xs text-slate-500 mt-0.5">عرض استفسارات المتعلمين</p></div>
          </Link>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
