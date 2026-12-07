"use client";

import React, { useState } from "react";
import { ExternalLink, Github, Calendar, CheckCircle2, ArrowUpRight } from "lucide-react";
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

  const categories = [
    "All",
    "Agentic AI & Risk",
    "Machine Learning",
    "Data Science & Analytics",
    "Intelligent Systems"
  ];

  const filteredProjects = portfolioData.projects.filter(
    (p) => currentCategory === "All" || p.category === currentCategory
  );

  const featured = filteredProjects.filter((p) => p.featured);
  const supporting = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[750px] h-[450px] bg-gradient-to-r from-blue-100/50 via-sky-200/40 to-blue-100/40 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects, with the reasoning"
          subtitle="Each entry below states the problem, the design decisions, and what the system actually produces — with a link to the code."
          align="left"
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 ${
                currentCategory === cat
                  ? "bg-blue-700 text-white border border-blue-700 shadow-[0_4px_14px_rgba(37,99,235,0.22)]"
                  : "glass-pill text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured case studies */}
        <div className="space-y-6">
          {featured.map((project, idx) => {
            const isHighlighted = highlightedProjects.includes(project.id);
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className={`rounded-3xl glass-card p-7 sm:p-9 transition-all duration-500 ${
                  isHighlighted
                    ? "border-blue-600/60 ring-2 ring-blue-600/20 shadow-[0_10px_30px_rgba(37,99,235,0.16)]"
                    : ""
                }`}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div className="flex-1 min-w-[240px]">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="px-2.5 py-1 rounded-md bg-blue-600/10 border border-blue-600/25 text-blue-900 font-mono text-[11px] uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                        {project.domain}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      <span className="text-slate-400 font-mono text-sm mr-2">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1 text-xs text-slate-500 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      {project.date}
                    </span>
                    <span>{project.role}</span>
                    <span>{project.duration}</span>
                  </div>
                </div>

                {/* Problem statement */}
                <div className="rounded-2xl bg-[#f7f9fc] border border-slate-900/10 p-5 sm:p-6 mb-6">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 mb-2">
                    The problem
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Approach */}
                  <div className="lg:col-span-7">
                    <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 mb-3">
                      What I built
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <ul className="space-y-3">
                      {project.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Outcome + metrics */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-2xl bg-blue-50/80 border border-blue-600/20 p-5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-800 mb-2">
                        Result
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{project.outcome}</p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl bg-white/70 border border-slate-900/10"
                        >
                          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-mono">
                            {metric.label}
                          </span>
                          <span className="text-sm font-semibold text-slate-900 text-right">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stack + links */}
                <div className="mt-7 pt-5 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/80 border border-slate-900/10 text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full glass-pill text-slate-700 hover:text-slate-900 transition"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source code</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-blue-600/10 border border-blue-600/30 text-blue-900 hover:bg-blue-600/20 transition"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting projects */}
        {supporting.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-sm uppercase tracking-[0.18em] text-slate-500 font-mono">
                More work
              </h3>
              <span className="h-[1px] flex-1 bg-slate-900/10"></span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {supporting.map((project) => {
                const isHighlighted = highlightedProjects.includes(project.id);
                return (
                  <article
                    key={project.id}
                    id={`project-${project.id}`}
                    className={`rounded-2xl glass-card overflow-hidden flex flex-col transition-all duration-500 group ${
                      isHighlighted ? "border-blue-600/60 ring-2 ring-blue-600/20" : ""
                    }`}
                  >
                    {project.image && (
                      <div className="w-full h-40 overflow-hidden border-b border-slate-900/10 relative bg-[#eef2f8]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover opacity-95 group-hover:opacity-100 group-hover:scale-[1.03] transition duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent"></div>
                      </div>
                    )}

                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-blue-800">
                          {project.domain}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">{project.date}</span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 leading-snug mb-2 group-hover:text-blue-800 transition">
                        {project.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed mb-3">
                        {project.description}
                      </p>

                      <div className="rounded-lg bg-[#f7f9fc] border border-slate-900/10 px-3.5 py-2.5 mb-4">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
                          Result
                        </span>
                        <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
                          {project.outcome}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white/80 border border-slate-900/10 text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto pt-3 border-t border-slate-900/10 flex items-center justify-between">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-800 transition"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:text-blue-900 transition"
                          >
                            Live demo
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-[11px] font-mono text-slate-500">{project.role}</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span>Looking for the rest of the code?</span>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:text-blue-900 transition"
          >
            Browse all GitHub repositories
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
