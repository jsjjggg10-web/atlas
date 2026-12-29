"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { courses as baseCourses } from "@/lib/data";
import { LayoutDashboard, Users, BookOpen, CreditCard, Search, Check, X, Eye } from "lucide-react";

const navItems = [
  { href: "/admin", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/users", label: "الطلاب والمعلمون", icon: Users },
  { href: "/admin/courses", label: "الدورات والمحتوى", icon: BookOpen },
  { href: "/admin/payments", label: "الاشتراكات والمدفوعات", icon: CreditCard },
];

const initialItems = [
  ...baseCourses.slice(0, 6).map((c) => ({
    id: c.id, title: c.title, category: c.category, instructor: c.instructorName,
    price: c.price, status: "منشورة" as "منشورة" | "قيد المراجعة" | "محذوفة",
  })),
  { id: "pending-1", title: "أساسيات التسويق الرقمي", category: "إدارة الأعمال", instructor: "أ. منى الشمري", price: 199, status: "قيد المراجعة" as const },
  { id: "pending-2", title: "مقدمة في علم البيانات", category: "البرمجة والتقنية", instructor: "م. طارق الزهراني", price: 249, status: "قيد المراجعة" as const },
];

export default function AdminCoursesPage() {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");

  const updateStatus = (id: string, status: typeof initialItems[number]["status"]) => {
    const item = items.find((i) => i.id === id);
    setItems(items.map((i) => (i.id === id ? { ...i, status } : i)));
    setNotice(`تم تحديث حالة «${item?.title}» إلى «${status}»`);
    setTimeout(() => setNotice(""), 3000);
  };

  const filtered = items.filter((i) => i.title.includes(query.trim()) || i.instructor.includes(query.trim()));

  return (
    <AuthGuard roles={["admin"]}>
      <DashboardShell title="إدارة الدورات والمحتوى" subtitle="راجع الدورات المنشورة والجديدة، وأدر حالة المحتوى." navItems={navItems}>
        {notice && <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm font-medium">{notice}</div>}

        <div className="card p-4 mb-6">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث باسم الدورة أو المعلم..." className="input-field pr-12" />
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[780px]">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-right font-bold px-5 py-4">الدورة</th>
                  <th className="text-right font-bold px-5 py-4">التخصص</th>
                  <th className="text-right font-bold px-5 py-4">المعلم</th>
                  <th className="text-right font-bold px-5 py-4">السعر</th>
                  <th className="text-right font-bold px-5 py-4">الحالة</th>
                  <th className="text-right font-bold px-5 py-4">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((i) => (
                  <tr key={i.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4 font-semibold text-primary-900 max-w-[260px] truncate">{i.title}</td>
                    <td className="px-5 py-4 text-slate-600">{i.category}</td>
                    <td className="px-5 py-4 text-slate-600">{i.instructor}</td>
                    <td className="px-5 py-4 text-slate-700">{i.price} ر.س</td>
                    <td className="px-5 py-4">
                      <span className={`badge ${i.status === "منشورة" ? "bg-emerald-50 text-emerald-700" : i.status === "قيد المراجعة" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"}`}>{i.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {i.status !== "منشورة" && (
                          <button onClick={() => updateStatus(i.id, "منشورة")} className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100">
                            <Check className="h-3.5 w-3.5" /> نشر
                          </button>
                        )}
                        {i.status === "قيد المراجعة" && (
                          <button onClick={() => updateStatus(i.id, "محذوفة")} className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100">
                            <X className="h-3.5 w-3.5" /> رفض
                          </button>
                        )}
                        {i.status === "منشورة" && baseCourses.some((c) => c.id === i.id) && (
                          <a href={`/courses/${i.id}`} className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-primary-800 hover:bg-slate-200">
                            <Eye className="h-3.5 w-3.5" /> عرض
                          </a>
                        )}
                      </div>
                    </td>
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
