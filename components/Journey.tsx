"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { journey } from "@/data/content";
import { GraduationCap, Briefcase, Code2, BookOpen, ExternalLink } from "lucide-react";

const typeConfig: Record<string, { icon: typeof GraduationCap; color: string; bg: string }> = {
  education: {
    icon: GraduationCap,
    color: "text-[#0284C7] dark:text-[#78C6FF]",
    bg: "bg-[#EAF7FF] dark:bg-[#12263A] border-[#BCE7FF] dark:border-[#29445B]",
  },
  internship: {
    icon: Briefcase,
    color: "text-[#0369A1] dark:text-[#9DD7FF]",
    bg: "bg-[#D6F0FF] dark:bg-[#19334B] border-[#9DD7FF] dark:border-[#29445B]",
  },
  project: {
    icon: Code2,
    color: "text-[#0284C7] dark:text-[#78C6FF]",
    bg: "bg-[#EAF7FF] dark:bg-[#12263A] border-[#BCE7FF] dark:border-[#29445B]",
  },
  learning: {
    icon: BookOpen,
    color: "text-[#0369A1] dark:text-[#9DD7FF]",
    bg: "bg-[#D6F0FF] dark:bg-[#19334B] border-[#9DD7FF] dark:border-[#29445B]",
  },
};

export default function Journey() {
  return (
    <section id="journey" className="py-16 sm:py-24 bg-[#F5FBFF] dark:bg-[#081321] relative border-t border-[#D6F0FF] dark:border-[#29445B] transition-colors duration-300">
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
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#78C6FF] via-[#9DD7FF] to-transparent dark:via-[#29445B] md:-translate-x-1/2"
          />

          <div className="space-y-6 sm:space-y-8">
            {journey.map((item, index) => {
              const config = typeConfig[item.type] ?? typeConfig.learning;
              const Icon = config.icon;
              const isLeft = index % 2 === 0;

              return (
                <Reveal key={index} delay={index * 0.08} direction={isLeft ? "left" : "right"}>
                  <div
                    className={`relative flex items-start gap-4 sm:gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Mobile icon / Desktop center dot */}
                    <div className="flex-shrink-0 relative z-10 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-5">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center shadow-xs ${config.bg}`}
                      >
                        <Icon size={18} className={config.color} />
                      </div>
                    </div>

                    {/* Content card */}
                    <div
                      className={`flex-1 md:w-5/12 ${
                        isLeft ? "md:mr-auto md:pr-10 lg:pr-12" : "md:ml-auto md:pl-10 lg:pl-12"
                      } ml-0 md:ml-0`}
                    >
                      <div className="bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-2xl p-4 sm:p-5 hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:shadow-[0_8px_25px_rgba(120,198,255,0.18)] dark:hover:shadow-[0_8px_25px_rgba(0,0,0,0.5)] transition-all duration-300 group">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-2 mb-1.5 sm:mb-2">
                          <div>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-widest ${config.color}`}
                            >
                              {item.category}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#F5FBFF] mt-0.5 leading-snug">
                              {item.title}
                            </h3>
                          </div>
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-shrink-0 text-[#0284C7] dark:text-[#78C6FF] hover:text-[#0369A1] mt-0.5"
                              aria-label="View certificate or project"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-[#64748B] dark:text-[#A8BDCF] mb-2.5 sm:mb-3 font-medium">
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

                        <p className="text-xs sm:text-sm text-[#334155] dark:text-[#A8BDCF] leading-relaxed">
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
        <Reveal delay={0.3} className="mt-14 sm:mt-20">
          <div className="bg-white dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] rounded-2xl p-6 sm:p-8 text-center shadow-[0_4px_20px_rgba(120,198,255,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-4 py-1.5 bg-[#EAF7FF] dark:bg-[#0D1B2A] rounded-full border border-[#BCE7FF] dark:border-[#29445B]">
              <span className="text-xs font-bold text-[#0284C7] dark:text-[#78C6FF] uppercase tracking-widest">
                Credentials
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-2">Certificates & Verification</h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8BDCF] mb-5 sm:mb-6 max-w-md mx-auto">
              Certificates and verified credentials will be linked here once uploaded. Only genuine,
              verified achievements are listed.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-sm mx-auto">
              <div className="bg-[#F5FBFF] dark:bg-[#0D1B2A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl p-3.5 sm:p-4 text-left">
                <p className="text-xs font-bold text-[#0F172A] dark:text-[#F5FBFF]">Thiranex Internship</p>
                <p className="text-xs text-[#64748B] dark:text-[#A8BDCF] mt-0.5">Web Development · 2025</p>
                <p className="text-xs text-[#0284C7] dark:text-[#78C6FF] mt-1 font-semibold">Certificate — Coming soon</p>
              </div>
              <div className="bg-[#F5FBFF] dark:bg-[#0D1B2A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl p-3.5 sm:p-4 text-left">
                <p className="text-xs font-bold text-[#0F172A] dark:text-[#F5FBFF]">More Certifications</p>
                <p className="text-xs text-[#64748B] dark:text-[#A8BDCF] mt-0.5">Will be added as earned</p>
                <p className="text-xs text-[#0284C7] dark:text-[#78C6FF] mt-1 font-semibold">In progress</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
