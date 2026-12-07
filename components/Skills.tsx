"use client";

import React, { useState } from "react";
import {
  Code2,
  Bot,
  TrendingUp,
  Wrench,
  Search,
  BarChart3,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { portfolioData, SkillLevel } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

const levelStyles: Record<SkillLevel, string> = {
  Advanced: "bg-blue-600/10 text-blue-900 border-blue-600/30",
  Proficient: "bg-sky-600/10 text-sky-900 border-sky-600/30",
  Working: "bg-white/70 text-slate-600 border-slate-400/30"
};

const levelDot: Record<SkillLevel, string> = {
  Advanced: "bg-blue-600",
  Proficient: "bg-sky-600",
  Working: "bg-slate-400"
};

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
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-sky-200/40 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Capabilities"
          title={"Skills & how I use them"}
          subtitle="Grouped by domain, with an honest proficiency level and a pointer to where each area has actually been applied."
          align="left"
        />

        {/* Level legend */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 text-[11px] text-slate-600">
          <span className="font-mono uppercase tracking-wider text-slate-500 text-[10px]">
            Proficiency
          </span>
          {(["Advanced", "Proficient", "Working"] as SkillLevel[]).map((level) => (
            <span key={level} className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${levelDot[level]}`}></span>
              {level}
              <span className="text-slate-400 font-mono">({countByLevel(level)})</span>
            </span>
          ))}
        </div>

        {/* Filters + search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1.5">
            {["All", ...portfolioData.skillCategories.map((c) => c.title)].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[11px] font-medium px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-blue-700 text-white border border-blue-700"
                    : "glass-pill text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat === "All" ? "All domains" : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search a skill…"
              className="w-full bg-white/80 border border-blue-900/12 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition"
            />
          </div>
        </div>

        {/* Technical skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCategories.map((category) => {
            const Icon = getCategoryIcon(category.title);
            return (
              <div
                key={category.title}
                className="rounded-2xl glass-card p-6 flex flex-col group"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-blue-900/[0.04] text-blue-700 shrink-0 group-hover:bg-blue-600/15 transition">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{category.title}</h3>
                    <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-1.5 flex-1">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 py-1 border-b border-blue-900/[0.06] last:border-0"
                    >
                      <span className="text-sm text-slate-700 leading-snug">{skill.name}</span>
                      {skill.level && (
                        <span
                          className={`text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded border shrink-0 ${levelStyles[skill.level]}`}
                        >
                          {skill.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3 border-t border-blue-900/10 text-[10px] text-slate-500 leading-relaxed">
                  {category.evidence}
                </div>
              </div>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <p className="text-center text-xs text-slate-500 py-10">
            No skills match “{searchQuery}”. Try a broader term.
          </p>
        )}

        {/* Soft skills */}
        <div id="soft-skills" className="mt-20 pt-14 border-t border-blue-900/10">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-[1px] w-6 bg-sky-600/50"></span>
              <span className="text-[10px] font-mono text-sky-700 tracking-[0.2em] uppercase">
                Beyond the stack
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Soft skills, with evidence
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              These are the parts of the job that decide whether technical work gets used. Each one
              below is tied to something concrete rather than a claim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioData.softSkills.map((skill) => (
              <div key={skill.name} className="rounded-2xl glass-card p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">{skill.name}</h4>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">{skill.description}</p>
                <div className="mt-auto pt-3 border-t border-blue-900/10">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                    Where it shows
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed">{skill.evidence}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-blue-800 hover:text-blue-900 transition group"
            >
              <span>See these in practice</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
