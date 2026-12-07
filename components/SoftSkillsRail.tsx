"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";

/**
 * Slowly scrolling rail of soft skills, duplicated once so the loop is seamless.
 * Pauses on hover and stops entirely under prefers-reduced-motion.
 */
export const SoftSkillsRail: React.FC = () => {
  const skills = portfolioData.softSkills;
  const loop = [...skills, ...skills];

  return (
    <div className="relative">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="h-[1px] w-6 bg-blue-600/40" />
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
          Soft skills · continuously relevant
        </span>
      </div>

      <div className="rail-mask overflow-hidden py-1">
        <div className="soft-rail gap-2.5">
          {loop.map((skill, idx) => (
            <span
              key={`${skill.name}-${idx}`}
              aria-hidden={idx >= skills.length}
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-blue-900/10 bg-white px-5 py-2.5 text-[0.9rem] font-medium text-slate-700 shadow-[0_1px_2px_rgba(13,38,76,0.05)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
