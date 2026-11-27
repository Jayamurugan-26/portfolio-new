interface TechChipProps {
  name: string;
  category?: string;
}

export default function TechChip({ name }: TechChipProps) {
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[#EAF7FF] text-[#0F172A] border border-[#BCE7FF] hover:bg-[#D6F0FF] hover:border-[#78C6FF] hover:shadow-[0_2px_10px_rgba(120,198,255,0.25)] transition-all duration-200 hover:scale-105"
    >
      {name}
    </span>
  );
}
