"use client";

import React from "react";
import { Award, CheckCircle, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Certificates: React.FC = () => {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Professional Certifications"
          subtitle="Accredited specializations in risk management, data analysis, computer architectures, and network protocols."
        />

        {/* Certs Grid with Bright Purple Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.certificates.map((cert, idx) => (
            <div
              key={idx}
              className="rounded-3xl glass-card glass-card-hover p-6 flex flex-col justify-between group hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3 font-mono">
                  <span className="px-3 py-1 rounded-full glass-pill text-purple-200 font-medium text-[11px]">
                    {cert.category}
                  </span>
                  <span>{cert.date}</span>
                </div>

                <div className="flex items-start gap-3.5 mt-3">
                  <div className="p-2.5 rounded-2xl bg-white/[0.04] text-purple-400 border border-purple-500/30 shrink-0 group-hover:scale-110 transition duration-300">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{cert.issuer}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle className="w-3.5 h-3.5" /> Verified
                </span>
                <span className="text-slate-500 group-hover:text-purple-300 transition">
                  {cert.issuer}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
