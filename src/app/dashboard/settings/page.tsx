"use client";

import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { DashboardShell } from "@/components/DashboardShell";
import { useAuth } from "@/lib/auth-context";
import { BookMarked, GraduationCap, Settings, LayoutDashboard, Save, User, Bell, Shield } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "دوراتي", icon: BookMarked },
  { href: "/dashboard/certificates", label: "شهاداتي", icon: GraduationCap },
  { href: "/dashboard/settings", label: "الإعدادات", icon: Settings },
];

export default function StudentSettingsPage() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState({ email: true, courses: true, offers: false });

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setTitle(user.title || "");
      setBio(user.bio || "");
    }
  }, [user]);

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: name.trim() || user?.name, title: title.trim(), bio: bio.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AuthGuard roles={["student"]}>
      <DashboardShell title="الإعدادات" subtitle="إدارة معلومات حسابك وتفضيلاتك." navItems={navItems}>
        <div className="space-y-6 max-w-3xl">
          <form onSubmit={onSave} className="card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-bold text-primary-900">المعلومات الشخصية</h2>
                <p className="text-xs text-slate-500">حدّث اسمك وبياناتك الظاهرة في المنصة.</p>
              </div>
            </div>

            {saved && (
              <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-3 text-sm font-medium">
                تم حفظ التغييرات بنجاح.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="label" htmlFor="name">الاسم الكامل</label>
                <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="label" htmlFor="email">البريد الإلكتروني</label>
                <input id="email" value={user?.email || ""} disabled className="input-field bg-slate-50 text-slate-500" dir="ltr" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="title">المسمى التعريفي</label>
                <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" placeholder="مثال: طالب مهتم بتطوير الويب" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="bio">نبذة مختصرة</label>
                <textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} className="input-field min-h-[120px] resize-y" placeholder="اكتب نبذة قصيرة عنك..." />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button type="submit" className="btn-primary">
                <Save className="h-4 w-4" />
                حفظ التغييرات
              </button>
            </div>
          </form>

          <div className="card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-bold text-primary-900">الإشعارات</h2>
                <p className="text-xs text-slate-500">اختر الإشعارات التي تود استلامها.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { key: "email" as const, label: "إشعارات البريد الإلكتروني", desc: "استلام تحديثات مهمة على بريدك." },
                { key: "courses" as const, label: "تحديثات الدورات", desc: "تنبيه عند إضافة دروس أو محتوى جديد." },
                { key: "offers" as const, label: "العروض والتوصيات", desc: "عروض خاصة ودورات مقترحة لك." },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-primary-900">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications[item.key]}
                    onChange={(e) => setNotifications((p) => ({ ...p, [item.key]: e.target.checked }))}
                    className="h-5 w-5 rounded border-slate-300 text-turquoise-600 focus:ring-turquoise-500"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-bold text-primary-900">الأمان</h2>
                <p className="text-xs text-slate-500">خيارات أمان الحساب.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50">
              <div>
                <p className="text-sm font-semibold text-primary-900">كلمة المرور</p>
                <p className="text-xs text-slate-500 mt-0.5">آخر تغيير: غير متوفر في النسخة التجريبية</p>
              </div>
              <button type="button" onClick={() => alert("في النسخة الكاملة سيتم ربط تغيير كلمة المرور بنظام المصادقة (Supabase).")} className="btn-secondary !py-2 !px-4 text-xs">
                تغيير كلمة المرور
              </button>
            </div>
          </div>
        </div>
      </DashboardShell>
    </AuthGuard>
  );
}
