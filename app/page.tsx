"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AgentShowcase } from "@/components/AgentShowcase";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Certificates } from "@/components/Certificates";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { PortfolioAgentWidget } from "@/components/PortfolioAgentWidget";
import { LiquidFluidBackground } from "@/components/LiquidFluidBackground";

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
    <main className="relative min-h-screen bg-[#030712] text-slate-100 overflow-x-hidden selection:bg-amber-400 selection:text-[#030712]">
      {/* 3D Realistic Liquid Fluid & Splashing Droplet Background */}
      <LiquidFluidBackground />

      {/* Subtle blueprint grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none z-0"></div>

      <Navbar />

      <Hero />

      {/* 3D Robot Interactive Agent Showcase Station */}
      <AgentShowcase
        onFilterProjects={handleFilterProjects}
        onHighlightProjects={handleHighlightProjects}
      />

      <About />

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

      {/* Minimalist Verified CV Assistant Widget */}
      <PortfolioAgentWidget
        onFilterProjects={handleFilterProjects}
        onHighlightProjects={handleHighlightProjects}
      />
    </main>
  );
}
