"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Clock, BookOpen, Users, Heart } from "lucide-react";
import { Course } from "@/types";
import { formatNumber, formatPrice } from "@/lib/utils";
import { useApp } from "@/lib/app-context";

export function CourseCard({ course }: { course: Course }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const bookmarked = isBookmarked(course.id);

  return (
    <div className="card group overflow-hidden flex flex-col h-full hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="badge bg-white/95 text-primary-800 shadow-sm">{course.category}</span>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(course.id);
          }}
          aria-label={bookmarked ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
          className="absolute top-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-500 hover:text-rose-500 shadow-sm transition"
        >
          <Heart className={`h-4 w-4 ${bookmarked ? "fill-rose-500 text-rose-500" : ""}`} />
        </button>
        {course.popular && (
          <span className="absolute bottom-3 right-3 badge bg-amber-400 text-amber-950 shadow-sm">الأكثر طلباً</span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-turquoise-700 bg-turquoise-50 px-2.5 py-1 rounded-md">{course.level}</span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-bold text-primary-900">{course.rating}</span>
            <span className="text-xs text-slate-500">({formatNumber(course.reviewsCount)})</span>
          </div>
        </div>

        <Link href={`/courses/${course.id}`} className="block mb-2">
          <h3 className="text-base font-bold text-primary-900 leading-7 line-clamp-2 group-hover:text-turquoise-700 transition-colors">
            {course.title}
          </h3>
        </Link>

        <p className="text-sm text-slate-600 leading-7 line-clamp-2 mb-4">{course.description}</p>

        <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-700 font-bold text-[10px]">
            {course.instructorName.charAt(0)}
          </span>
          <span className="font-medium text-slate-700">{course.instructorName}</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 pt-4 border-t border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5 text-turquoise-600" />
            {course.lessonsCount} درس
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-turquoise-600" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-turquoise-600" />
            {formatNumber(course.studentsCount)}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <div className="flex items-end gap-2">
            <span className="text-xl font-extrabold text-primary-900">{formatPrice(course.price)}</span>
            {course.oldPrice && (
              <span className="text-sm text-slate-400 line-through mb-0.5">{formatPrice(course.oldPrice)}</span>
            )}
          </div>
          <Link
            href={`/courses/${course.id}`}
            className="inline-flex items-center justify-center rounded-lg bg-primary-800 px-4 py-2 text-xs font-bold text-white hover:bg-primary-700 transition"
          >
            عرض الدورة
          </Link>
        </div>
      </div>
    </div>
  );
}
