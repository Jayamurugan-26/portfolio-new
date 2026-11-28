"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code2,
  BookOpen,
  Eye,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import JourneyModal from "@/components/ui/JourneyModal";
import { journey, type JourneyEntry } from "@/data/content";

/* ─── type configuration ─────────────────────────────────────── */
const typeConfig: Record<
  string,
  {
    icon: typeof GraduationCap;
    accent: string;
    color: string;
    bg: string;
    badge: string;
    dot: string;
  }
> = {
  education: {
    icon: GraduationCap,
    accent: "#0284C7",
    color: "text-[#0284C7] dark:text-[#78C6FF]",
    bg: "bg-[#EAF7FF] dark:bg-[#12263A] border-[#BCE7FF] dark:border-[#29445B]",
    badge: "bg-[#EAF7FF] text-[#0284C7] dark:bg-[#12263A] dark:text-[#78C6FF]",
    dot: "bg-[#78C6FF]",
  },
  internship: {
    icon: Briefcase,
    accent: "#0369A1",
    color: "text-[#0369A1] dark:text-[#9DD7FF]",
    bg: "bg-[#D6F0FF] dark:bg-[#19334B] border-[#9DD7FF] dark:border-[#29445B]",
    badge: "bg-[#D6F0FF] text-[#0369A1] dark:bg-[#19334B] dark:text-[#9DD7FF]",
    dot: "bg-[#9DD7FF]",
  },
  project: {
    icon: Code2,
    accent: "#0284C7",
    color: "text-[#0284C7] dark:text-[#78C6FF]",
    bg: "bg-[#EAF7FF] dark:bg-[#12263A] border-[#BCE7FF] dark:border-[#29445B]",
    badge: "bg-[#EAF7FF] text-[#0284C7] dark:bg-[#12263A] dark:text-[#78C6FF]",
    dot: "bg-[#78C6FF]",
  },
  learning: {
    icon: BookOpen,
    accent: "#0369A1",
    color: "text-[#0369A1] dark:text-[#9DD7FF]",
    bg: "bg-[#D6F0FF] dark:bg-[#19334B] border-[#9DD7FF] dark:border-[#29445B]",
    badge: "bg-[#D6F0FF] text-[#0369A1] dark:bg-[#19334B] dark:text-[#9DD7FF]",
    dot: "bg-[#9DD7FF]",
  },
};

/* ─── animated milestone dot ─────────────────────────────────── */
function MilestoneDot({ color }: { color: string }) {
  return (
    <span className="relative flex items-center justify-center w-5 h-5">
      <motion.span
        className={`absolute inline-flex rounded-full opacity-40 ${color}`}
        animate={{ scale: [1, 1.9, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" as const }}
        style={{ width: "100%", height: "100%" }}
      />
      <span className={`relative w-3 h-3 rounded-full ${color} ring-2 ring-white dark:ring-[#081321]`} />
    </span>
  );
}

/* ─── card inner content ─────────────────────────────────────── */
interface InnerCardProps {
  entry: JourneyEntry;
  config: (typeof typeConfig)[string];
  Icon: typeof GraduationCap;
  onViewDetails: (e: JourneyEntry) => void;
}

function Card({ entry, config, Icon, onViewDetails }: InnerCardProps) {
  return (
    <div
      className="
        group relative overflow-hidden
        bg-white dark:bg-[#12263A]
        border border-[#D6F0FF] dark:border-[#29445B]
        rounded-2xl
        min-h-[300px]
        p-5 sm:p-6
        flex flex-col gap-4
        hover:-translate-y-2
        hover:border-[#78C6FF] dark:hover:border-[#78C6FF]
        hover:shadow-[0_14px_36px_rgba(120,198,255,0.22)] dark:hover:shadow-[0_14px_36px_rgba(0,0,0,0.6)]
        transition-all duration-300 cursor-default
      "
    >
      {/* top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-1 rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${config.accent}90, ${config.accent}30)` }}
      />

      {/* icon + badge */}
      <div className="flex items-center gap-3 pt-1">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0"
          style={{ background: `${config.accent}18`, borderColor: `${config.accent}35` }}
        >
          <Icon size={20} style={{ color: config.accent }} />
        </div>
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${config.badge}`}
        >
          {entry.category}
        </span>
      </div>

      {/* title + meta */}
      <div className="flex-1 space-y-1.5">
        <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] dark:text-[#F5FBFF] leading-snug">
          {entry.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] dark:text-[#A8BDCF] font-medium">
          <span>{entry.organization}</span>
          <span className="text-[#9DD7FF]">·</span>
          <span>{entry.period}</span>
          {entry.location && (
            <>
              <span className="text-[#9DD7FF]">·</span>
              <span>{entry.location}</span>
            </>
          )}
        </div>
      </div>

      {/* description */}
      <p className="text-xs sm:text-sm text-[#334155] dark:text-[#A8BDCF] leading-relaxed line-clamp-4">
        {entry.description}
      </p>

      {/* view details */}
      <button
        onClick={() => onViewDetails(entry)}
        className="
          mt-auto self-start
          inline-flex items-center gap-2
          px-4 py-2 text-xs font-bold rounded-xl
          bg-[#EAF7FF] dark:bg-[#19334B]
          text-[#0284C7] dark:text-[#78C6FF]
          border border-[#BCE7FF] dark:border-[#29445B]
          hover:bg-[#78C6FF] hover:text-[#0F172A] hover:border-[#78C6FF]
          dark:hover:bg-[#78C6FF] dark:hover:text-[#0F172A] dark:hover:border-[#78C6FF]
          transition-all duration-200
        "
      >
        <Eye size={13} />
        View Details
      </button>
    </div>
  );
}

/* ─── single timeline row ─────────────────────────────────────── */
interface RowProps {
  entry: JourneyEntry;
  index: number;
  isLeft: boolean;
  onViewDetails: (entry: JourneyEntry) => void;
}

function TimelineRow({ entry, index, isLeft, onViewDetails }: RowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const config = typeConfig[entry.type] ?? typeConfig.learning;
  const Icon = config.icon;

  const cardVariants = {
    hidden: { opacity: 0, x: isLeft ? -48 : 48 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.55, delay: index * 0.1, ease: "easeOut" as const },
    },
  };

  return (
    <div ref={ref}>
      {/* ── Desktop ── */}
      <div className="hidden md:flex w-full items-center">
        {/* Left half */}
        <div className="flex-1 flex justify-end pr-10">
          {isLeft ? (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="w-full max-w-[460px]"
            >
              <Card entry={entry} config={config} Icon={Icon} onViewDetails={onViewDetails} />
            </motion.div>
          ) : (
            /* invisible spacer to keep layout balanced */
            <div className="w-full max-w-[460px] invisible">
              <div className="min-h-[300px]" />
            </div>
          )}
        </div>

        {/* Center column: dot + connectors */}
        <div className="flex-shrink-0 w-20 flex items-center justify-center relative">
          <span className="absolute left-0 w-1/2 h-px bg-[#9DD7FF]/50 dark:bg-[#29445B]" />
          <MilestoneDot color={config.dot} />
          <span className="absolute right-0 w-1/2 h-px bg-[#9DD7FF]/50 dark:bg-[#29445B]" />
        </div>

        {/* Right half */}
        <div className="flex-1 flex justify-start pl-10">
          {!isLeft ? (
            <motion.div
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="w-full max-w-[460px]"
            >
              <Card entry={entry} config={config} Icon={Icon} onViewDetails={onViewDetails} />
            </motion.div>
          ) : (
            <div className="w-full max-w-[460px] invisible">
              <div className="min-h-[300px]" />
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile: single column ── */}
      <div className="md:hidden flex items-start gap-4 pl-12 relative">
        {/* dot pinned to left rail */}
        <div className="absolute left-[18px] top-7 z-10">
          <MilestoneDot color={config.dot} />
        </div>
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex-1"
        >
          <Card entry={entry} config={config} Icon={Icon} onViewDetails={onViewDetails} />
        </motion.div>
      </div>
    </div>
  );
}

/* ─── main section ───────────────────────────────────────────── */
export default function Journey() {
  const [selectedEntry, setSelectedEntry] = useState<JourneyEntry | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (entry: JourneyEntry) => {
    setSelectedEntry(entry);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => setSelectedEntry(null), 320);
  };

  return (
    <>
      <section
        id="journey"
        className="py-16 sm:py-24 bg-[#F5FBFF] dark:bg-[#081321] relative border-t border-[#D6F0FF] dark:border-[#29445B] transition-colors duration-300 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" as const }}
          >
            <SectionHeading
              eyebrow="My Journey"
              title="Where I've Been"
              description="A timeline of my education, experience, and projects so far."
            />
          </motion.div>

          {/* Timeline */}
          <div className="relative mt-10 sm:mt-14">

            {/* Desktop center line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -translate-x-px top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#78C6FF] via-[#9DD7FF]/50 to-transparent dark:from-[#78C6FF]/70 dark:via-[#29445B] dark:to-transparent pointer-events-none"
            />

            {/* Mobile left rail */}
            <div
              aria-hidden="true"
              className="md:hidden absolute left-[18px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#78C6FF] via-[#9DD7FF]/50 to-transparent dark:from-[#78C6FF]/70 dark:via-[#29445B] dark:to-transparent pointer-events-none"
            />

            <div className="flex flex-col gap-10 sm:gap-12">
              {journey.map((item, i) => (
                <TimelineRow
                  key={i}
                  entry={item}
                  index={i}
                  isLeft={i % 2 === 0}
                  onViewDetails={openModal}
                />
              ))}
            </div>
          </div>

          {/* Credentials footer card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" as const }}
            className="mt-14 sm:mt-20"
          >
            <div className="bg-white dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] rounded-2xl p-6 sm:p-8 text-center shadow-[0_4px_20px_rgba(120,198,255,0.12)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-4 py-1.5 bg-[#EAF7FF] dark:bg-[#0D1B2A] rounded-full border border-[#BCE7FF] dark:border-[#29445B]">
                <span className="text-xs font-bold text-[#0284C7] dark:text-[#78C6FF] uppercase tracking-widest">
                  Credentials
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-2">
                Certificates &amp; Verification
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8BDCF] mb-5 sm:mb-6 max-w-md mx-auto">
                Certificates and verified credentials will be linked here once uploaded. Only genuine,
                verified achievements are listed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-sm mx-auto">
                <div className="bg-[#F5FBFF] dark:bg-[#0D1B2A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl p-3.5 sm:p-4 text-left">
                  <p className="text-xs font-bold text-[#0F172A] dark:text-[#F5FBFF]">Thiranex Internship</p>
                  <p className="text-xs text-[#64748B] dark:text-[#A8BDCF] mt-0.5">Web Development · 2026</p>
                  <p className="text-xs text-[#0284C7] dark:text-[#78C6FF] mt-1 font-semibold">Certificate — Coming soon</p>
                </div>
                <div className="bg-[#F5FBFF] dark:bg-[#0D1B2A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl p-3.5 sm:p-4 text-left">
                  <p className="text-xs font-bold text-[#0F172A] dark:text-[#F5FBFF]">More Certifications</p>
                  <p className="text-xs text-[#64748B] dark:text-[#A8BDCF] mt-0.5">Will be added as earned</p>
                  <p className="text-xs text-[#0284C7] dark:text-[#78C6FF] mt-1 font-semibold">In progress</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Modal portal – rendered outside section to avoid z-index clipping */}
      <AnimatePresence>
        {modalOpen && (
          <JourneyModal
            entry={selectedEntry}
            isOpen={modalOpen}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
    </>
  );
}
