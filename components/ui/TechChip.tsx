interface TechChipProps {
  name: string;
  category?: string;
}

export default function TechChip({ name }: TechChipProps) {
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[#EAF7FF] dark:bg-[#12263A] text-[#0F172A] dark:text-[#F5FBFF] border border-[#BCE7FF] dark:border-[#29445B] hover:bg-[#D6F0FF] dark:hover:bg-[#19334B] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:shadow-[0_2px_10px_rgba(120,198,255,0.25)] transition-all duration-200 hover:scale-105"
    >
      {name}
    </span>
  );
}
