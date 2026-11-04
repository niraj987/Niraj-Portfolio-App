"use client";

import React from "react";
import { Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#030712] py-16 relative z-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center space-y-6">
        
        {/* Upper Centered Info */}
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Niraj Kumar
          </h3>
          <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase">
            Portfolio 2026
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            AI &amp; GenAI Engineer • ML Engineer &amp; Data Science Specialist • Risk Consultant
          </p>
        </div>

        {/* Lower Centered Logos of GitHub and LinkedIn */}
        <div className="flex items-center justify-center gap-5 pt-1">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass-pill hover:bg-white/[0.1] text-slate-300 hover:text-white transition shadow-sm"
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass-pill hover:bg-white/[0.1] text-slate-300 hover:text-white transition shadow-sm"
            title="LinkedIn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

      </div>
    </footer>
  );
};
