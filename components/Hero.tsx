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
      {/* Soft cream, sage and sky light */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-blue-200/25 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 translate-x-1/3 -translate-y-1/2 w-[550px] h-[550px] bg-sky-300/25 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-100/30 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Bio & Core Roles */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-800 to-slate-600">
                  Niraj
                </span>{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-sky-600 to-sky-600">
                  Kumar
                </span>
              </h1>

              {/* Roles */}
              <div className="text-lg sm:text-2xl font-semibold flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <span className="text-blue-800">AI Engineer</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-700">ML Engineer</span>
                <span className="text-slate-400">•</span>
                <span className="text-sky-700">Data Scientist</span>
                <span className="text-slate-400">•</span>
                <span className="text-sky-700">Risk Consultant</span>
              </div>
            </div>

            {/* Positioning statement */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mx-auto lg:mx-0 font-normal">
              {portfolioData.personal.positioning}
            </p>

            {/* Availability signal */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 border border-sky-600/20 text-[11px] text-sky-800">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span>Open to AI / ML Engineer, Data Science &amp; Risk roles</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-700 via-sky-700 to-sky-700 hover:from-blue-600 hover:to-sky-600 text-white text-xs sm:text-sm font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:shadow-[0_10px_30px_rgba(37,99,235,0.38)] transition-all hover:scale-[1.02]"
              >
                <span>Explore Work</span>
                <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </a>

              <a
                href="/Niraj-CV.pdf"
                download="Niraj_Kumar_CV.pdf"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full glass-card glass-card-hover text-slate-700 hover:text-blue-900 text-xs sm:text-sm font-medium transition"
              >
                <Download className="w-4 h-4 text-blue-700" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social / Connect Bar */}
            <div className="flex items-center justify-center lg:justify-start gap-5 pt-2 text-slate-500 font-mono text-xs">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-blue-800 transition"
              >
                <Github className="w-4 h-4 text-slate-600" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-300">•</span>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-blue-800 transition"
              >
                <Linkedin className="w-4 h-4 text-sky-700" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-sky-700" />
                <span>India</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Robot */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-200/30 via-sky-200/25 to-transparent rounded-full blur-[110px] pointer-events-none"></div>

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
