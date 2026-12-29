"use client";

import { useEffect, useState } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { LayoutDashboard, Users, BookOpen, CreditCard, Search, Check, X, Clock, ShieldCheck } from "lucide-react";

const navItems = [
  { href: "/admin", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/users", label: "الطلاب والمعلمون", icon: Users },
  { href: "/admin/courses", label: "الدورات والمحتوى", icon: BookOpen },
  { href: "/admin/payments", label: "الاشتراكات والمدفوعات", icon: CreditCard },
];

interface Person {
  id: string;
  name: string;
  email: string;
  role: "طالب" | "معلم";
  status: "نشط" | "موقوف" | "بانتظار الموافقة";
  courses: number;
}

const initialPeople: Person[] = [
  { id: "1", name: "أحمد محمد", email: "ahmad@atlas.sa", role: "طالب", status: "نشط", courses: 3 },
  { id: "2", name: "ريم المطيري", email: "reem@atlas.sa", role: "طالب", status: "نشط", courses: 5 },
  { id: "3", name: "د. سارة الأحمد", email: "sara@atlas.sa", role: "معلم", status: "نشط", courses: 8 },
  { id: "4", name: "م. خالد العتيبي", email: "khaled@atlas.sa", role: "معلم", status: "نشط", courses: 12 },
  { id: "5", name: "أ. منى الشمري", email: "mona@atlas.sa", role: "معلم", status: "بانتظار الموافقة", courses: 0 },
  { id: "6", name: "م. طارق الزهراني", email: "tareq@atlas.sa", role: "معلم", status: "بانتظار الموافقة", courses: 0 },
  { id: "7", name: "عبدالله القحطاني", email: "abdullah@atlas.sa", role: "طالب", status: "نشط", courses: 2 },
  { id: "8", name: "نورة السالم", email: "noura@atlas.sa", role: "معلم", status: "بانتظار الموافقة", courses: 0 },
];

const STORAGE_KEY = "atlas_admin_users";

export default function AdminUsersPage() {
  const [people, setPeople] = useState<Person[]>(initialPeople);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("الكل");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setPeople(JSON.parse(saved));
  }, []);

  const persist = (next: Person[], message?: string) => {
    setPeople(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if (message) {
      setNotice(message);
      setTimeout(() => setNotice(""), 3000);
    }
  };

  const setStatus = (id: string, status: Person["status"]) => {
    const p = people.find((x) => x.id === id);
    persist(people.map((x) => (x.id === id ? { ...x, status } : x)), `تم تحديث حالة ${p?.name} إلى «${status}»`);
  };

  const filtered = people.filter((p) => {
    const matchQ = p.name.includes(query.trim()) || p.email.toLowerCase().includes(query.trim().toLowerCase());
    const matchRole = roleFilter === "الكل" || p.role === roleFilter;
    return matchQ && matchRole;
  });

  const pending = people.filter((p) => p.status === "بانتظار الموافقة");

  return (
    <AuthGuard roles={["admin"]}>
      <DashboardShell title="إدارة الطلاب والمعلمين" subtitle="إدارة الحسابات ومراجعة طلبات المعلمين." navItems={navItems}>
        {notice && <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm font-medium">{notice}</div>}

        {/* Pending teacher requests */}
        {pending.length > 0 && (
          <div className="card p-6 mb-6 border-r-4 border-r-amber-400">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Clock className="h-5 w-5" /></div>
              <div>
                <h2 className="font-extrabold text-primary-900">طلبات المعلمين بانتظار الموافقة ({pending.length})</h2>
                <p className="text-xs text-slate-500">راجع الطلبات واختر الموافقة أو الرفض.</p>
              </div>
            </div>
            <div className="space-y-3">
              {pending.map((p) => (
                <div key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50">
                  <div className="flex items-center gap-3">
                    <span className="h-10 w-10 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center font-bold">{p.name.charAt(0)}</span>
                    <div>
                      <p className="font-semibold text-primary-900 text-sm">{p.name}</p>
                      <p className="text-xs text-slate-500" dir="ltr">{p.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setStatus(p.id, "نشط")} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700">
                      <Check className="h-3.5 w-3.5" /> موافقة
                    </button>
                    <button onClick={() => setStatus(p.id, "موقوف")} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50">
                      <X className="h-3.5 w-3.5" /> رفض
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="card p-4 mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ابحث بالاسم أو البريد الإلكتروني..." className="input-field pr-12" />
          </div>
          <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="input-field md:w-48">
            <option value="الكل">جميع الأدوار</option>
            <option value="طالب">الطلاب</option>
            <option value="معلم">المعلمون</option>
          </select>
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[760px]">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="text-right font-bold px-5 py-4">المستخدم</th>
                  <th className="text-right font-bold px-5 py-4">الدور</th>
                  <th className="text-right font-bold px-5 py-4">الدورات</th>
                  <th className="text-right font-bold px-5 py-4">الحالة</th>
                  <th className="text-right font-bold px-5 py-4">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="h-9 w-9 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center font-bold text-sm">{p.name.charAt(0)}</span>
                        <div>
                          <p className="font-semibold text-primary-900">{p.name}</p>
                          <p className="text-xs text-slate-500" dir="ltr">{p.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${p.role === "معلم" ? "bg-turquoise-50 text-turquoise-700" : "bg-sky-50 text-sky-700"}`}>{p.role}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{p.courses}</td>
                    <td className="px-5 py-4">
                      <span className={`badge ${p.status === "نشط" ? "bg-emerald-50 text-emerald-700" : p.status === "موقوف" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-700"}`}>{p.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {p.status !== "نشط" && (
                          <button onClick={() => setStatus(p.id, "نشط")} className="text-xs font-bold text-emerald-700 hover:underline">تفعيل</button>
                        )}
                        {p.status !== "موقوف" && (
                          <button onClick={() => setStatus(p.id, "موقوف")} className="text-xs font-bold text-rose-600 hover:underline">إيقاف</button>
                        )}
                        {p.status === "موقوف" && <span className="text-xs text-slate-400 inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5" />موقوف</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && <div className="p-8 text-center text-slate-500">لا توجد نتائج مطابقة.</div>}
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
