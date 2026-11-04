"use client";

import React from "react";
import { Trophy, Heart, Code2, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-purple-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Achievements &amp; Community Impact"
          subtitle="Algorithmic problem-solving dedication paired with civic responsibility and volunteer leadership."
        />

        {/* Bento Grid with Bright Purple Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioData.achievements.map((item, idx) => {
            const isLeetcode = item.type === "achievement";
            return (
              <div
                key={idx}
                className="rounded-3xl glass-card glass-card-hover p-8 flex flex-col justify-between group hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3.5 py-1 rounded-full glass-pill text-purple-200 font-mono text-xs font-semibold flex items-center gap-1.5">
                      {isLeetcode ? <Sparkles className="w-3.5 h-3.5 text-purple-400" /> : <Heart className="w-3.5 h-3.5 text-pink-400" />}
                      {item.badge}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">{item.date}</span>
                  </div>

                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3.5 rounded-2xl bg-white/[0.04] text-purple-400 group-hover:scale-110 transition duration-300 shrink-0">
                      {isLeetcode ? <Code2 className="w-6 h-6 text-purple-300" /> : <Heart className="w-6 h-6 text-pink-400" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between font-mono">
                  {isLeetcode ? (
                    <span className="text-xs font-semibold text-purple-300">
                      LeetCode Profile Verified
                    </span>
                  ) : (
                    <span className="text-xs text-slate-300">
                      Mother Teresa Sanstha Outreach
                    </span>
                  )}
                  <span className="text-[11px] text-slate-400">Documented in CV</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
