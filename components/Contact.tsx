"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  Copy,
  Check,
  Send,
  Sparkles
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import confetti from "canvas-confetti";

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 }
      });
    } catch {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-1/3 -translate-y-1/2 w-[700px] h-[450px] bg-sky-200/40 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Contact"
          title="Let's talk"
          subtitle="Open for high-impact AI Engineering, Machine Learning, Data Science, and Risk Consulting roles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Direct Communication</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Whether you want to discuss Agentic AI systems, explainable machine learning models, quantitative risk assessment, or career opportunities, feel free to reach out.
              </p>

              {/* Email */}
              <div className="p-5 rounded-3xl glass-card glass-card-hover flex items-center justify-between group transition-all">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-2xl bg-blue-900/[0.04] text-blue-700 border border-blue-600/25">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 font-mono">Email Address</div>
                    <a
                      href={`mailto:${portfolioData.personal.email}`}
                      className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-blue-800 transition"
                    >
                      {portfolioData.personal.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(portfolioData.personal.email, "email")}
                  className="p-2.5 rounded-xl glass-pill hover:bg-white text-slate-500 hover:text-slate-900 transition"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-sky-700" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-5 rounded-3xl glass-card glass-card-hover flex items-center justify-between group transition-all">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-2xl bg-sky-900/[0.04] text-sky-700 border border-sky-600/25">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 font-mono">Mobile / WhatsApp</div>
                    <a
                      href={`tel:${portfolioData.personal.phone}`}
                      className="text-xs sm:text-sm font-semibold text-slate-900 hover:text-sky-800 transition"
                    >
                      {portfolioData.personal.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(portfolioData.personal.phone, "phone")}
                  className="p-2.5 rounded-xl glass-pill hover:bg-white text-slate-500 hover:text-slate-900 transition"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-sky-700" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Socials */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl glass-card glass-card-hover flex items-center gap-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 transition"
                >
                  <Linkedin className="w-4 h-4 text-sky-700" />
                  <span>LinkedIn Profile</span>
                </a>
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl glass-card glass-card-hover flex items-center gap-2.5 text-xs font-semibold text-slate-700 hover:text-slate-900 transition"
                >
                  <Github className="w-4 h-4 text-slate-800" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>

            {/* Resume CTA */}
            <div className="p-6 rounded-3xl glass-card glass-card-hover transition-all space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                <span>Curriculum Vitae</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Download verified credentials, ML architectures, and quantitative risk projects.
              </p>
              <a
                href="/Niraj-CV.pdf"
                download="Niraj_Kumar_CV.pdf"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-blue-700 via-sky-700 to-sky-700 hover:from-blue-600 hover:to-sky-600 text-white text-xs font-semibold transition shadow-[0_6px_18px_rgba(37,99,235,0.25)]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl glass-card p-7 sm:p-9 flex flex-col justify-between">
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Send a Message</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Have an inquiry, project, or open role? Send your details below.
                  </p>
                </div>

                {submitted ? (
                  <div className="py-14 flex flex-col items-center justify-center text-center space-y-3 bg-sky-50/70 rounded-3xl border border-sky-600/25">
                    <div className="w-12 h-12 rounded-full bg-sky-600/15 text-sky-700 flex items-center justify-center">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900">Message Sent!</h4>
                    <p className="text-sm text-slate-600 max-w-sm">
                      Thank you for reaching out. Niraj will get back to you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Morgan"
                          className="w-full bg-white/80 border border-blue-900/12 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alex@company.com"
                          className="w-full bg-white/80 border border-blue-900/12 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                        Message or Role Details
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Hi Niraj, I saw the Earnings Desk platform and your ML portfolio, and would like to connect..."
                        className="w-full bg-white/80 border border-blue-900/12 rounded-2xl p-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-gradient-to-r from-blue-700 via-sky-700 to-sky-700 hover:from-blue-600 hover:to-sky-600 text-white text-xs sm:text-sm font-semibold shadow-[0_6px_18px_rgba(37,99,235,0.25)] transition"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
