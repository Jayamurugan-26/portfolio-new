interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2.5 sm:gap-3 ${alignClass} mb-10 sm:mb-14`}>
      {eyebrow && (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase bg-[#EAF7FF] dark:bg-[#12263A] text-[#0284C7] dark:text-[#78C6FF] border border-[#BCE7FF] dark:border-[#29445B]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] dark:text-[#F5FBFF] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-[#475569] dark:text-[#A8BDCF] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
      <div className={`flex gap-2 mt-1 ${align === "center" ? "justify-center" : ""}`}>
        <div className="h-[2.5px] w-12 bg-[#78C6FF] rounded-full shadow-[0_0_8px_rgba(120,198,255,0.6)]" />
        <div className="h-[2.5px] w-4 bg-[#BCE7FF] dark:bg-[#29445B] rounded-full" />
      </div>
    </div>
  );
}
