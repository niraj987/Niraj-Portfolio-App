"use client";

import React from "react";
import { Heart, Code2, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-blue-100/30 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Track record"
          title="Achievements & community impact"
          subtitle="Algorithmic problem-solving dedication paired with civic responsibility and volunteer leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.achievements.map((item, idx) => {
            const isLeetcode = item.type === "achievement";
            return (
              <div
                key={idx}
                className="rounded-3xl glass-card glass-card-hover p-8 flex flex-col justify-between group transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3.5 py-1 rounded-full bg-white/70 border border-blue-900/12 text-blue-900 font-mono text-xs font-semibold flex items-center gap-1.5">
                      {isLeetcode ? <Sparkles className="w-3.5 h-3.5 text-blue-700" /> : <Heart className="w-3.5 h-3.5 text-rose-500" />}
                      {item.badge}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{item.date}</span>
                  </div>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3.5 rounded-2xl bg-blue-900/[0.04] text-blue-700 shrink-0">
                      {isLeetcode ? <Code2 className="w-6 h-6 text-blue-700" /> : <Heart className="w-6 h-6 text-rose-500" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-blue-900/10 flex items-center justify-between font-mono">
                  {isLeetcode ? (
                    <span className="text-xs font-semibold text-blue-800">
                      LeetCode Profile Verified
                    </span>
                  ) : (
                    <span className="text-sm text-slate-600">
                      Mother Teresa Sanstha Outreach
                    </span>
                  )}
                  <span className="text-[11px] text-slate-500">Documented in CV</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
