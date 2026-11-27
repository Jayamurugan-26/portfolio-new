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
    color: "text-[#0284C7] dark:text-[#78C6FF]",
    bg: "bg-[#EAF7FF] dark:bg-[#12263A] border-[#BCE7FF] dark:border-[#29445B]",
  },
  "In Development": {
    label: "In Development",
    icon: Clock,
    color: "text-[#0369A1] dark:text-[#9DD7FF]",
    bg: "bg-[#D6F0FF] dark:bg-[#19334B] border-[#9DD7FF] dark:border-[#29445B]",
  },
  Prototype: {
    label: "Prototype",
    icon: Wrench,
    color: "text-[#475569] dark:text-[#A8BDCF]",
    bg: "bg-[#F5FBFF] dark:bg-[#0D1B2A] border-[#D6F0FF] dark:border-[#29445B]",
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
      className="group bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-2xl overflow-hidden hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:shadow-[0_10px_30px_rgba(120,198,255,0.2)] dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col"
    >
      {/* Card header mini visual */}
      <div className="h-28 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-white to-[#D6F0FF] dark:from-[#0D1B2A] dark:via-[#12263A] dark:to-[#081321] border-b border-[#D6F0FF] dark:border-[#29445B]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            background: `radial-gradient(circle at 70% 50%, #9DD7FF 0%, transparent 70%)`,
          }}
        />
        <div
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center bg-white/90 dark:bg-[#0D1B2A]/90 border border-[#BCE7FF] dark:border-[#29445B] shadow-xs group-hover:scale-110 transition-transform duration-300"
        >
          <Icon size={26} className="text-[#0284C7] dark:text-[#78C6FF]" />
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 sm:p-5 flex flex-col gap-3.5 sm:gap-4 flex-1">
        {/* Meta */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] sm:text-xs font-bold text-[#0284C7] dark:text-[#78C6FF] uppercase tracking-wider">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-full border ${status.bg} ${status.color}`}
          >
            <StatusIcon size={11} />
            {status.label}
          </span>
        </div>

        {/* Title & description */}
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-1">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8BDCF] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Features */}
        <ul className="space-y-1.5 flex-1">
          {project.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#334155] dark:text-[#A8BDCF]">
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-[#78C6FF]"
              />
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EAF7FF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#A8BDCF] border border-[#BCE7FF] dark:border-[#29445B]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col xs:flex-row gap-2 pt-2 border-t border-[#D6F0FF] dark:border-[#29445B]">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#0F172A] dark:bg-[#19334B] text-white rounded-lg hover:bg-[#1E293B] dark:hover:bg-[#204363] transition-colors duration-200"
            >
              <FiGithub size={13} />
              GitHub Code
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F5FBFF] dark:bg-[#0D1B2A] text-[#64748B] dark:text-[#64748B] rounded-lg cursor-not-allowed border border-[#D6F0FF] dark:border-[#29445B]">
              <FiGithub size={13} />
              Repo Private
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold border border-[#78C6FF] bg-[#EAF7FF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#78C6FF] rounded-lg hover:bg-[#78C6FF] hover:text-[#0F172A] transition-colors duration-200"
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
