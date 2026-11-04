"use client";

import React, { useState } from "react";
import {
  FolderGit2,
  ExternalLink,
  Github,
  Calendar,
  CheckCircle2
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SectionHeader } from "./SectionHeader";

interface ProjectsProps {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  highlightedProjects?: string[];
}

export const Projects: React.FC<ProjectsProps> = ({
  selectedCategory = "All",
  onSelectCategory,
  highlightedProjects = [],
}) => {
  const [internalCategory, setInternalCategory] = useState<string>("All");

  const currentCategory = selectedCategory !== "All" ? selectedCategory : internalCategory;

  const handleCategoryChange = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      setInternalCategory(cat);
    }
  };

  const categories = ["All", "Agentic AI & Risk", "Machine Learning", "Data Science & Analytics"];

  const filteredProjects = portfolioData.projects.filter(
    (p) => currentCategory === "All" || p.category === currentCategory
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background ambient lighting with purple and gold */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-gradient-to-r from-purple-900/15 via-blue-900/15 to-amber-900/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Projects &amp; Architectures"
          subtitle="Showcasing autonomous multi-agent systems, explainable machine learning pipelines, and quantitative financial risk intelligence suites."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300 ${
                currentCategory === cat
                  ? "bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                  : "glass-pill text-slate-300 hover:text-white hover:bg-white/[0.08]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isHighlighted = highlightedProjects.includes(project.id);

            return (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className={`rounded-3xl glass-card glass-card-hover p-7 flex flex-col justify-between transition-all duration-500 relative group ${
                  isHighlighted
                    ? "border-amber-400 ring-2 ring-amber-500/40 shadow-[0_0_35px_rgba(251,191,36,0.35)] scale-[1.02]"
                    : ""
                }`}
              >
                <div>
                  {/* Image banner if present */}
                  {project.image && (
                    <div className="w-full h-44 rounded-2xl overflow-hidden mb-5 border border-white/[0.08] relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80"></div>
                    </div>
                  )}

                  {/* Category & Date */}
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="px-3 py-1 rounded-full glass-pill text-amber-300 font-mono text-[11px]">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                      <Calendar className="w-3 h-3 text-purple-400" />
                      {project.date}
                    </span>
                  </div>

                  {/* Title with Gold/Silver hover gradient */}
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition leading-snug mb-3">
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-slate-300/90 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* CV Highlights Bullets */}
                  <div className="space-y-2.5 mb-6">
                    {project.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg glass-pill text-slate-300 font-mono hover:text-amber-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Links (NO "Ask Agent" box!) */}
                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full glass-pill hover:bg-white/[0.1] text-white hover:text-amber-300 transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code Repository</span>
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full bg-purple-600/30 hover:bg-purple-600/50 text-purple-300 border border-purple-500/40 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
