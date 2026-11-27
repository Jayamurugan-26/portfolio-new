"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Download, Send, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/content";

type FormState = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  _honeypot: string; // spam protection
}

const initialForm: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _honeypot: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<FormState>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (form.message.trim().length < 20) {
      newErrors.message = "Message should be at least 20 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Honeypot: if filled, silently reject
    if (form._honeypot) return;

    setStatus("loading");

    // Placeholder until EmailJS is configured:
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    setForm(initialForm);
  };

  return (
    <section id="contact" className="py-24 bg-[#F5FBFF] relative border-t border-[#D6F0FF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Me"
            title="Let's Build Something Together"
            description="Open to internships, collaborations, and conversations about web development."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — info */}
          <Reveal direction="left" delay={0.1}>
            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3">
                  Let&apos;s Connect
                </h3>
                <p className="text-[#475569] leading-relaxed text-sm">
                  I&apos;m a first-year IT student actively looking for internship opportunities,
                  open-source collaboration, or just a good conversation about tech. Feel free to
                  reach out — I respond to every genuine message.
                </p>
              </div>

              {/* Contact methods */}
              <div className="space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 p-4 bg-white border border-[#D6F0FF] rounded-xl hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF7FF] border border-[#BCE7FF] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200">
                    <Mail size={16} className="text-[#0284C7] group-hover:text-[#0F172A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Email</p>
                    <p className="text-sm font-medium text-[#0F172A]">{profile.email}</p>
                  </div>
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#D6F0FF] rounded-xl hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF7FF] border border-[#BCE7FF] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200">
                    <FiLinkedin size={16} className="text-[#0284C7] group-hover:text-[#0F172A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">LinkedIn</p>
                    <p className="text-sm font-medium text-[#0F172A]">linkedin.com/in/jayamurugan-balaji</p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-[#D6F0FF] rounded-xl hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF7FF] border border-[#BCE7FF] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200">
                    <FiGithub size={16} className="text-[#0284C7] group-hover:text-[#0F172A]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">GitHub</p>
                    <p className="text-sm font-medium text-[#0F172A]">github.com/jayamuruganbalaji</p>
                  </div>
                </a>
              </div>

              {/* Availability */}
              <div className="bg-white border border-[#BCE7FF] rounded-xl p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse" />
                  <span className="text-xs font-semibold text-[#0F172A]">Currently Available</span>
                </div>
                <p className="text-xs text-[#475569] mb-4">
                  Open to internships, freelance projects, and learning collaborations.
                </p>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#78C6FF] text-[#0F172A] text-xs font-semibold rounded-lg hover:bg-[#5bb3f5] transition-colors duration-200 w-full justify-center shadow-xs"
                >
                  <Download size={14} />
                  Download Resume
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal direction="right" delay={0.2}>
            <div className="bg-white border border-[#D6F0FF] rounded-2xl p-6 md:p-8 shadow-[0_4px_25px_rgba(120,198,255,0.1)]">
              <h3 className="text-lg font-bold text-[#0F172A] mb-6">Send a Message</h3>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-10 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#EAF7FF] border border-[#BCE7FF] flex items-center justify-center">
                    <CheckCircle size={28} className="text-[#0284C7]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A]">Message noted!</p>
                    <p className="text-sm text-[#475569] mt-1">
                      I&apos;ll get back to you soon. Meanwhile, please note that the contact form
                      requires EmailJS configuration to send real emails — configure it in
                      .env.local.
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs text-[#0284C7] underline font-medium"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot — hidden from users, traps bots */}
                  <input
                    type="text"
                    name="_honeypot"
                    value={form._honeypot}
                    onChange={handleChange}
                    className="sr-only"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F5FBFF] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                          errors.name ? "border-red-400" : "border-[#D6F0FF]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F5FBFF] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                          errors.email ? "border-red-400" : "border-[#D6F0FF]"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship opportunity / Collaboration / Just saying hi"
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F5FBFF] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                        errors.subject ? "border-red-400" : "border-[#D6F0FF]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-500 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#334155] mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the opportunity or what you have in mind..."
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-lg bg-[#F5FBFF] text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors resize-none ${
                        errors.message ? "border-red-400" : "border-[#D6F0FF]"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1">{errors.message}</p>
                    )}
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600">
                      <AlertCircle size={14} />
                      Something went wrong. Please try emailing directly at{" "}
                      <a href={`mailto:${profile.email}`} className="underline">
                        {profile.email}
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#78C6FF] text-[#0F172A] text-sm font-semibold rounded-xl hover:bg-[#5bb3f5] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] shadow-[0_4px_16px_rgba(120,198,255,0.4)]"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#64748B] text-center">
                    ⚠️ To activate real email sending, configure EmailJS in .env.local
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
