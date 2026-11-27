"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Home,
  BarChart2,
  Cpu,
  ExternalLink,
  CheckCircle,
  Clock,
  Wrench,
} from "lucide-react";
import { FiGithub } from "react-icons/fi";
import type { Project } from "@/data/content";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const iconMap: Record<string, React.ComponentType<any>> = {
  FileText,
  Home,
  BarChart2,
  Cpu,
};

const statusConfig = {
  Completed: {
    label: "Completed",
    icon: CheckCircle,
    color: "text-[#0284C7]",
    bg: "bg-[#EAF7FF] border-[#BCE7FF]",
  },
  "In Development": {
    label: "In Development",
    icon: Clock,
    color: "text-[#0369A1]",
    bg: "bg-[#D6F0FF] border-[#9DD7FF]",
  },
  Prototype: {
    label: "Prototype",
    icon: Wrench,
    color: "text-[#475569]",
    bg: "bg-[#F5FBFF] border-[#D6F0FF]",
  },
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = iconMap[project.icon] ?? FileText;
  const status = statusConfig[project.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group bg-white border border-[#D6F0FF] rounded-2xl overflow-hidden hover:border-[#78C6FF] hover:shadow-[0_10px_30px_rgba(120,198,255,0.2)] transition-all duration-300 flex flex-col"
    >
      {/* Card header mini visual */}
      <div className="h-28 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] border-b border-[#D6F0FF]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40"
          style={{
            background: `radial-gradient(circle at 70% 50%, #9DD7FF 0%, transparent 70%)`,
          }}
        />
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/90 border border-[#BCE7FF] shadow-sm group-hover:scale-110 transition-transform duration-300"
        >
          <Icon size={28} className="text-[#0284C7]" />
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Meta */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0284C7] uppercase tracking-wider">{project.category}</span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${status.bg} ${status.color}`}
          >
            <StatusIcon size={11} />
            {status.label}
          </span>
        </div>

        {/* Title & description */}
        <div>
          <h3 className="text-lg font-bold text-[#0F172A] mb-1.5">{project.title}</h3>
          <p className="text-sm text-[#475569] leading-relaxed">{project.description}</p>
        </div>

        {/* Features */}
        <ul className="space-y-1.5 flex-1">
          {project.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#334155]">
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-[#78C6FF]"
              />
              {feature}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#EAF7FF] text-[#0F172A] border border-[#BCE7FF]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-2 border-t border-[#D6F0FF]">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#0F172A] text-white rounded-lg hover:bg-[#1E293B] transition-colors duration-200"
            >
              <FiGithub size={13} />
              GitHub Code
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F5FBFF] text-[#64748B] rounded-lg cursor-not-allowed border border-[#D6F0FF]">
              <FiGithub size={13} />
              Repo Private
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-[#78C6FF] bg-[#EAF7FF] text-[#0F172A] rounded-lg hover:bg-[#78C6FF] transition-colors duration-200"
            >
              <ExternalLink size={13} />
              Live Preview
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
