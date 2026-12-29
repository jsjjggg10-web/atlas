"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { courses as baseCourses } from "@/lib/data";
import { LayoutDashboard, BookOpen, Users, PlusCircle, Pencil, Trash2, X, Save, Video, FileText, Calendar, ClipboardList } from "lucide-react";
import { Suspense } from "react";

const navItems = [
  { href: "/teacher", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/teacher/courses", label: "دوراتي", icon: BookOpen },
  { href: "/teacher/students", label: "الطلاب", icon: Users },
];

interface ManagedCourse {
  id: string;
  title: string;
  category: string;
  level: string;
  price: number;
  status: "منشورة" | "مسودة";
  lessonsCount: number;
  studentsCount: number;
  description: string;
}

const STORAGE_KEY = "atlas_teacher_courses";

function TeacherCoursesInner() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const [myCourses, setMyCourses] = useState<ManagedCourse[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", category: "البرمجة والتقنية", level: "مبتدئ", price: 199, description: "", status: "مسودة" as "منشورة" | "مسودة" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setMyCourses(JSON.parse(saved));
    } else {
      // seed from base courses belonging to demo teacher or first two
      const owned = baseCourses.filter((c) => c.instructorName === user?.name);
      const seed = (owned.length > 0 ? owned : baseCourses.slice(0, 2)).map((c) => ({
        id: c.id,
        title: c.title,
        category: c.category,
        level: c.level,
        price: c.price,
        status: "منشورة" as const,
        lessonsCount: c.lessonsCount,
        studentsCount: c.studentsCount,
        description: c.description,
      }));
      setMyCourses(seed);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    }
  }, [user?.name]);

  useEffect(() => {
    if (searchParams.get("new") === "1") setShowForm(true);
  }, [searchParams]);

  const persist = (next: ManagedCourse[]) => {
    setMyCourses(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const resetForm = () => {
    setForm({ title: "", category: "البرمجة والتقنية", level: "مبتدئ", price: 199, description: "", status: "مسودة" });
    setEditingId(null);
    setShowForm(false);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (editingId) {
      persist(myCourses.map((c) => (c.id === editingId ? { ...c, ...form, title: form.title.trim(), description: form.description.trim() } : c)));
      setNotice("تم تحديث الدورة بنجاح.");
    } else {
      const newCourse: ManagedCourse = {
        id: `tc-${Date.now()}`,
        title: form.title.trim(),
        category: form.category,
        level: form.level,
        price: Number(form.price),
        status: form.status,
        lessonsCount: 0,
        studentsCount: 0,
        description: form.description.trim(),
      };
      persist([newCourse, ...myCourses]);
      setNotice("تم إنشاء الدورة بنجاح.");
    }
    resetForm();
    setTimeout(() => setNotice(""), 3000);
  };

  const onEdit = (c: ManagedCourse) => {
    setForm({ title: c.title, category: c.category, level: c.level, price: c.price, description: c.description, status: c.status });
    setEditingId(c.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onDelete = (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذه الدورة؟")) return;
    persist(myCourses.filter((c) => c.id !== id));
    setNotice("تم حذف الدورة.");
    setTimeout(() => setNotice(""), 3000);
  };

  return (
    <DashboardShell title="إدارة الدورات" subtitle="أنشئ دوراتك وعدّل محتواها وتابع أداءها." navItems={navItems}>
      {notice && <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm font-medium">{notice}</div>}

      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-slate-600">لديك <span className="font-bold text-primary-900">{myCourses.length}</span> دورة</p>
        <button onClick={() => { resetForm(); setShowForm((v) => !v); }} className="btn-primary !py-2.5">
          {showForm ? <X className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
          {showForm ? "إغلاق النموذج" : "إضافة دورة جديدة"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={onSubmit} className="card p-6 md:p-8 mb-8">
          <h2 className="text-lg font-extrabold text-primary-900 mb-5">{editingId ? "تعديل الدورة" : "إنشاء دورة جديدة"}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="label">عنوان الدورة</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" placeholder="مثال: أساسيات التسويق الرقمي" required />
            </div>
            <div>
              <label className="label">التخصص</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                {["اللغات","البرمجة والتقنية","إدارة الأعمال","التصميم","التنمية الشخصية","المرحلة الدراسية"].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">المستوى</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="input-field">
                {["مبتدئ","متوسط","متقدم"].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="label">السعر (ر.س)</label>
              <input type="number" min={0} value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="input-field" />
            </div>
            <div>
              <label className="label">حالة الدورة</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "منشورة" | "مسودة" })} className="input-field">
                <option value="مسودة">مسودة</option>
                <option value="منشورة">منشورة</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label">وصف الدورة</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field min-h-[120px]" placeholder="اكتب وصفاً مختصراً وواضحاً للدورة..." />
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-sm font-bold text-primary-900 mb-3">إضافة محتوى الدورة (تجريبي)</p>
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Video, label: "إضافة درس فيديو" },
                { icon: FileText, label: "رفع ملف PDF" },
                { icon: Calendar, label: "جدولة حصة مباشرة" },
                { icon: ClipboardList, label: "إنشاء اختبار/واجب" },
              ].map((a) => (
                <button key={a.label} type="button" onClick={() => alert(`تم فتح نموذج "${a.label}" (عرض تجريبي). في النسخة الكاملة سيتم حفظ المحتوى وربطه بالدورة.`)} className="inline-flex items-center gap-2 rounded-lg bg-white border border-slate-200 px-3 py-2 text-xs font-semibold text-primary-800 hover:bg-slate-100">
                  <a.icon className="h-4 w-4 text-turquoise-600" />
                  {a.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button type="submit" className="btn-primary"><Save className="h-4 w-4" />{editingId ? "حفظ التعديلات" : "نشر الدورة"}</button>
            <button type="button" onClick={resetForm} className="btn-secondary">إلغاء</button>
          </div>
        </form>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="text-right font-bold px-5 py-4">الدورة</th>
                <th className="text-right font-bold px-5 py-4">التخصص</th>
                <th className="text-right font-bold px-5 py-4">السعر</th>
                <th className="text-right font-bold px-5 py-4">الطلاب</th>
                <th className="text-right font-bold px-5 py-4">الحالة</th>
                <th className="text-right font-bold px-5 py-4">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myCourses.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-primary-900">{c.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{c.lessonsCount} درس • {c.level}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{c.category}</td>
                  <td className="px-5 py-4 text-slate-700 font-medium">{c.price} ر.س</td>
                  <td className="px-5 py-4 text-slate-600">{c.studentsCount.toLocaleString("ar-SA")}</td>
                  <td className="px-5 py-4">
                    <span className={`badge ${c.status === "منشورة" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{c.status}</span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => onEdit(c)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-primary-900" aria-label="تعديل">
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button onClick={() => onDelete(c.id)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-100 text-rose-600 hover:bg-rose-50" aria-label="حذف">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {myCourses.length === 0 && (
          <div className="p-10 text-center text-slate-500">لا توجد دورات بعد. ابدأ بإنشاء دورتك الأولى.</div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function TeacherCoursesPage() {
  return (
    <AuthGuard roles={["teacher"]}>
      <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center text-slate-500">جاري التحميل...</div>}>
        <TeacherCoursesInner />
      </Suspense>
    </AuthGuard>
  );
}
