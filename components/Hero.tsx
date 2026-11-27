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
      className="relative min-h-screen flex items-center pt-16 bg-[#F5FBFF] overflow-hidden"
    >
      {/* Background decorative soft blue glow elements */}
      <div
        aria-hidden="true"
        className="absolute top-16 right-0 w-[28rem] h-[28rem] rounded-full bg-[#BCE7FF]/40 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 left-0 w-80 h-80 rounded-full bg-[#D6F0FF]/60 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#9DD7FF]/30 to-transparent pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Availability badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAF7FF] border border-[#BCE7FF] text-xs font-semibold text-[#0284C7] tracking-wide shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#78C6FF] animate-pulse shadow-[0_0_6px_#78C6FF]" />
                {profile.availability}
                <Sparkles size={12} className="text-[#0284C7]" />
              </span>
            </motion.div>

            {/* Role label */}
            <motion.p
              variants={itemVariants}
              className="text-sm font-medium text-[#475569] tracking-wide"
            >
              {profile.roleLabel}
            </motion.p>

            {/* Main heading */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] leading-tight tracking-tight">
                I&apos;m{" "}
                <span className="blue-sweep-text">
                  Jayamurugan Balaji.
                </span>
              </h1>
            </motion.div>

            {/* "I am Jai" branding */}
            <motion.div variants={itemVariants}>
              <p className="text-lg font-medium text-[#475569]">
                Known as{" "}
                <span className="font-semibold text-[#0F172A] border-b-2 border-[#78C6FF] pb-0.5">
                  I am Jai
                </span>
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-base text-[#334155] leading-relaxed max-w-lg"
            >
              {profile.tagline}
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#78C6FF] text-[#0F172A] text-sm font-semibold rounded-xl hover:bg-[#5bb3f5] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_16px_rgba(120,198,255,0.4)]"
              >
                Explore Projects
              </button>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0F172A] text-sm font-semibold rounded-xl border border-[#BCE7FF] hover:border-[#78C6FF] hover:bg-[#EAF7FF] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-sm"
              >
                <Download size={15} className="text-[#0284C7]" />
                Download Resume
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2"
            >
              {profile.stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left bg-white/60 border border-[#D6F0FF] p-3 rounded-xl shadow-xs">
                  <div className="text-2xl font-bold text-[#0F172A]">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-[#475569] mt-0.5 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="text-xs text-[#64748B]">Find me on</span>
              <div className="flex gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white border border-[#D6F0FF] text-[#475569] hover:border-[#78C6FF] hover:text-[#0F172A] hover:bg-[#EAF7FF] transition-all duration-200"
                >
                  <FiGithub size={16} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white border border-[#D6F0FF] text-[#475569] hover:border-[#78C6FF] hover:text-[#0284C7] hover:bg-[#EAF7FF] transition-all duration-200"
                >
                  <FiLinkedin size={16} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white border border-[#D6F0FF] text-[#475569] hover:border-[#78C6FF] hover:text-[#0284C7] hover:bg-[#EAF7FF] transition-all duration-200"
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
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <button
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="text-[#64748B] hover:text-[#0284C7] transition-colors duration-200"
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
