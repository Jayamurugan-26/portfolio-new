"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  GraduationCap,
  Briefcase,
  Code2,
  BookOpen,
  ImageOff,
  MapPin,
  Calendar,
  Building2,
} from "lucide-react";
import type { JourneyEntry } from "@/data/content";

/* ─── icon / color config ─────────────────────────────────────── */
const typeConfig: Record<
  string,
  { icon: typeof GraduationCap; accent: string; badge: string }
> = {
  education: {
    icon: GraduationCap,
    accent: "#0284C7",
    badge: "bg-[#EAF7FF] text-[#0284C7] dark:bg-[#12263A] dark:text-[#78C6FF]",
  },
  internship: {
    icon: Briefcase,
    accent: "#0369A1",
    badge: "bg-[#D6F0FF] text-[#0369A1] dark:bg-[#19334B] dark:text-[#9DD7FF]",
  },
  project: {
    icon: Code2,
    accent: "#0284C7",
    badge: "bg-[#EAF7FF] text-[#0284C7] dark:bg-[#12263A] dark:text-[#78C6FF]",
  },
  learning: {
    icon: BookOpen,
    accent: "#0369A1",
    badge: "bg-[#D6F0FF] text-[#0369A1] dark:bg-[#19334B] dark:text-[#9DD7FF]",
  },
};

/* ─── props ───────────────────────────────────────────────────── */
interface JourneyModalProps {
  entry: JourneyEntry | null;
  isOpen: boolean;
  onClose: () => void;
}

/* ─── lightbox overlay ────────────────────────────────────────── */
function Lightbox({
  src,
  caption,
  onClose,
}: {
  src: string;
  caption?: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.85 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={caption ?? "Gallery image"}
          className="w-full max-h-[80vh] object-contain rounded-xl"
        />
        {caption && (
          <p className="mt-3 text-center text-sm text-white/70">{caption}</p>
        )}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          aria-label="Close lightbox"
        >
          <X size={18} />
        </button>
      </motion.div>
    </motion.div>
  );
}

/* ─── empty gallery placeholder ──────────────────────────────── */
function EmptyGallery() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 border-2 border-dashed border-[#D6F0FF] dark:border-[#29445B] rounded-2xl bg-[#F5FBFF] dark:bg-[#0D1B2A]">
      <div className="w-14 h-14 rounded-full bg-[#EAF7FF] dark:bg-[#12263A] flex items-center justify-center">
        <ImageOff size={24} className="text-[#78C6FF]" />
      </div>
      <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF]">
        No photos yet
      </p>
      <p className="text-xs text-[#64748B] dark:text-[#A8BDCF] text-center max-w-xs px-4">
        Add your photos to{" "}
        <code className="bg-[#EAF7FF] dark:bg-[#12263A] px-1.5 py-0.5 rounded text-[#0284C7] dark:text-[#78C6FF]">
          public/images/journey/
        </code>{" "}
        and update <code className="bg-[#EAF7FF] dark:bg-[#12263A] px-1.5 py-0.5 rounded text-[#0284C7] dark:text-[#78C6FF]">data/content.ts</code>
      </p>
    </div>
  );
}

/* ─── main modal ─────────────────────────────────────────────── */
export default function JourneyModal({ entry, isOpen, onClose }: JourneyModalProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxCaption, setLightboxCaption] = useState<string | undefined>();

  const config = entry ? (typeConfig[entry.type] ?? typeConfig.learning) : typeConfig.learning;
  const Icon = config.icon;
  const images = entry?.images ?? [];
  const hasImages = images.length > 0;

  /* reset gallery index when entry changes */
  useEffect(() => {
    setGalleryIndex(0);
  }, [entry]);

  /* keyboard navigation */
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      }
      if (lightboxSrc) return;
      if (e.key === "ArrowRight" && hasImages)
        setGalleryIndex((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft" && hasImages)
        setGalleryIndex((i) => (i - 1 + images.length) % images.length);
    },
    [isOpen, onClose, lightboxSrc, hasImages, images.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  /* lock body scroll while modal is open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && entry && (
          /* Backdrop */
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={entry.title}
          >
            {/* Modal card */}
            <motion.div
              key="modal-card"
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 20 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0D1B2A] border border-[#D6F0FF] dark:border-[#29445B] shadow-[0_24px_60px_rgba(0,0,0,0.3)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.7)] scrollbar-thin"
              onClick={(e) => e.stopPropagation()}
            >
              {/* ── Coloured header band ── */}
              <div
                className="relative px-6 pt-6 pb-5 border-b border-[#D6F0FF] dark:border-[#29445B]"
                style={{
                  background: `linear-gradient(135deg, ${config.accent}18 0%, transparent 70%)`,
                }}
              >
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#EAF7FF] dark:bg-[#12263A] hover:bg-[#D6F0FF] dark:hover:bg-[#19334B] flex items-center justify-center text-[#334155] dark:text-[#A8BDCF] transition-colors"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>

                {/* Icon + category */}
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border"
                    style={{
                      background: `${config.accent}20`,
                      borderColor: `${config.accent}40`,
                    }}
                  >
                    <Icon size={20} style={{ color: config.accent }} />
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${config.badge}`}
                  >
                    {entry.category}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F5FBFF] leading-snug pr-10">
                  {entry.title}
                </h2>

                {/* Meta row */}
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#A8BDCF]">
                    <Building2 size={12} className="flex-shrink-0" />
                    {entry.organization}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#A8BDCF]">
                    <Calendar size={12} className="flex-shrink-0" />
                    {entry.period}
                  </span>
                  {entry.location && (
                    <span className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#A8BDCF]">
                      <MapPin size={12} className="flex-shrink-0" />
                      {entry.location}
                    </span>
                  )}
                </div>
              </div>

              {/* ── Body ── */}
              <div className="px-6 py-5 space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#78C6FF] mb-2">
                    About
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-[#A8BDCF] leading-relaxed">
                    {entry.detailedDescription ?? entry.description}
                  </p>
                </div>

                {/* Gallery */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#78C6FF] mb-3">
                    Photo Gallery
                  </h3>

                  {hasImages ? (
                    <div className="space-y-3">
                      {/* Main featured image */}
                      <div className="relative group overflow-hidden rounded-xl border border-[#D6F0FF] dark:border-[#29445B] bg-[#F5FBFF] dark:bg-[#081321] aspect-video">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={images[galleryIndex].src}
                          alt={images[galleryIndex].caption ?? `Photo ${galleryIndex + 1}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        {/* Zoom overlay */}
                        <button
                          onClick={() => {
                            setLightboxSrc(images[galleryIndex].src);
                            setLightboxCaption(images[galleryIndex].caption);
                          }}
                          className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-200"
                          aria-label="Open full size image"
                        >
                          <ZoomIn
                            size={28}
                            className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow"
                          />
                        </button>
                        {/* Counter badge */}
                        <span className="absolute bottom-2 right-2 text-[10px] font-semibold bg-black/50 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
                          {galleryIndex + 1} / {images.length}
                        </span>
                      </div>

                      {/* Caption */}
                      {images[galleryIndex].caption && (
                        <p className="text-xs text-center text-[#64748B] dark:text-[#A8BDCF] italic">
                          {images[galleryIndex].caption}
                        </p>
                      )}

                      {/* Prev / Next + thumbnail strip */}
                      {images.length > 1 && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setGalleryIndex((i) => (i - 1 + images.length) % images.length)
                            }
                            className="w-8 h-8 flex-shrink-0 rounded-full bg-[#EAF7FF] dark:bg-[#12263A] hover:bg-[#D6F0FF] dark:hover:bg-[#19334B] flex items-center justify-center text-[#0284C7] dark:text-[#78C6FF] transition-colors"
                            aria-label="Previous image"
                          >
                            <ChevronLeft size={16} />
                          </button>

                          {/* Thumbnails */}
                          <div className="flex-1 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                            {images.map((img, i) => (
                              <button
                                key={i}
                                onClick={() => setGalleryIndex(i)}
                                className={`flex-shrink-0 w-14 h-10 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                                  i === galleryIndex
                                    ? "border-[#78C6FF] shadow-[0_0_8px_rgba(120,198,255,0.5)]"
                                    : "border-transparent opacity-60 hover:opacity-100"
                                }`}
                                aria-label={`Go to image ${i + 1}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={img.src}
                                  alt={img.caption ?? `Thumbnail ${i + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() =>
                              setGalleryIndex((i) => (i + 1) % images.length)
                            }
                            className="w-8 h-8 flex-shrink-0 rounded-full bg-[#EAF7FF] dark:bg-[#12263A] hover:bg-[#D6F0FF] dark:hover:bg-[#19334B] flex items-center justify-center text-[#0284C7] dark:text-[#78C6FF] transition-colors"
                            aria-label="Next image"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <EmptyGallery />
                  )}
                </div>
              </div>

              {/* ── Footer ── */}
              <div className="px-6 pb-6 flex justify-end">
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-[#78C6FF] text-[#0F172A] text-sm font-bold rounded-xl hover:bg-[#5bb3f5] transition-colors duration-200 shadow-[0_4px_14px_rgba(120,198,255,0.4)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox (separate stacking context) */}
      <AnimatePresence>
        {lightboxSrc && (
          <Lightbox
            key="lightbox"
            src={lightboxSrc}
            caption={lightboxCaption}
            onClose={() => setLightboxSrc(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
