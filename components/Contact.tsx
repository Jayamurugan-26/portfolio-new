"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Download, Send, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import emailjs from "@emailjs/browser";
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
  const [successMode, setSuccessMode] = useState<"emailjs" | "mailto">("emailjs");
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
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters.";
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
    if (form._honeypot) return; // Silent reject for spam bots

    setStatus("loading");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    if (
      serviceId &&
      templateId &&
      publicKey &&
      !serviceId.includes("your_service")
    ) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: form.name,
            from_name: form.name,
            email: form.email,
            from_email: form.email,
            reply_to: form.email,
            title: form.subject,
            subject: form.subject,
            message: form.message,
            to_name: profile.name,
          },
          publicKey
        );
        setSuccessMode("emailjs");
        setStatus("success");
        setForm(initialForm);
      } catch (error) {
        console.error("EmailJS sending error:", error);
        setStatus("error");
      }
    } else {
      // Direct email client fallback if EmailJS keys are not yet configured in .env.local
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
        form.subject
      )}&body=${encodeURIComponent(
        `Hi Jayamurugan,\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
      )}`;
      
      window.open(mailtoUrl, "_blank");
      setSuccessMode("mailto");
      setStatus("success");
      setForm(initialForm);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F5FBFF] dark:bg-[#081321] relative border-t border-[#D6F0FF] dark:border-[#29445B] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Me"
            title="Let's Build Something Together"
            description="Open to internships, collaborations, and conversations about web development."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Left — info */}
          <Reveal direction="left" delay={0.1}>
            <div className="flex flex-col gap-5 sm:gap-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-2 sm:mb-3">
                  Let&apos;s Connect
                </h3>
                <p className="text-[#475569] dark:text-[#A8BDCF] leading-relaxed text-xs sm:text-sm">
                  I&apos;m an IT student actively looking for internship opportunities,
                  open-source collaboration, or just a good conversation about tech. Feel free to
                  reach out — I respond to every genuine message.
                </p>
              </div>

              {/* Contact methods */}
              <div className="space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 dark:hover:bg-[#19334B]/60 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] dark:bg-[#0D1B2A] border border-[#BCE7FF] dark:border-[#29445B] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200 flex-shrink-0">
                    <Mail size={16} className="text-[#0284C7] dark:text-[#78C6FF] group-hover:text-[#0F172A]" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-[#A8BDCF]">Email</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF] truncate">{profile.email}</p>
                  </div>
                </a>

                <a
                  href={profile.linkedin.startsWith("http") ? profile.linkedin : `https://${profile.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 dark:hover:bg-[#19334B]/60 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] dark:bg-[#0D1B2A] border border-[#BCE7FF] dark:border-[#29445B] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200 flex-shrink-0">
                    <FiLinkedin size={16} className="text-[#0284C7] dark:text-[#78C6FF] group-hover:text-[#0F172A]" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-[#A8BDCF]">LinkedIn</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF] truncate">{profile.linkedin}</p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-xl hover:border-[#78C6FF] dark:hover:border-[#78C6FF] hover:bg-[#EAF7FF]/50 dark:hover:bg-[#19334B]/60 transition-all duration-200 group shadow-xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] dark:bg-[#0D1B2A] border border-[#BCE7FF] dark:border-[#29445B] flex items-center justify-center group-hover:bg-[#78C6FF] group-hover:border-[#78C6FF] transition-colors duration-200 flex-shrink-0">
                    <FiGithub size={16} className="text-[#0284C7] dark:text-[#78C6FF] group-hover:text-[#0F172A]" />
                  </div>
                  <div className="truncate">
                    <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-[#A8BDCF]">GitHub</p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-[#F5FBFF] truncate">github.com/Jayamurugan-26</p>
                  </div>
                </a>
              </div>

              {/* Availability */}
              <div className="bg-white dark:bg-[#12263A] border border-[#BCE7FF] dark:border-[#29445B] rounded-xl p-4 sm:p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#78C6FF] animate-pulse" />
                  <span className="text-xs font-bold text-[#0F172A] dark:text-[#F5FBFF]">Currently Available</span>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#A8BDCF] mb-4">
                  Open to internships, freelance projects, and learning collaborations.
                </p>
                <a
                  href={profile.resume}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#78C6FF] text-[#0F172A] text-xs font-bold rounded-xl hover:bg-[#5bb3f5] transition-colors duration-200 w-full justify-center shadow-xs"
                >
                  <Download size={14} />
                  Download Resume
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal direction="right" delay={0.2}>
            <div className="bg-white dark:bg-[#12263A] border border-[#D6F0FF] dark:border-[#29445B] rounded-2xl p-5 sm:p-8 shadow-[0_4px_25px_rgba(120,198,255,0.1)] dark:shadow-[0_4px_25px_rgba(0,0,0,0.4)]">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#F5FBFF] mb-5 sm:mb-6">
                Send a Message
              </h3>

              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-4 py-8 sm:py-10 text-center"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EAF7FF] dark:bg-[#0D1B2A] border border-[#BCE7FF] dark:border-[#29445B] flex items-center justify-center">
                    <CheckCircle size={26} className="text-[#0284C7] dark:text-[#78C6FF]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0F172A] dark:text-[#F5FBFF] text-base">
                      {successMode === "emailjs"
                        ? "Message Delivered Successfully!"
                        : "Email Client Opened!"}
                    </p>
                    <p className="text-xs sm:text-sm text-[#475569] dark:text-[#A8BDCF] mt-1 max-w-sm">
                      {successMode === "emailjs"
                        ? `Thank you for reaching out! Your message was sent directly to ${profile.email}. I'll get back to you soon.`
                        : `Your email draft has been generated for ${profile.email}. Just hit send in your email app!`}
                    </p>
                  </div>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs text-[#0284C7] dark:text-[#78C6FF] underline font-semibold mt-2"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                  {/* Honeypot spam protection */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-[#334155] dark:text-[#A8BDCF] mb-1.5">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 text-xs sm:text-sm border rounded-xl bg-[#F5FBFF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#F5FBFF] placeholder-[#94A3B8] dark:placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                          errors.name ? "border-red-400" : "border-[#D6F0FF] dark:border-[#29445B]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#334155] dark:text-[#A8BDCF] mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full px-3.5 py-2.5 text-xs sm:text-sm border rounded-xl bg-[#F5FBFF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#F5FBFF] placeholder-[#94A3B8] dark:placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                          errors.email ? "border-red-400" : "border-[#D6F0FF] dark:border-[#29445B]"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#334155] dark:text-[#A8BDCF] mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship opportunity / Collaboration / Just saying hi"
                      className={`w-full px-3.5 py-2.5 text-xs sm:text-sm border rounded-xl bg-[#F5FBFF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#F5FBFF] placeholder-[#94A3B8] dark:placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors ${
                        errors.subject ? "border-red-400" : "border-[#D6F0FF] dark:border-[#29445B]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#334155] dark:text-[#A8BDCF] mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the opportunity or what you have in mind..."
                      className={`w-full px-3.5 py-2.5 text-xs sm:text-sm border rounded-xl bg-[#F5FBFF] dark:bg-[#0D1B2A] text-[#0F172A] dark:text-[#F5FBFF] placeholder-[#94A3B8] dark:placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#78C6FF]/40 focus:border-[#78C6FF] transition-colors resize-none ${
                        errors.message ? "border-red-400" : "border-[#D6F0FF] dark:border-[#29445B]"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>
                    )}
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-xs text-red-600 dark:text-red-400">
                      <AlertCircle size={14} className="flex-shrink-0" />
                      <span>
                        Failed to send message. Please try emailing directly at{" "}
                        <a href={`mailto:${profile.email}`} className="underline font-semibold">
                          {profile.email}
                        </a>
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#78C6FF] text-[#0F172A] text-sm font-bold rounded-xl hover:bg-[#5bb3f5] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] shadow-[0_4px_16px_rgba(120,198,255,0.4)]"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#64748B] dark:text-[#A8BDCF] text-center pt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#78C6FF]" />
                    <span>Direct delivery to {profile.email} with spam protection</span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
