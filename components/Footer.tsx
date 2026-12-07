"use client";

import React from "react";
import { Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-blue-900/10 bg-[#f4f0e6] py-16 relative z-10 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center space-y-6">
        
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Niraj Kumar
          </h3>
          <div className="text-xs font-mono text-sky-700 tracking-wider uppercase">
            Portfolio 2026
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            AI Engineer · Machine Learning · Data Science · Risk Analytics
          </p>
        </div>

        <div className="flex items-center justify-center gap-5 pt-1">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass-pill hover:bg-white text-slate-600 hover:text-blue-800 transition shadow-sm"
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full glass-pill hover:bg-white text-slate-600 hover:text-blue-800 transition shadow-sm"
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
