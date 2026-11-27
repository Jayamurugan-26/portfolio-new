"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 bg-white dark:bg-[#0D1B2A] relative border-t border-[#D6F0FF] dark:border-[#29445B] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Things I've Built"
            description="A collection of projects I've worked on — each one representing a learning milestone."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal delay={0.3} className="mt-10 sm:mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-3">
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8BDCF]">
              More projects will be added as they are completed.
            </p>
            <a
              href="https://github.com/Jayamurugan-26"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EAF7FF] dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF] rounded-xl hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#D6F0FF] dark:hover:bg-[#19334B] hover:shadow-xs transition-all duration-200"
            >
              View GitHub Profile →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
