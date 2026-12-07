"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AgentShowcase } from "@/components/AgentShowcase";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Certificates } from "@/components/Certificates";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortfolioAgentWidget } from "@/components/PortfolioAgentWidget";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [highlightedProjects, setHighlightedProjects] = useState<string[]>([]);

  const handleFilterProjects = (category: string) => {
    setSelectedCategory(category);
    const projSection = document.getElementById("projects");
    if (projSection) {
      projSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHighlightProjects = (projectIds: string[]) => {
    setHighlightedProjects(projectIds);
    setTimeout(() => {
      setHighlightedProjects([]);
    }, 10000);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fbf9f3] text-slate-700 selection:bg-blue-200 selection:text-blue-950">
      {/* Static cream → blue wash. No animation, no bouncing objects. */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#fcfaf4] via-[#f8f7f2] to-[#eef2f8]"></div>
        <div className="absolute -top-48 left-1/4 h-[620px] w-[620px] rounded-full bg-blue-200/35 blur-[150px]"></div>
        <div className="absolute -right-24 top-1/3 h-[520px] w-[520px] rounded-full bg-sky-200/30 blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 h-[520px] w-[600px] rounded-full bg-[#f4ead4]/70 blur-[140px]"></div>
        {/* Faint frosted veil so the whole page reads as glass behind the cards */}
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[3px]"></div>
      </div>

      {/* Faint blueprint grid */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#1e3a5f08_1px,transparent_1px),linear-gradient(to_bottom,#1e3a5f08_1px,transparent_1px)] bg-[size:5rem_5rem]"></div>

      <div className="relative z-10">
        <Navbar />

        <Hero />

        <AgentShowcase
          onFilterProjects={handleFilterProjects}
          onHighlightProjects={handleHighlightProjects}
        />

        <About />

        <Experience />

        <Skills />

        <Projects
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          highlightedProjects={highlightedProjects}
        />

        <Education />

        <Certificates />

        <Achievements />

        <Contact />

        <Footer />

        <PortfolioAgentWidget
          onFilterProjects={handleFilterProjects}
          onHighlightProjects={handleHighlightProjects}
        />
      </div>
    </main>
  );
}
