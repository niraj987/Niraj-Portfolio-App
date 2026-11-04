"use client";

import React from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { Robot3DCanvas } from "./Robot3DCanvas";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic Spotlights with Purple, Silver & Deep Blue */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 translate-x-1/3 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-500/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-900/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Core Roles with Silver & Purple Typography */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Title & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
                  Niraj
                </span>{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300">
                  Kumar
                </span>
              </h1>

              {/* Roles with Silver and Purple Accents (No harsh gold) */}
              <div className="text-lg sm:text-2xl font-semibold flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300">
                  AI Engineer
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400">
                  ML Engineer
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-slate-300">
                  Data Scientist
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                  Risk Consultant
                </span>
              </div>
            </div>

            {/* Professional Opening Line: Precise, 2-3 lines only */}
            <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-normal">
              Architecting autonomous agentic AI systems and quantitative risk intelligence. Focused on explainable machine learning, predictive analytics, and high-stakes financial decision engines.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] transition-all hover:scale-105"
              >
                <span>Explore Work</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </a>

              <a
                href="/Niraj-CV.pdf"
                download="Niraj_Kumar_CV.pdf"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full glass-card glass-card-hover text-slate-200 hover:text-white text-xs sm:text-sm font-medium transition"
              >
                <Download className="w-4 h-4 text-purple-400" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social / Connect Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-2 text-slate-400 font-mono text-xs">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-purple-300 transition"
              >
                <Github className="w-4 h-4 text-slate-300" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-purple-300 transition"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>India</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Robot ONLY (Small image box removed completely) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 via-indigo-500/10 to-transparent rounded-full blur-[110px] pointer-events-none"></div>

            <div className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center select-none pointer-events-auto">
              <Robot3DCanvas
                mood="happy"
                isSpeaking={false}
                className="w-full h-full"
                enableInteraction={true}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
