"use client";

import React from "react";
import { Calendar, FolderGit2, Layers, Wrench, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

const groupIcon = (label: string) => {
  const key = label.toLowerCase();
  if (key.startsWith("selected") || key.startsWith("project")) return FolderGit2;
  if (key.startsWith("competen")) return Layers;
  if (key.startsWith("tool")) return Wrench;
  return GraduationCap;
};

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute top-1/4 -left-24 h-[420px] w-[420px] rounded-full bg-sky-200/35 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Practice record"
          title="Experience & training"
          subtitle="Where the analytics work comes from: the projects that applied it, the methods used, the tooling, and the formal training behind them."
          align="left"
        />

        <div className="space-y-6">
          {portfolioData.experience.map((entry) => (
            <article key={entry.id} className="glass-card overflow-hidden rounded-[1.75rem]">
              <div className="grid lg:grid-cols-[0.85fr_1.55fr]">
                {/* Left: the domain and framing */}
                <div className="border-b border-blue-900/10 bg-[#f7f9fd] p-7 sm:p-9 lg:border-b-0 lg:border-r">
                  <span className="eyebrow">Domain</span>
                  <h3 className="mt-3 text-[1.55rem] font-bold leading-tight text-slate-900">
                    {entry.title}
                  </h3>
                  <p className="mt-2.5 text-[0.94rem] leading-relaxed text-slate-600">
                    {entry.subtitle}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-900/12 bg-white px-3.5 py-1.5 text-[0.8rem] font-medium text-slate-600">
                    <Calendar className="h-3.5 w-3.5 text-blue-700" />
                    {entry.period}
                  </div>

                  <p className="mt-6 border-l-2 border-blue-600/40 pl-4 text-[0.94rem] leading-[1.75] text-slate-600">
                    {entry.intro}
                  </p>
                </div>

                {/* Right: the record itself */}
                <div className="grid gap-x-10 gap-y-7 p-7 sm:grid-cols-2 sm:p-9">
                  {entry.groups.map((group) => {
                    const Icon = groupIcon(group.label);
                    return (
                      <div key={group.label}>
                        <div className="mb-3 flex items-center gap-2">
                          <Icon className="h-4 w-4 text-blue-700" />
                          <h4 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                            {group.label}
                          </h4>
                        </div>

                        {group.label.toLowerCase() === "tools" ? (
                          <div className="flex flex-wrap gap-1.5">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-md border border-blue-900/10 bg-[#f6f8fc] px-2.5 py-1 text-[0.78rem] font-medium text-slate-600"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <ul className="space-y-2.5">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2.5 text-[0.92rem] leading-[1.65] text-slate-700"
                              >
                                <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
