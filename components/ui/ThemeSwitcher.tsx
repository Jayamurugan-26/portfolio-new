"use client";

import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, Monitor } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const options = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ];

  const currentOption = options.find((o) => o.value === theme) || options[2];
  const CurrentIcon = currentOption.icon;

  return (
    <div className="relative" ref={containerRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={`Current theme: ${currentOption.label}. Click to change theme`}
        aria-expanded={open}
        className="w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#0F172A] dark:text-[#78C6FF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] transition-all duration-200 shadow-xs focus-visible:ring-2 focus-visible:ring-[#78C6FF]"
      >
        <CurrentIcon size={16} className="transition-transform duration-200" />
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div
          role="menu"
          aria-orientation="vertical"
          className="absolute right-0 mt-2 w-36 py-1.5 rounded-2xl bg-white/95 dark:bg-[#12263A]/95 backdrop-blur-md border border-[#D6F0FF] dark:border-[#29445B] shadow-[0_10px_30px_rgba(8,19,33,0.15)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] z-50 animate-in fade-in zoom-in-95 duration-150"
        >
          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = theme === opt.value;
            return (
              <button
                key={opt.value}
                role="menuitem"
                onClick={() => {
                  setTheme(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[#EAF7FF] dark:bg-[#19334B] text-[#0284C7] dark:text-[#78C6FF]"
                    : "text-[#475569] dark:text-[#A8BDCF] hover:bg-[#F5FBFF] dark:hover:bg-[#19334B]/60 hover:text-[#0F172A] dark:hover:text-[#F5FBFF]"
                }`}
              >
                <Icon size={14} className={isSelected ? "text-[#78C6FF]" : ""} />
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#78C6FF]" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
