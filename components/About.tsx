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

const Subhead: React.FC<{ index: string; title: string; note: string }> = ({
  index,
  title,
  note
}) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b border-blue-900/10 pb-4">
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-[0.72rem] text-blue-700">{index}</span>
      <h3 className="text-[1.6rem] font-bold tracking-tight text-slate-900 sm:text-[1.85rem]">
        {title}
      </h3>
    </div>
    <p className="max-w-md text-[0.9rem] leading-relaxed text-slate-500">{note}</p>
  </div>
);

export const About: React.FC = () => {
  const [imgFailed, setImgFailed] = useState(false);

  const stats = [
    { label: "Degree", value: "B.Tech CSE", detail: "LPU · CGPA 7.4" },
    { label: "Projects shipped", value: "8", detail: "End-to-end, documented" },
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
    <section id="about" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile"
          title="About me"
          subtitle="What I work on, how I think about it, and the kind of problems I want next."
          align="left"
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: portrait + quick facts */}
          <div className="space-y-5 lg:col-span-4">
            <div className="group relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500 via-sky-500 to-sky-400 opacity-20 blur-2xl transition duration-500 group-hover:opacity-30" />
              <div className="glass-card relative rounded-3xl border border-blue-900/10 p-3">
                <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#eef2ea]">
                  {!imgFailed ? (
                    <>
                      <img
                        src="/profile.jpg"
                        alt="Niraj Kumar"
                        onError={() => setImgFailed(true)}
                        className="h-full w-full object-cover object-center"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f0f5ef] via-[#eef4f6] to-[#fbf9f3] p-6 text-center">
                      <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-blue-700 bg-clip-text font-mono text-3xl font-extrabold text-transparent">
                        NK
                      </span>
                      <p className="mt-2 font-mono text-xs text-blue-700">Niraj Kumar</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <dl className="glass-card space-y-3.5 rounded-2xl p-5">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-slate-500">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-[0.9rem] leading-snug text-slate-700">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: narrative */}
          <div className="space-y-8 lg:col-span-8">
            <p className="border-l-2 border-blue-600/50 pl-5 text-[1.2rem] font-medium leading-[1.6] text-slate-900 sm:text-[1.35rem]">
              {portfolioData.personal.positioning}
            </p>

            <div className="space-y-5 text-[1.02rem] leading-[1.8] text-slate-600">
              {portfolioData.personal.narrative.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-4">
                  <div className="font-mono text-[1.35rem] font-bold leading-none text-slate-900">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[0.8rem] font-semibold text-slate-700">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-[0.72rem] leading-snug text-slate-500">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="mt-20">
          <Subhead
            index="01"
            title="What I actually do"
            note="Four capabilities, and the kind of work each one is used for."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioData.personal.focusAreas.map((area) => {
              const Icon = focusIcons[area.icon];
              return (
                <div key={area.title} className="glass-card glass-card-hover group rounded-2xl p-6">
                  <div className="mb-4 w-fit rounded-xl bg-blue-50 p-2.5 text-blue-700 ring-1 ring-blue-900/5 transition group-hover:bg-blue-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mb-2 text-[1rem] font-bold leading-snug text-slate-900">
                    {area.title}
                  </h4>
                  <p className="text-[0.92rem] leading-[1.7] text-slate-600">{area.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Working approach */}
        <div className="mt-20">
          <Subhead
            index="02"
            title="How I work"
            note="The order I take a problem in, from the decision it supports to the handover."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {portfolioData.personal.approach.map((step, idx) => (
              <div key={step.title} className="glass-card relative rounded-2xl p-6">
                <span className="font-mono text-[0.8rem] font-semibold text-blue-700">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h4 className="mb-2 mt-3 text-[1rem] font-bold leading-snug text-slate-900">
                  {step.title}
                </h4>
                <p className="text-[0.92rem] leading-[1.7] text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-[0.82rem] font-semibold text-blue-800 transition hover:text-blue-900"
          >
            <span>Read the project write-ups</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <span className="text-slate-300">·</span>
          <a
            href="#skills"
            className="group inline-flex items-center gap-2 text-[0.82rem] font-semibold text-slate-500 transition hover:text-slate-800"
          >
            <span>Technical &amp; soft skills</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
