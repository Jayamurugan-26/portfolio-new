"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { journey } from "@/data/content";
import { GraduationCap, Briefcase, Code2, BookOpen, ExternalLink } from "lucide-react";

const typeConfig: Record<string, { icon: typeof GraduationCap; color: string; bg: string }> = {
  education: { icon: GraduationCap, color: "text-[#0284C7]", bg: "bg-[#EAF7FF] border-[#BCE7FF]" },
  internship: { icon: Briefcase, color: "text-[#0369A1]", bg: "bg-[#D6F0FF] border-[#9DD7FF]" },
  project: { icon: Code2, color: "text-[#0284C7]", bg: "bg-[#EAF7FF] border-[#BCE7FF]" },
  learning: { icon: BookOpen, color: "text-[#0369A1]", bg: "bg-[#D6F0FF] border-[#9DD7FF]" },
};

export default function Journey() {
  return (
    <section id="journey" className="py-24 bg-[#F5FBFF] relative border-t border-[#D6F0FF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="My Journey"
            title="Where I've Been"
            description="A timeline of my education, experience, and projects so far."
          />
        </Reveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line with blue gradient */}
          <div
            aria-hidden="true"
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#78C6FF] via-[#9DD7FF] to-transparent md:-translate-x-1/2"
          />

          <div className="space-y-8">
            {journey.map((item, index) => {
              const config = typeConfig[item.type] ?? typeConfig.learning;
              const Icon = config.icon;
              const isLeft = index % 2 === 0;

              return (
                <Reveal key={index} delay={index * 0.08} direction={isLeft ? "left" : "right"}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Mobile icon / Desktop center dot */}
                    <div className="flex-shrink-0 relative z-10 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-5">
                      <div
                        className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center shadow-xs ${config.bg}`}
                      >
                        <Icon size={18} className={config.color} />
                      </div>
                    </div>

                    {/* Content card */}
                    <div
                      className={`flex-1 md:w-5/12 ${
                        isLeft ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                      } ml-0 md:ml-0`}
                    >
                      <div className="bg-white border border-[#D6F0FF] rounded-2xl p-5 hover:border-[#78C6FF] hover:shadow-[0_8px_25px_rgba(120,198,255,0.18)] transition-all duration-300 group">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-widest ${config.color}`}
                            >
                              {item.category}
                            </span>
                            <h3 className="text-base font-semibold text-[#0F172A] mt-0.5 leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-shrink-0 text-[#0284C7] hover:text-[#0369A1] mt-0.5"
                              aria-label="View certificate or project"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#64748B] mb-3 font-medium">
                          <span>{item.organization}</span>
                          <span>·</span>
                          <span>{item.period}</span>
                          {item.location && (
                            <>
                              <span>·</span>
                              <span>{item.location}</span>
                            </>
                          )}
                        </div>

                        <p className="text-sm text-[#334155] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Credentials section */}
        <Reveal delay={0.3} className="mt-20">
          <div className="bg-white border border-[#BCE7FF] rounded-2xl p-8 text-center shadow-[0_4px_20px_rgba(120,198,255,0.12)]">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 bg-[#EAF7FF] rounded-full border border-[#BCE7FF]">
              <span className="text-xs font-semibold text-[#0284C7] uppercase tracking-widest">
                Credentials
              </span>
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] mb-2">Certificates & Verification</h3>
            <p className="text-sm text-[#475569] mb-6 max-w-md mx-auto">
              Certificates and verified credentials will be linked here once uploaded. Only genuine,
              verified achievements are listed.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-w-sm mx-auto">
              <div className="bg-[#F5FBFF] border border-[#D6F0FF] rounded-xl p-4 text-left">
                <p className="text-xs font-semibold text-[#0F172A]">Thiranex Internship</p>
                <p className="text-xs text-[#64748B] mt-0.5">Web Development · 2025</p>
                <p className="text-xs text-[#0284C7] mt-1 font-medium">Certificate — Coming soon</p>
              </div>
              <div className="bg-[#F5FBFF] border border-[#D6F0FF] rounded-xl p-4 text-left">
                <p className="text-xs font-semibold text-[#0F172A]">More Certifications</p>
                <p className="text-xs text-[#64748B] mt-0.5">Will be added as earned</p>
                <p className="text-xs text-[#0284C7] mt-1 font-medium">In progress</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
