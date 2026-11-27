"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/data/content";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

const navLinks = [
  { label: "About Me", href: "#about" },
  { label: "My Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section detection
      const sections = ["about", "journey", "projects", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#F5FBFF]/90 dark:bg-[#081321]/90 backdrop-blur-md border-b border-[#D6F0FF] dark:border-[#29445B] shadow-[0_4px_20px_rgba(120,198,255,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
          aria-label="Jayamurugan Balaji — Home"
        >
          <div className="w-9 h-9 rounded-xl bg-[#0F172A] dark:bg-[#12263A] border border-[#78C6FF]/40 flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-all duration-300 shadow-[0_0_12px_rgba(120,198,255,0.25)]">
            <span className="text-sm font-bold text-[#78C6FF] group-hover:text-[#0F172A] transition-colors duration-300">
              {profile.initials}
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1 bg-white/70 dark:bg-[#12263A]/80 border border-[#D6F0FF] dark:border-[#29445B] px-2 py-1 rounded-full shadow-sm">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 relative ${
                    isActive
                      ? "text-[#0F172A] dark:text-[#F5FBFF] font-semibold bg-[#EAF7FF] dark:bg-[#19334B]"
                      : "text-[#475569] dark:text-[#A8BDCF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF] hover:bg-[#F5FBFF] dark:hover:bg-[#19334B]/50"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#78C6FF] rounded-full"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right side controls: Theme Switcher + Social + Mobile toggle */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <ThemeSwitcher />

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#475569] dark:text-[#A8BDCF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
          >
            <FiGithub size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#475569] dark:text-[#A8BDCF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF] hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-all duration-200"
          >
            <FiLinkedin size={17} />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] text-[#0F172A] dark:text-[#F5FBFF] hover:bg-[#EAF7FF] dark:hover:bg-[#19334B] transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#F5FBFF]/95 dark:bg-[#081321]/95 backdrop-blur-md border-b border-[#D6F0FF] dark:border-[#29445B] shadow-lg"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF] rounded-xl hover:bg-[#EAF7FF] dark:hover:bg-[#12263A] hover:text-[#0284C7] dark:hover:text-[#78C6FF] transition-all duration-200"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center justify-between px-4 pt-3 pb-1 border-t border-[#D6F0FF] dark:border-[#29445B] mt-2">
                <div className="flex gap-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#A8BDCF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF]"
                  >
                    <FiGithub size={15} /> GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#A8BDCF] hover:text-[#0F172A] dark:hover:text-[#F5FBFF]"
                  >
                    <FiLinkedin size={15} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
