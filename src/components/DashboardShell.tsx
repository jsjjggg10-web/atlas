"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon, LogOut, BookOpen } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

export interface DashNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function DashboardShell({
  title,
  subtitle,
  navItems,
  children,
}: {
  title: string;
  subtitle?: string;
  navItems: DashNavItem[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className="bg-[#f7fafc] min-h-[calc(100vh-5rem)]">
      <div className="container-page py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <div className="card p-5 sticky top-24">
              <div className="flex items-center gap-3 pb-5 border-b border-slate-100 mb-4">
                <div className="h-12 w-12 rounded-full bg-primary-800 text-white flex items-center justify-center font-bold text-lg">
                  {user?.name?.charAt(0) || "م"}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-primary-900 truncate">{user?.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition",
                        active
                          ? "bg-turquoise-50 text-turquoise-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-primary-900"
                      )}
                    >
                      <Icon className={cn("h-5 w-5", active ? "text-turquoise-600" : "text-slate-400")} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-1">
                <Link
                  href="/courses"
                  className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-primary-900 transition"
                >
                  <BookOpen className="h-5 w-5 text-slate-400" />
                  تصفح الدورات
                </Link>
                <button
                  onClick={() => logout()}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition"
                >
                  <LogOut className="h-5 w-5" />
                  تسجيل الخروج
                </button>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0">
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-extrabold text-primary-900 mb-1">{title}</h1>
              {subtitle && <p className="text-slate-600">{subtitle}</p>}
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
