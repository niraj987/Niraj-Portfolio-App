"use client";

import React, { useState } from "react";
import {
  Code2,
  Bot,
  TrendingUp,
  Wrench,
  Users,
  Search,
  Sparkles,
  ShieldCheck,
  Cpu
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    "All",
    "Agentic AI & GenAI Technologies",
    "Machine Learning & Risk Consulting",
    "Data Science, EDA & Analytics",
    "Core CS & Algorithmic Foundations",
    "Platforms, Databases & Tools",
    "Professional & Strategic Leadership"
  ];

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case "Agentic AI & GenAI Technologies":
        return Bot;
      case "Machine Learning & Risk Consulting":
        return ShieldCheck;
      case "Data Science, EDA & Analytics":
        return TrendingUp;
      case "Core CS & Algorithmic Foundations":
        return Code2;
      case "Platforms, Databases & Tools":
        return Wrench;
      case "Professional & Strategic Leadership":
        return Users;
      default:
        return Cpu;
    }
  };

  const filteredCategories = portfolioData.skillCategories
    .filter((cat) => selectedCategory === "All" || cat.title === selectedCategory)
    .map((cat) => {
      if (!searchQuery.trim()) return cat;
      const filteredSkills = cat.skills.filter((s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...cat,
        skills: filteredSkills
      };
    })
    .filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Skills &amp; Technology Stack"
          subtitle="Specialized domain expertise spanning autonomous agentic systems, explainable machine learning, risk analytics, and quantitative engineering."
        />

        {/* Category Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-purple-600/25 text-purple-200 border border-purple-500/60 shadow-[0_0_20px_rgba(168,85,247,0.35)]"
                    : "glass-pill text-slate-300 hover:text-white hover:border-purple-500/40"
                }`}
              >
                {cat === "All" ? "All Skills" : cat.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. LangGraph)..."
              className="w-full glass-card rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 transition"
            />
          </div>

        </div>

        {/* Skills Cards Grid with Bright Purple Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => {
            const Icon = getCategoryIcon(category.title);
            return (
              <div
                key={idx}
                className="rounded-3xl glass-card glass-card-hover p-6 flex flex-col justify-between group hover:border-purple-500 hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition-all duration-300"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-2xl bg-white/[0.04] text-purple-400 group-hover:scale-110 group-hover:bg-purple-600/20 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition">
                        {category.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 leading-snug">{category.description}</p>
                    </div>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`text-xs px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-all duration-300 ${
                          skill.highlight
                            ? "bg-purple-500/15 text-purple-200 border border-purple-400/40 shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                            : "glass-pill text-slate-300 hover:text-white hover:border-purple-400/40"
                        }`}
                      >
                        {skill.highlight && <Sparkles className="w-3 h-3 text-purple-400" />}
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>{category.skills.length} competencies</span>
                  <span className="text-purple-400 group-hover:translate-x-1 transition-transform">
                    CV Verified &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
