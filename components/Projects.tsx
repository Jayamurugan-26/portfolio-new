"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white relative border-t border-[#D6F0FF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Things I've Built"
            description="A collection of projects I've worked on — each one representing a learning milestone."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 xl:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <Reveal delay={0.3} className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-3">
            <p className="text-sm text-[#475569]">
              More projects will be added as they are completed.
            </p>
            <a
              href="https://github.com/jayamuruganbalaji"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EAF7FF] border border-[#BCE7FF] text-sm font-semibold text-[#0F172A] rounded-xl hover:border-[#78C6FF] hover:bg-[#D6F0FF] hover:shadow-xs transition-all duration-200"
            >
              View GitHub Profile →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
