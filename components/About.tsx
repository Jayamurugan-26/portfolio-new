"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TechChip from "@/components/ui/TechChip";
import { profile, technologies, skillCategories } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white dark:bg-[#0D1B2A] relative border-t border-[#D6F0FF]/60 dark:border-[#29445B] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Who I Am"
            description="A curious IT student turning ideas into real web applications."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left column */}
          <Reveal direction="left" delay={0.1}>
            <div className="flex flex-col items-center gap-5 sm:gap-6">
              {/* Profile photo placeholder */}
              <div className="relative">
                <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-2xl bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] dark:from-[#12263A] dark:via-[#19334B] dark:to-[#0D1B2A] border border-[#BCE7FF] dark:border-[#29445B] overflow-hidden flex items-center justify-center shadow-[0_8px_30px_rgba(120,198,255,0.2)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
                  {/* Placeholder until a photo is provided */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#0F172A] dark:bg-[#081321] border-2 border-[#78C6FF] flex items-center justify-center shadow-md">
                      <span className="text-xl sm:text-2xl font-bold text-[#78C6FF]">JM</span>
                    </div>
                    <span className="text-xs text-[#64748B] dark:text-[#A8BDCF]">Photo coming soon</span>
                  </div>
                </div>

                {/* Identity badge */}
                <div className="absolute -bottom-3.5 -right-3.5 sm:-bottom-4 sm:-right-4 bg-white dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] rounded-xl px-3.5 py-1.5 sm:px-4 sm:py-2 shadow-[0_4px_14px_rgba(120,198,255,0.2)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.4)]">
                  <span className="text-xs font-semibold text-[#0284C7] dark:text-[#78C6FF]">I am Jai ✦</span>
                </div>
              </div>

              {/* Quick info card */}
              <div className="w-full max-w-xs bg-[#F5FBFF] dark:bg-[#12263A]/80 border border-[#D6F0FF] dark:border-[#29445B] rounded-2xl p-4 sm:p-5 space-y-2.5 sm:space-y-3 shadow-xs">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#64748B] dark:text-[#A8BDCF]">College</span>
                  <span className="font-semibold text-[#0F172A] dark:text-[#F5FBFF] text-right max-w-[170px] truncate">
                    {profile.college}
                  </span>
                </div>
                <div className="h-px bg-[#D6F0FF] dark:bg-[#29445B]" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#64748B] dark:text-[#A8BDCF]">Degree</span>
                  <span className="font-semibold text-[#0F172A] dark:text-[#F5FBFF]">{profile.degree}</span>
                </div>
                <div className="h-px bg-[#D6F0FF] dark:bg-[#29445B]" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#64748B] dark:text-[#A8BDCF]">Batch</span>
                  <span className="font-semibold text-[#0F172A] dark:text-[#F5FBFF]">{profile.batch}</span>
                </div>
                <div className="h-px bg-[#D6F0FF] dark:bg-[#29445B]" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#64748B] dark:text-[#A8BDCF]">Location</span>
                  <span className="font-semibold text-[#0F172A] dark:text-[#F5FBFF]">{profile.location}</span>
                </div>
                <div className="h-px bg-[#D6F0FF] dark:bg-[#29445B]" />
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#64748B] dark:text-[#A8BDCF]">Status</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] dark:text-[#78C6FF] bg-[#EAF7FF] dark:bg-[#19334B] px-2.5 py-0.5 rounded-full border border-[#BCE7FF] dark:border-[#29445B]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#78C6FF] animate-pulse" />
                    Available
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right column */}
          <Reveal direction="right" delay={0.2}>
            <div className="flex flex-col gap-6">
              {/* Biography */}
              <div className="space-y-4">
                {profile.bio.map((para, i) => (
                  <p key={i} className="text-[#334155] dark:text-[#A8BDCF] leading-relaxed text-sm sm:text-base">
                    {para}
                  </p>
                ))}
              </div>

              {/* Technology chips */}
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-3">
                  Technologies I Work With
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <TechChip key={tech.name} name={tech.name} category={tech.category} />
                  ))}
                </div>
              </div>

              {/* Skill categories */}
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-3">
                  Skill Areas
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.label}
                      className="bg-[#F5FBFF] dark:bg-[#12263A]/70 border border-[#D6F0FF] dark:border-[#29445B] rounded-xl p-3.5 sm:p-4 hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
                    >
                      <p className="text-xs font-bold text-[#0284C7] dark:text-[#78C6FF] mb-2">{cat.label}</p>
                      <ul className="space-y-1">
                        {cat.items.map((item) => (
                          <li key={item} className="text-xs text-[#475569] dark:text-[#A8BDCF] flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#78C6FF] flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Positioning statement */}
              <div className="border-l-3 border-[#78C6FF] bg-[#EAF7FF]/50 dark:bg-[#12263A]/50 rounded-r-xl p-3.5 sm:p-4">
                <p className="text-xs sm:text-sm text-[#334155] dark:text-[#A8BDCF] italic leading-relaxed">
                  &ldquo;I am at the beginning of my journey — focused on building strong fundamentals,
                  shipping meaningful projects, and growing into a capable full-stack developer.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
