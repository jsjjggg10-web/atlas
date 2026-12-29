import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-[#f7fafc] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-lg">
        <div className="h-24 w-24 rounded-3xl bg-primary-900 text-turquoise-300 flex items-center justify-center mx-auto mb-6">
          <Compass className="h-12 w-12" />
        </div>
        <p className="text-6xl font-extrabold text-primary-900 mb-2">٤٠٤</p>
        <h1 className="text-2xl md:text-3xl font-extrabold text-primary-900 mb-3">الصفحة غير موجودة</h1>
        <p className="text-slate-600 leading-8 mb-7">
          قد يكون الرابط الذي تحاول الوصول إليه قديماً أو غير صحيح. يمكنك العودة إلى الصفحة الرئيسية أو استكشاف دوراتنا.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            العودة للرئيسية
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <Link href="/courses" className="btn-secondary">تصفح الدورات</Link>
        </div>
      </div>
    </div>
  );
}
