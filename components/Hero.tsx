"use client";

import { motion } from "framer-motion";
import { Download, ChevronDown, Sparkles } from "lucide-react";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Counter from "@/components/ui/Counter";
import IntroVideo from "@/components/ui/IntroVideo";
import { profile } from "@/data/content";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-20 sm:pt-24 pb-12 bg-[#F5FBFF] dark:bg-[#081321] overflow-hidden transition-colors duration-300"
    >
      {/* Background decorative soft blue glow elements */}
      <div
        aria-hidden="true"
        className="absolute top-12 right-0 w-72 sm:w-[28rem] h-72 sm:h-[28rem] rounded-full bg-[#BCE7FF]/40 dark:bg-[#19334B]/30 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-0 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-[#D6F0FF]/60 dark:bg-[#12263A]/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#9DD7FF]/30 dark:via-[#29445B]/50 to-transparent pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-5 sm:gap-6 text-center sm:text-left"
          >
            {/* Availability badge */}
            <motion.div variants={itemVariants} className="flex justify-center sm:justify-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#EAF7FF] dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] text-xs font-semibold text-[#0284C7] dark:text-[#78C6FF] tracking-wide shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#78C6FF] animate-pulse shadow-[0_0_8px_#78C6FF]" />
                <span className="truncate">{profile.availability}</span>
                <Sparkles size={12} className="text-[#0284C7] dark:text-[#78C6FF] flex-shrink-0" />
              </span>
            </motion.div>

            {/* Role label */}
            <motion.p
              variants={itemVariants}
              className="text-xs sm:text-sm font-medium text-[#475569] dark:text-[#A8BDCF] tracking-wide"
            >
              {profile.roleLabel}
            </motion.p>

            {/* Main heading */}
            <motion.div variants={itemVariants}>
              <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] dark:text-[#F5FBFF] leading-[1.15] tracking-tight">
                I&apos;m{" "}
                <span className="blue-sweep-text inline-block">
                  Jayamurugan Balaji.
                </span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-[#334155] dark:text-[#A8BDCF] leading-relaxed max-w-lg mx-auto sm:mx-0 pt-1"
            >
              {profile.tagline}
            </motion.p>

            {/* Compact Horizontal Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-row flex-wrap sm:flex-nowrap gap-2.5 sm:gap-3 justify-center sm:justify-start pt-1"
            >
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-5 sm:py-2.5 h-10 sm:h-11 bg-[#78C6FF] text-[#0F172A] text-xs sm:text-sm font-bold rounded-xl hover:bg-[#5bb3f5] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_14px_rgba(120,198,255,0.35)] hover:shadow-[0_6px_20px_rgba(120,198,255,0.45)] whitespace-nowrap"
              >
                Explore Projects
              </button>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-5 sm:py-2.5 h-10 sm:h-11 bg-white dark:bg-[#12263A] text-[#0F172A] dark:text-[#F5FBFF] text-xs sm:text-sm font-semibold rounded-xl border border-[#BCE7FF] dark:border-[#29445B] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-xs whitespace-nowrap"
              >
                <Download size={14} className="text-[#0284C7] dark:text-[#78C6FF]" />
                Download Resume
              </a>
            </motion.div>

            {/* Interactive Stats Cards */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 pt-2"
            >
              {profile.stats.map((stat, i) => (
                <div
                  key={i}
                  className="group text-center sm:text-left bg-white/75 dark:bg-[#12263A]/70 border border-[#D6F0FF] dark:border-[#29445B] p-2.5 sm:p-3 rounded-xl shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-white dark:hover:bg-[#19334B] hover:shadow-[0_8px_20px_rgba(120,198,255,0.22)] dark:hover:shadow-[0_8px_24px_rgba(120,198,255,0.15)] active:scale-[0.98] active:-translate-y-0.5 cursor-default"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F5FBFF] transition-colors duration-300 group-hover:text-[#0284C7] dark:group-hover:text-[#78C6FF]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#475569] dark:text-[#A8BDCF] mt-0.5 font-medium truncate">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center sm:justify-start gap-3 pt-1"
            >
              <span className="text-xs text-[#64748B] dark:text-[#A8BDCF]">Find me on</span>
              <div className="flex gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#475569] dark:text-[#A8BDCF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#475569] dark:text-[#A8BDCF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:text-[#0284C7] dark:hover:text-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
                >
                  <FiLinkedin size={16} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#475569] dark:text-[#A8BDCF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:text-[#0284C7] dark:hover:text-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
                >
                  <FiMail size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column — intro video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex justify-center lg:justify-end"
          >
            <IntroVideo />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-10 sm:mt-12 flex justify-center"
        >
          <button
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="text-[#64748B] dark:text-[#A8BDCF] hover:text-[#0284C7] dark:hover:text-[#78C6FF] transition-colors duration-200"
          >
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown size={24} />
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
