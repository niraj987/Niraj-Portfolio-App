"use client";

import React, { useState } from "react";
import { Bot, TrendingUp, ShieldCheck, BarChart3, ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

const focusIcons = {
  Bot,
  TrendingUp,
  ShieldCheck,
  BarChart3
} as const;

export const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const stats = [
    { label: "Degree", value: "B.Tech CSE", detail: "LPU · CGPA 7.4" },
    { label: "Projects shipped", value: "6", detail: "End-to-end, documented" },
    { label: "DSA in Java", value: "200+", detail: "LeetCode problems solved" },
    { label: "Certifications", value: "7", detail: "Coursera, Udemy, Simplilearn" }
  ];

  const facts = [
    { label: "Based in", value: portfolioData.personal.location },
    { label: "Education", value: "B.Tech CSE, LPU (2023 – 2027)" },
    { label: "Core stack", value: "Python · LangGraph · LightGBM · SQL" },
    { label: "Status", value: "Open to full-time roles & internships" }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Profile"
          title="About me"
          subtitle="What I work on, how I think about it, and the kind of problems I want next."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: portrait + quick facts */}
          <div className="lg:col-span-4 space-y-5">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500 via-sky-500 to-sky-400 opacity-25 group-hover:opacity-40 blur-2xl transition duration-500"></div>
              <div className="relative rounded-3xl glass-card p-3 border border-blue-900/10">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#eef2ea] flex items-center justify-center">
                  {!imgFailed ? (
                    <>
                      <img
                        src="/profile.jpg"
                        alt="Niraj Kumar"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent pointer-events-none"></div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#f0f5ef] via-[#eef4f6] to-[#fbf9f3] text-center p-6">
                      <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-blue-700 font-mono">
                        NK
                      </span>
                      <p className="text-xs text-blue-700 font-mono mt-2">Niraj Kumar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <dl className="rounded-2xl glass-card p-5 space-y-3.5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500 font-mono shrink-0">
                    {fact.label}
                  </dt>
                  <dd className="text-sm text-slate-700 text-right leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: narrative */}
          <div className="lg:col-span-8 space-y-8">
            <p className="text-lg sm:text-xl text-slate-900 leading-relaxed font-medium border-l-2 border-blue-600/50 pl-5">
              {portfolioData.personal.positioning}
            </p>

            <div className="space-y-4 text-base text-slate-600 leading-relaxed">
              {portfolioData.personal.narrative.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl glass-card p-4">
                  <div className="text-xl font-bold text-slate-900 font-mono">{stat.value}</div>
                  <div className="text-[11px] font-semibold text-slate-700 mt-1">{stat.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5 leading-snug">{stat.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="mt-20">
          <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-mono mb-6">
            What I actually do
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioData.personal.focusAreas.map((area) => {
              const Icon = focusIcons[area.icon];
              return (
                <div key={area.title} className="rounded-2xl glass-card p-6 group">
                  <div className="p-2.5 rounded-xl bg-blue-900/[0.04] text-blue-700 w-fit mb-4 group-hover:bg-blue-600/15 transition">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-2 leading-snug">{area.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{area.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Working approach */}
        <div className="mt-20">
          <h3 className="text-xs uppercase tracking-[0.2em] text-slate-500 font-mono mb-6">
            How I work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioData.personal.approach.map((step, idx) => (
              <div key={step.title} className="relative rounded-2xl glass-card p-6">
                <span className="text-[11px] font-mono text-blue-700">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-2 mb-2 flex items-center gap-1.5">
                  {step.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-blue-800 hover:text-blue-900 transition group"
          >
            <span>Read the project write-ups</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
          <span className="text-slate-300">·</span>
          <a
            href="#skills"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition group"
          >
            <span>Technical &amp; soft skills</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
