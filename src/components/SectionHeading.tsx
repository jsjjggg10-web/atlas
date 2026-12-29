interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "right";
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, description, align = "center", light = false }: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-right";
  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {eyebrow && (
        <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold mb-4 ${light ? "bg-white/15 text-turquoise-200" : "bg-turquoise-50 text-turquoise-700"}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-turquoise-300" : "bg-turquoise-500"}`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-extrabold leading-tight mb-4 ${light ? "text-white" : "text-primary-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-8 ${light ? "text-slate-200" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
