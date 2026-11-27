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
    <div className={`flex flex-col gap-3 ${alignClass} mb-14`}>
      {eyebrow && (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-[0.18em] uppercase bg-[#EAF7FF] text-[#0284C7] border border-[#BCE7FF]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-[#475569] text-base md:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
      <div className={`flex gap-2 mt-1 ${align === "center" ? "justify-center" : ""}`}>
        <div className="h-[2.5px] w-12 bg-[#78C6FF] rounded-full shadow-[0_0_8px_rgba(120,198,255,0.6)]" />
        <div className="h-[2.5px] w-4 bg-[#BCE7FF] rounded-full" />
      </div>
    </div>
  );
}
