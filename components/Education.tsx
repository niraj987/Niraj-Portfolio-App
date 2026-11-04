"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting with purple & sapphire */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Education &amp; Academic Training"
          subtitle="Formative foundation in Computer Science, algorithmic problem solving, and specialized data analytics."
        />

        {/* Education Timeline Cards with Bright Purple Hover */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {portfolioData.education.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-3xl glass-card glass-card-hover p-6 flex flex-col justify-between hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-300 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    {edu.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/15 text-purple-200 border border-purple-400/30 text-xs font-mono font-bold">
                    {edu.score}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1 group-hover:text-purple-200 transition">
                  {edu.degree}
                </h3>
                <div className="text-xs font-medium text-slate-300 mb-2 font-mono">
                  {edu.institution}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400 mb-4 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{edu.location}</span>
                </div>

                {edu.highlights && (
                  <div className="space-y-1.5 pt-3 border-t border-white/[0.07]">
                    {edu.highlights.map((h, hIdx) => (
                      <p key={hIdx} className="text-xs text-slate-300 leading-relaxed">
                        • {h}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Card Footer without "B.Tech CSE" */}
              <div className="mt-5 pt-3 border-t border-white/[0.07] text-[11px] text-slate-400 font-mono flex items-center justify-between">
                <span>Verified Credential</span>
                <span className="text-purple-400 font-medium">Academic Record</span>
              </div>
            </div>
          ))}
        </div>

        {/* Specialized Academic Training Banner with Bright Purple Hover */}
        {portfolioData.training && portfolioData.training.length > 0 && (
          <div className="rounded-3xl glass-card glass-card-hover p-7 sm:p-8 relative overflow-hidden hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-white/[0.04] text-purple-400 border border-purple-500/30">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {portfolioData.training[0].title}
                  </h3>
                  <p className="text-xs text-slate-300 font-mono mt-0.5">
                    {portfolioData.training[0].institution} • {portfolioData.training[0].location} ({portfolioData.training[0].duration})
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-white/[0.07]">
              {portfolioData.training[0].bullets.map((b, i) => (
                <div key={i} className="text-xs text-slate-300 leading-relaxed">
                  {b}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
