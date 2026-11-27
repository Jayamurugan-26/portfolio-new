"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TechChip from "@/components/ui/TechChip";
import { profile, technologies, skillCategories } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative border-t border-[#D6F0FF]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Who I Am"
            description="A curious IT student turning ideas into real web applications."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <Reveal direction="left" delay={0.1}>
            <div className="flex flex-col items-center gap-6">
              {/* Profile photo placeholder */}
              <div className="relative">
                <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] border border-[#BCE7FF] overflow-hidden flex items-center justify-center shadow-[0_8px_30px_rgba(120,198,255,0.2)]">
                  {/* Placeholder until a photo is provided */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-20 h-20 rounded-full bg-[#0F172A] border-2 border-[#78C6FF] flex items-center justify-center shadow-md">
                      <span className="text-2xl font-bold text-[#78C6FF]">JM</span>
                    </div>
                    <span className="text-xs text-[#64748B]">Photo coming soon</span>
                  </div>
                </div>

                {/* Identity badge */}
                <div className="absolute -bottom-4 -right-4 bg-white border border-[#BCE7FF] rounded-xl px-4 py-2 shadow-[0_4px_14px_rgba(120,198,255,0.2)]">
                  <span className="text-xs font-semibold text-[#0284C7]">I am Jai ✦</span>
                </div>
              </div>

              {/* Quick info card */}
              <div className="w-full max-w-xs bg-[#F5FBFF] border border-[#D6F0FF] rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#64748B]">College</span>
                  <span className="text-xs font-medium text-[#0F172A] text-right max-w-[160px]">
                    {profile.college}
                  </span>
                </div>
                <div className="h-px bg-[#D6F0FF]" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#64748B]">Degree</span>
                  <span className="text-xs font-medium text-[#0F172A]">{profile.degree}</span>
                </div>
                <div className="h-px bg-[#D6F0FF]" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#64748B]">Batch</span>
                  <span className="text-xs font-medium text-[#0F172A]">{profile.batch}</span>
                </div>
                <div className="h-px bg-[#D6F0FF]" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#64748B]">Location</span>
                  <span className="text-xs font-medium text-[#0F172A]">{profile.location}</span>
                </div>
                <div className="h-px bg-[#D6F0FF]" />
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#64748B]">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0284C7] bg-[#EAF7FF] px-2.5 py-0.5 rounded-full border border-[#BCE7FF]">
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
                  <p key={i} className="text-[#334155] leading-relaxed text-base">
                    {para}
                  </p>
                ))}
              </div>

              {/* Technology chips */}
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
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
                <h3 className="text-sm font-semibold text-[#0F172A] mb-4">
                  Skill Areas
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {skillCategories.map((cat) => (
                    <div
                      key={cat.label}
                      className="bg-[#F5FBFF] border border-[#D6F0FF] rounded-xl p-4 hover:border-[#78C6FF] hover:bg-[#EAF7FF] transition-all duration-200"
                    >
                      <p className="text-xs font-semibold text-[#0284C7] mb-2">{cat.label}</p>
                      <ul className="space-y-1">
                        {cat.items.map((item) => (
                          <li key={item} className="text-xs text-[#475569] flex items-center gap-1.5">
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
              <div className="border-l-3 border-[#78C6FF] bg-[#EAF7FF]/50 rounded-r-xl p-4">
                <p className="text-sm text-[#334155] italic leading-relaxed">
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
