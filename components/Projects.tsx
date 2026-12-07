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
    ...Array.from(new Set(portfolioData.projects.map((p) => p.category))),
  ];

  const filteredProjects = portfolioData.projects.filter(
    (p) => currentCategory === "All" || p.category === currentCategory
  );

  const featured = filteredProjects.filter((p) => p.featured);
  const supporting = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects, with the reasoning"
          subtitle="Each case study states the decision the system supports, the design choices behind it, and what it actually produces — with a link to the code."
          align="left"
        />

        {/* Filter tabs */}
        <div className="mb-12 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-[0.8rem] font-semibold transition-all duration-300 ${
                currentCategory === cat
                  ? "border border-blue-700 bg-blue-700 text-white shadow-[0_6px_18px_rgba(29,78,216,0.24)]"
                  : "glass-pill text-slate-600 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured case studies */}
        <div className="space-y-8">
          {featured.map((project, idx) => {
            const isHighlighted = highlightedProjects.includes(project.id);
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className={`glass-card overflow-hidden rounded-[1.75rem] ${
                  isHighlighted
                    ? "border-blue-600/50 shadow-[0_28px_60px_-32px_rgba(29,78,216,0.65)]"
                    : ""
                }`}
              >
                {/* Banner */}
                <div className="relative h-[230px] bg-[#e8eef7] sm:h-[290px] lg:h-[330px]">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={`${project.title} — interface preview`}
                      className="h-full w-full object-cover object-center"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071528]/90 via-[#071528]/35 to-[#071528]/5" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 sm:p-6">
                    <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span className="font-mono text-[0.68rem] text-white/65">
                      Case study {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <dl className="absolute inset-x-0 bottom-0 grid grid-cols-3 divide-x divide-white/15 border-t border-white/20 bg-[#071528]/85 backdrop-blur-sm">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="px-4 py-3 sm:px-6">
                        <dt className="text-[0.62rem] uppercase tracking-[0.13em] text-white/60">
                          {metric.label}
                        </dt>
                        <dd className="mt-1 text-[0.82rem] font-semibold leading-snug text-white">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Body */}
                <div className="grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
                  <div>
                    <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {project.domain}
                    </span>

                    <h3 className="mt-2.5 text-[1.45rem] font-bold leading-[1.25] text-slate-900 sm:text-[1.68rem]">
                      {project.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.8rem] text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-blue-600" />
                        {project.date}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span>{project.role}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" />
                      <span>{project.duration}</span>
                    </div>

                    <div className="mt-6 rounded-r-xl border-l-2 border-blue-600/70 bg-[#f5f8fd] px-5 py-4">
                      <div className="mb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        The problem
                      </div>
                      <p className="text-[0.94rem] leading-[1.72] text-slate-700">
                        {project.problem}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        What I built
                      </div>
                      <p className="text-[0.94rem] leading-[1.72] text-slate-700">
                        {project.description}
                      </p>
                      <ul className="mt-4 space-y-2.5">
                        {project.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-[0.92rem] leading-[1.65] text-slate-600"
                          >
                            <CheckCircle2 className="mt-[0.2rem] h-4 w-4 shrink-0 text-blue-600" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="rounded-xl border border-blue-600/15 bg-blue-50/60 px-5 py-4">
                      <div className="mb-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-blue-800">
                        Result
                      </div>
                      <p className="text-[0.92rem] leading-[1.72] text-slate-700">
                        {project.outcome}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-slate-500">
                        Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-blue-900/10 bg-[#f6f8fc] px-2.5 py-1 text-[0.72rem] font-medium text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-blue-900/10 pt-5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.78rem] font-semibold text-slate-700 transition hover:text-slate-900"
                      >
                        <Github className="h-4 w-4" />
                        <span>Source code</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-4 py-2 text-[0.78rem] font-semibold text-white shadow-[0_6px_16px_rgba(29,78,216,0.28)] transition hover:bg-blue-800"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Supporting projects */}
        {supporting.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex items-center gap-3">
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
                More work
              </h3>
              <span className="h-[1px] flex-1 bg-blue-900/10" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {supporting.map((project) => {
                const isHighlighted = highlightedProjects.includes(project.id);
                return (
                  <article
                    key={project.id}
                    id={`project-${project.id}`}
                    className={`group flex flex-col overflow-hidden rounded-3xl glass-card glass-card-hover ${
                      isHighlighted ? "border-blue-600/50 ring-2 ring-blue-600/15" : ""
                    }`}
                  >
                    <div className="relative h-44 overflow-hidden bg-[#e8eef7]">
                      {project.image && (
                        <img
                          src={project.image}
                          alt={`${project.title} — visual preview`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071528]/80 via-[#071528]/15 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/90">
                          {project.category}
                        </span>
                        <span className="font-mono text-[0.68rem] text-white/75">
                          {project.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <span className="mb-2 truncate text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                        {project.domain}
                      </span>

                      <h4 className="text-[1.06rem] font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-900">
                        {project.title}
                      </h4>
                      <p className="mt-2.5 text-[0.9rem] leading-[1.65] text-slate-600">
                        {project.description}
                      </p>

                      <div className="inset-panel mt-4 rounded-lg px-3.5 py-2.5">
                        <span className="mb-1 block text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Result
                        </span>
                        <p className="text-[0.86rem] leading-[1.6] text-slate-700">
                          {project.outcome}
                        </p>
                      </div>

                      <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-blue-900/10 bg-[#f6f8fc] px-2 py-0.5 text-[0.7rem] text-slate-600"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 4 && (
                          <span className="self-center text-[0.7rem] text-slate-400">
                            +{project.techStack.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-blue-900/10 pt-4">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-slate-700 transition hover:text-blue-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-blue-800 transition hover:text-blue-900"
                          >
                            Live demo
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-[0.72rem] text-slate-500">{project.role}</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-12 flex flex-wrap items-center gap-3 text-[0.92rem] text-slate-600">
          <span>Looking for the rest of the code?</span>
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-800 transition hover:text-blue-900"
          >
            Browse all GitHub repositories
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
