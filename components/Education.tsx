"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Background"
          title="Education & academic training"
          subtitle="Formative foundation in Computer Science, algorithmic problem solving, and specialized data analytics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {portfolioData.education.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-3xl glass-card glass-card-hover p-6 flex flex-col justify-between transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="flex items-center gap-1.5 text-[11px] text-slate-600 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-blue-700" />
                    {edu.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-900 border border-blue-600/30 text-xs font-mono font-bold">
                    {edu.score}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-blue-800 transition">
                  {edu.degree}
                </h3>
                <div className="text-xs font-medium text-slate-700 mb-2 font-mono">
                  {edu.institution}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-4 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{edu.location}</span>
                </div>

                {edu.highlights && (
                  <div className="space-y-1.5 pt-3 border-t border-blue-900/10">
                    {edu.highlights.map((h, hIdx) => (
                      <p key={hIdx} className="text-sm text-slate-600 leading-relaxed">
                        • {h}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-blue-900/10 text-[11px] text-slate-500 font-mono flex items-center justify-between">
                <span>Verified Credential</span>
                <span className="text-blue-800 font-medium">Academic Record</span>
              </div>
            </div>
          ))}
        </div>

        {/* Specialized Academic Training */}
        {portfolioData.training && portfolioData.training.length > 0 && (
          <div className="rounded-3xl glass-card glass-card-hover p-7 sm:p-8 relative overflow-hidden transition-all">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-blue-900/[0.04] text-blue-700 border border-blue-600/25">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {portfolioData.training[0].title}
                  </h3>
                  <p className="text-sm text-slate-600 font-mono mt-0.5">
                    {portfolioData.training[0].institution} • {portfolioData.training[0].location} ({portfolioData.training[0].duration})
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-600/10 border border-sky-600/25 text-[11px] font-mono text-sky-900">
                <GraduationCap className="w-3.5 h-3.5" />
                Specialised training
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-blue-900/10">
              {portfolioData.training[0].bullets.map((b, i) => (
                <div key={i} className="text-sm text-slate-600 leading-relaxed">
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
