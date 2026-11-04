"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const stats = [
    { label: "B.Tech CSE (LPU)", value: "7.4 CGPA", detail: "Specialization in AI & Data Science" },
    { label: "DSA in Java", value: "200+", detail: "Optimized Algorithmic Solutions" },
    { label: "AI & ML Frameworks", value: "5+", detail: "LangGraph, Gemini, LightGBM, SHAP" },
    { label: "Specializations", value: "7 Certs", detail: "Coursera, Udemy & Simplilearn" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Soft Purple Atmospheric Vignette */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition */}
        <SectionHeader
          title="About Niraj Kumar"
          subtitle="Engineering autonomous multi-agent intelligence, mathematical machine learning models, and quantitative risk consulting architectures."
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait Clean Card with Bright Purple Hover Line */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm group">
              {/* Outer spotlight glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-500 to-cyan-500 opacity-20 group-hover:opacity-75 blur-2xl transition duration-500"></div>

              <div className="relative rounded-3xl glass-card glass-card-hover p-4 border border-white/[0.08] hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.4)] transition-all duration-500">
                
                {/* Photo container (Clean, without the removed text badges, with fallback) */}
                <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
                  {!imgFailed ? (
                    <>
                      <img
                        src="/profile.jpg"
                        alt="Niraj Kumar"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60 pointer-events-none"></div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0d1f] via-[#120f2e] to-[#0a0d1f] text-center p-6">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                        <div className="w-full h-full bg-[#030712] rounded-full flex items-center justify-center">
                          <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-purple-300 font-mono">
                            NK
                          </span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-white mt-4 font-mono">Niraj Kumar</h3>
                      <p className="text-xs text-purple-300 font-mono mt-1">AI &amp; Risk Specialist</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Glass Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              <p>
                I am a Computer Science Engineer specialized in <span className="text-white font-medium">Agentic AI architectures</span>, <span className="text-white font-medium">Machine Learning engineering</span>, <span className="text-white font-medium">quantitative Risk Consulting</span>, and advanced <span className="text-white font-medium">Data Science &amp; Analytics</span>.
              </p>
              <p>
                My engineering portfolio features the <span className="text-purple-300 font-medium">Multi-Agent Credit Risk &amp; Financial Intelligence Suite</span>, coordinating five specialized LangGraph agents to automate borrower verification, fraud detection, and regulatory CCAR stress testing with SHAP mathematical explainability.
              </p>
              <p>
                I also engineered <span className="text-cyan-300 font-medium">Budget Buddy</span>, an autonomous savings agent built with Google Gemini API using autonomous tool chaining and Plan-Act-Observe workflows. Grounded by <span className="text-indigo-300 font-medium">200+ LeetCode DSA problems in Java</span>, I approach complex machine learning and data challenges with deep computational rigor.
              </p>
            </div>

            {/* Metrics Glass Grid with Bright Purple Hover */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className="glass-card glass-card-hover rounded-2xl p-5 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-purple-300 font-mono">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-white mt-1">{s.label}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{s.detail}</div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
