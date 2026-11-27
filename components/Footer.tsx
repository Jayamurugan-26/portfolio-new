"use client";

import { useEffect, useState } from "react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { Download } from "lucide-react";
import { profile } from "@/data/content";

export default function Footer() {
  const [year, setYear] = useState(2025);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0B192C] dark:bg-[#040A12] text-white py-12 border-t border-[#1E293B] dark:border-[#19334B] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-center md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#78C6FF] flex items-center justify-center shadow-[0_0_12px_rgba(120,198,255,0.4)]">
                <span className="text-sm font-bold text-[#0B192C]">{profile.initials}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-white">{profile.name}</p>
                <p className="text-xs text-[#94A3B8]">{profile.role}</p>
              </div>
            </div>
            <p className="text-xs text-[#94A3B8] max-w-xs leading-relaxed">
              IT student at KIOT passionate about full-stack web development and building practical applications.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#1E293B] text-[#94A3B8] hover:border-[#78C6FF] hover:text-[#78C6FF] hover:bg-[#12263A] transition-all duration-200"
              >
                <FiGithub size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#1E293B] text-[#94A3B8] hover:border-[#78C6FF] hover:text-[#78C6FF] hover:bg-[#12263A] transition-all duration-200"
              >
                <FiLinkedin size={16} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-[#1E293B] text-[#94A3B8] hover:border-[#78C6FF] hover:text-[#78C6FF] hover:bg-[#12263A] transition-all duration-200"
              >
                <FiMail size={16} />
              </a>
            </div>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 px-4 py-2 border border-[#78C6FF] text-[#78C6FF] text-xs font-semibold rounded-xl hover:bg-[#78C6FF] hover:text-[#0B192C] transition-all duration-200 shadow-xs"
            >
              <Download size={13} />
              Download Resume
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#1E293B] dark:border-[#19334B] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#A8BDCF] text-center">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 justify-center">
            Built with{" "}
            <span className="text-[#78C6FF]">♥</span>{" "}
            using Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
