"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CourseCard } from "@/components/CourseCard";
import { courses, categories } from "@/lib/data";

const levels = ["الكل", "مبتدئ", "متوسط", "متقدم"] as const;
const sortOptions = [
  { value: "popular", label: "الأكثر شعبية" },
  { value: "rating", label: "الأعلى تقييماً" },
  { value: "price-low", label: "السعر: من الأقل للأعلى" },
  { value: "price-high", label: "السعر: من الأعلى للأقل" },
  { value: "newest", label: "الأحدث" },
];

export function CoursesCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "الكل");
  const [level, setLevel] = useState<string>(searchParams.get("level") || "الكل");
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const [showFilters, setShowFilters] = useState(false);

  // sync from URL when it changes
  useEffect(() => {
    setQuery(searchParams.get("q") || "");
    setCategory(searchParams.get("category") || "الكل");
    setLevel(searchParams.get("level") || "الكل");
    setSort(searchParams.get("sort") || "popular");
  }, [searchParams]);

  const categoryOptions = useMemo(() => ["الكل", ...categories.map((c) => c.name)], []);

  const filtered = useMemo(() => {
    let list = [...courses];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.instructorName.toLowerCase().includes(q)
      );
    }
    if (category !== "الكل") list = list.filter((c) => c.category === category);
    if (level !== "الكل") list = list.filter((c) => c.level === level);

    switch (sort) {
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default:
        list.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.studentsCount - a.studentsCount);
    }
    return list;
  }, [query, category, level, sort]);

  const applyToUrl = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "الكل") params.set("category", category);
    if (level !== "الكل") params.set("level", level);
    if (sort !== "popular") params.set("sort", sort);
    const qs = params.toString();
    router.push(`/courses${qs ? `?${qs}` : ""}`);
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("الكل");
    setLevel("الكل");
    setSort("popular");
    router.push("/courses");
  };

  const hasActiveFilters = query.trim() || category !== "الكل" || level !== "الكل" || sort !== "popular";

  return (
    <div>
      {/* Search & toolbar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 md:p-5 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyToUrl()}
              placeholder="ابحث عن دورة أو مهارة أو معلم..."
              className="input-field pr-12"
            />
          </div>
          <div className="flex gap-3">
            <button onClick={applyToUrl} className="btn-primary !py-3">
              بحث
            </button>
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-primary-800 hover:bg-slate-50 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              الفلاتر
            </button>
          </div>
        </div>

        <div className={`${showFilters ? "mt-4" : "hidden"} lg:block lg:mt-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label">التخصص</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>{c === "الكل" ? "جميع التخصصات" : c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">المستوى</label>
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="input-field">
                {levels.map((l) => (
                  <option key={l} value={l}>{l === "الكل" ? "جميع المستويات" : l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">الترتيب حسب</label>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="input-field">
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <button onClick={applyToUrl} className="text-sm font-semibold text-turquoise-700 hover:text-turquoise-800">
              تطبيق الفلاتر
            </button>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-rose-600">
                <X className="h-4 w-4" />
                مسح الفلاتر
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <p className="text-sm text-slate-600">
          عرض <span className="font-bold text-primary-900">{filtered.length}</span> دورة
          {category !== "الكل" && <span> في تخصص <span className="font-semibold text-primary-800">«{category}»</span></span>}
        </p>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
          <div className="h-16 w-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
            <Search className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-bold text-primary-900 mb-2">لا توجد نتائج مطابقة</h3>
          <p className="text-slate-600 mb-6">جرّب تغيير كلمات البحث أو تعديل الفلاتر للعثور على ما يناسبك.</p>
          <button onClick={clearFilters} className="btn-primary">
            عرض جميع الدورات
          </button>
        </div>
      )}
    </div>
  );
}
