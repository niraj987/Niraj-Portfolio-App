"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Download,
  Copy,
  Check,
  Cpu,
  TrendingUp,
  ShieldAlert,
  BarChart3,
  Code2
} from "lucide-react";
import { Robot3DCanvas } from "./Robot3DCanvas";
import { SectionHeader } from "./SectionHeader";
import { processAgentQuery, AgentResponse, AgentAction } from "@/lib/agentEngine";

interface AgentShowcaseProps {
  onFilterProjects?: (category: string) => void;
  onHighlightProjects?: (projectIds: string[]) => void;
}

export const AgentShowcase: React.FC<AgentShowcaseProps> = ({
  onFilterProjects,
  onHighlightProjects,
}) => {
  const [selectedQuestion, setSelectedQuestion] = useState<string>(
    "Tell me about your Multi-Agent Credit Risk suite"
  );
  const [copied, setCopied] = useState(false);

  // Directly give answers in text form
  const [currentResponse, setCurrentResponse] = useState<AgentResponse>(() =>
    processAgentQuery("Tell me about your Multi-Agent Credit Risk suite")
  );

  // Questions list (WITHOUT "What ML models and explainability frameworks do you use?")
  const promptOptions = [
    {
      label: "Multi-Agent Credit Risk Intelligence Suite",
      icon: ShieldAlert,
      query: "Tell me about your Multi-Agent Credit Risk suite"
    },
    {
      label: "Budget Buddy – Gemini AI Autonomous Savings Agent",
      icon: Cpu,
      query: "Tell me about Budget Buddy Gemini AI agent"
    },
    {
      label: "Risk Consulting & Basel III/IV Standards",
      icon: TrendingUp,
      query: "What is your experience in Risk Consulting and Basel standards?"
    },
    {
      label: "Data Science, Statistics & Power BI Analytics",
      icon: BarChart3,
      query: "What is your background in Data Science, EDA and Power BI?"
    },
    {
      label: "200+ LeetCode DSA Problems in Java",
      icon: Code2,
      query: "Tell me about your LeetCode DSA problem solving in Java"
    },
    {
      label: "Employment Availability & Direct Contact",
      icon: Sparkles,
      query: "Are you available for hiring or internships?"
    }
  ];

  const handleSelectQuestion = (queryText: string) => {
    setSelectedQuestion(queryText);
    const result = processAgentQuery(queryText);
    setCurrentResponse(result);

    if (result.highlightProjects && onHighlightProjects) {
      onHighlightProjects(result.highlightProjects);
    }
  };

  const handleActionClick = (action: AgentAction) => {
    if (action.type === "filter-projects" && action.target && onFilterProjects) {
      onFilterProjects(action.target);
      const targetEl = document.querySelector("#projects");
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    } else if (action.type === "scroll" && action.target) {
      const targetEl = document.querySelector(action.target);
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    } else if (action.type === "download-cv") {
      const link = document.createElement("a");
      link.href = "/Niraj-CV.pdf";
      link.download = "Niraj_Kumar_Resume.pdf";
      link.click();
    } else if (action.type === "copy-email" && action.target) {
      navigator.clipboard.writeText(action.target);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="agent-showcase" className="py-24 relative overflow-hidden">
      {/* Background radial blue/purple glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-r from-purple-900/15 via-blue-900/15 to-cyan-900/15 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with smooth transition and NO cluttered box */}
        <SectionHeader
          title="Interactive 3D Portfolio Guide Agent"
          subtitle="A conversational 3D intelligence agent representing Niraj Kumar. Explore his Agentic AI systems, Risk Consulting methodologies, Machine Learning architectures, or background in real time."
        />

        {/* 3D Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: 3D Robot Floating Freely (NO OUTER BOX, NO SOUND ICON, NO VOICE) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full h-[380px] sm:h-[450px] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-purple-500/10 to-transparent rounded-full blur-[100px] pointer-events-none"></div>
              
              <Robot3DCanvas
                mood="happy"
                isSpeaking={false}
                className="w-full h-full"
                enableInteraction={true}
              />
            </div>
          </div>

          {/* Right Column: Question Selection & Direct Text Answer (NO Custom Ask box, NO sound) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Curated Questions List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {promptOptions.map((opt, i) => {
                const Icon = opt.icon;
                const isSelected = selectedQuestion === opt.query;
                return (
                  <button
                    key={i}
                    onClick={() => handleSelectQuestion(opt.query)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl glass-card transition-all duration-300 text-left text-xs font-medium ${
                      isSelected
                        ? "border-cyan-400 bg-white/[0.07] text-white shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                        : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className={`p-2 rounded-xl transition ${isSelected ? "bg-cyan-500/20 text-cyan-300" : "bg-white/[0.04] text-slate-400"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="flex-1 font-medium">{opt.label}</span>
                    <div className="w-5 h-5 rounded-full bg-white/[0.05] flex items-center justify-center">
                      <ArrowRight className={`w-3 h-3 transition ${isSelected ? "text-cyan-300 translate-x-0.5" : "text-slate-500"}`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Direct Answer Terminal in Text Form */}
            <div className="rounded-3xl glass-card p-6 shadow-2xl space-y-4 flex flex-col justify-between border border-white/[0.08]">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">
                      Direct Answer (Verified CV Knowledge)
                    </span>
                  </div>
                  {copied && (
                    <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </span>
                  )}
                </div>

                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
                  {currentResponse.reply}
                </div>
              </div>

              {/* Connected Action Buttons if present */}
              {currentResponse.actions && currentResponse.actions.length > 0 && (
                <div className="pt-3 border-t border-white/[0.07] flex flex-wrap gap-2">
                  {currentResponse.actions.map((act, i) => (
                    <button
                      key={i}
                      onClick={() => handleActionClick(act)}
                      className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full glass-pill hover:bg-white/[0.1] text-cyan-300 border border-cyan-500/30 hover:border-cyan-400 transition font-mono"
                    >
                      {act.type === "filter-projects" && <Sparkles className="w-3 h-3 text-cyan-400" />}
                      {act.type === "download-cv" && <Download className="w-3 h-3 text-cyan-400" />}
                      {act.type === "copy-email" && <Copy className="w-3 h-3 text-cyan-400" />}
                      {act.type === "scroll" && <ArrowRight className="w-3 h-3 text-cyan-400" />}
                      <span>{act.label}</span>
                    </button>
                  ))}
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
