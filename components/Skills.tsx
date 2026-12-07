"use client";

import React, { useState } from "react";
import {
  Code2,
  Bot,
  TrendingUp,
  Wrench,
  Search,
  BarChart3,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { portfolioData, SkillLevel } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";
import { SoftSkillsRail } from "./SoftSkillsRail";

const levelStyles: Record<SkillLevel, string> = {
  Advanced: "bg-blue-50 text-blue-900 border-blue-600/25",
  Proficient: "bg-sky-50 text-sky-900 border-sky-600/25",
  Working: "bg-slate-50 text-slate-600 border-slate-400/25"
};

const levelDot: Record<SkillLevel, string> = {
  Advanced: "bg-blue-600",
  Proficient: "bg-sky-600",
  Working: "bg-slate-400"
};

const levelSteps: Record<SkillLevel, number> = {
  Advanced: 3,
  Proficient: 2,
  Working: 1
};

const LevelMeter: React.FC<{ level: SkillLevel }> = ({ level }) => (
  <span className="flex shrink-0 items-center gap-[3px]" aria-hidden="true">
    {[1, 2, 3].map((step) => (
      <span
        key={step}
        className={`h-[0.72rem] w-[3px] rounded-full ${
          step <= levelSteps[level] ? levelDot[level] : "bg-slate-200"
        }`}
      />
    ))}
  </span>
);

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const getCategoryIcon = (title: string) => {
    if (title.startsWith("Agentic")) return Bot;
    if (title.startsWith("Machine")) return TrendingUp;
    if (title.startsWith("Data")) return BarChart3;
    if (title.startsWith("Core")) return Code2;
    return Wrench;
  };

  const filteredCategories = portfolioData.skillCategories
    .filter((cat) => selectedCategory === "All" || cat.title === selectedCategory)
    .map((cat) => {
      if (!searchQuery.trim()) return cat;
      const filteredSkills = cat.skills.filter((s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...cat, skills: filteredSkills };
    })
    .filter((cat) => cat.skills.length > 0);

  const countByLevel = (level: SkillLevel) =>
    portfolioData.skillCategories.reduce(
      (total, cat) => total + cat.skills.filter((s) => s.level === level).length,
      0
    );

  return (
    <section id="skills" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-sky-200/35 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills & how I use them"
          subtitle="Grouped by domain, each with a stated proficiency level and a pointer to where the capability has actually been applied."
          align="left"
        />

        <div className="mb-12">
          <SoftSkillsRail />
        </div>

        {/* Level legend */}
        <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 rounded-2xl border border-blue-900/10 bg-white/70 px-5 py-3.5">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Proficiency
          </span>
          {(["Advanced", "Proficient", "Working"] as SkillLevel[]).map((level) => (
            <span key={level} className="flex items-center gap-2 text-[0.82rem] text-slate-600">
              <span className={`h-1.5 w-1.5 rounded-full ${levelDot[level]}`} />
              <span className="font-medium text-slate-700">{level}</span>
              <span className="font-mono text-[0.72rem] text-slate-400">
                {countByLevel(level)}
              </span>
            </span>
          ))}
        </div>

        {/* Filters + search */}
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...portfolioData.skillCategories.map((c) => c.title)].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-2 text-[0.78rem] font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? "border border-blue-700 bg-blue-700 text-white shadow-[0_6px_16px_rgba(29,78,216,0.22)]"
                    : "glass-pill text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat === "All" ? "All domains" : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full shrink-0 md:w-64">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search a skill…"
              className="w-full rounded-full border border-blue-900/12 bg-white py-2.5 pl-10 pr-4 text-[0.82rem] text-slate-900 placeholder-slate-400 transition focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Technical skill cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCategories.map((category) => {
            const Icon = getCategoryIcon(category.title);
            return (
              <div
                key={category.title}
                className="glass-card glass-card-hover flex flex-col rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-900/5">
                    <Icon className="h-[1.1rem] w-[1.1rem]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[1.02rem] font-bold leading-snug text-slate-900">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[0.82rem] leading-snug text-slate-500">
                      {category.description}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-blue-900/10 bg-[#f6f8fc] px-2 py-0.5 font-mono text-[0.66rem] text-slate-500">
                    {category.skills.length}
                  </span>
                </div>

                <ul className="mt-5 flex-1 divide-y divide-blue-900/[0.06]">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center gap-3 py-[0.55rem]">
                      <span className="flex-1 text-[0.92rem] leading-snug text-slate-700">
                        {skill.name}
                      </span>
                      {skill.level && (
                        <>
                          <LevelMeter level={skill.level} />
                          <span
                            className={`w-[5.4rem] shrink-0 rounded border px-1.5 py-0.5 text-center text-[0.6rem] font-semibold uppercase tracking-[0.1em] ${levelStyles[skill.level]}`}
                          >
                            {skill.level}
                          </span>
                        </>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="inset-panel mt-5 rounded-xl px-3.5 py-3">
                  <span className="mb-1 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Applied in
                  </span>
                  <p className="text-[0.8rem] leading-relaxed text-slate-600">
                    {category.evidence}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <p className="py-10 text-center text-[0.9rem] text-slate-500">
            No skills match “{searchQuery}”. Try a broader term.
          </p>
        )}

        {/* Soft skills detail */}
        <div id="soft-skills" className="mt-20 border-t border-blue-900/10 pt-14">
          <div className="mb-9 max-w-3xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-sky-600/50" />
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-sky-700">
                Beyond the stack
              </span>
            </div>
            <h3 className="text-[1.7rem] font-bold tracking-tight text-slate-900 sm:text-[2rem]">
              Soft skills, with evidence
            </h3>
            <p className="mt-3 text-[1rem] leading-[1.75] text-slate-600">
              These are the parts of the job that decide whether technical work gets used. Each
              one below is tied to something concrete rather than a claim.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {portfolioData.softSkills.map((skill) => (
              <div key={skill.name} className="glass-card glass-card-hover flex flex-col rounded-3xl p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <CheckCircle2 className="h-[1.05rem] w-[1.05rem] shrink-0 text-sky-600" />
                  <h4 className="text-[1rem] font-bold leading-snug text-slate-900">
                    {skill.name}
                  </h4>
                </div>
                <p className="text-[0.92rem] leading-[1.7] text-slate-600">{skill.description}</p>

                <div className="mt-auto pt-4">
                  <div className="inset-panel rounded-xl px-3.5 py-3">
                    <span className="mb-1 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Where it shows
                    </span>
                    <p className="text-[0.84rem] leading-relaxed text-slate-600">{skill.evidence}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 text-[0.82rem] font-semibold text-blue-800 transition hover:text-blue-900"
            >
              <span>See these in practice</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
