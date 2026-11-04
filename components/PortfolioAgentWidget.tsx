"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles, Download, Copy, Check, MessageSquare, ArrowRight } from "lucide-react";
import { AgentResponse, AgentAction, processAgentQuery } from "@/lib/agentEngine";

interface Message {
  id: string;
  sender: "user" | "agent";
  text: string;
  actions?: AgentAction[];
  timestamp: string;
}

interface PortfolioAgentWidgetProps {
  onFilterProjects?: (category: string) => void;
  onHighlightProjects?: (projectIds: string[]) => void;
}

export const PortfolioAgentWidget: React.FC<PortfolioAgentWidgetProps> = ({
  onFilterProjects,
  onHighlightProjects,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [copied, setCopied] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialMessage: Message = {
    id: "welcome-1",
    sender: "agent",
    text: "Welcome. This query assistant answers strictly from Niraj Kumar's verified CV. You can ask about his Multi-Agent Credit Risk Suite, Gemini AI Savings Agent, 7.4 CGPA at LPU, 200+ LeetCode DSA in Java, Risk Management certifications, or contact availability.",
    actions: [
      { label: "Credit Risk Project", type: "scroll", target: "#project-credit-risk-suite" },
      { label: "Verified Skills", type: "scroll", target: "#skills" },
      { label: "Contact Details", type: "scroll", target: "#contact" }
    ],
    timestamp: "Verified"
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);

  const quickPrompts = [
    "Tell me about your Multi-Agent Credit Risk suite",
    "Tell me about Budget Buddy Gemini AI agent",
    "What are your verified Data Science & ML skills?",
    "What is your education and CGPA at LPU?",
    "Tell me about your 200+ LeetCode Java DSA",
    "Are you available for hire or internships?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendQuery = async (userQuery: string) => {
    if (!userQuery.trim()) return;

    const queryText = userQuery.trim();
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery("");
    setIsThinking(true);

    try {
      let result: AgentResponse;
      try {
        const res = await fetch("/api/agent", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: queryText })
        });
        if (res.ok) {
          result = await res.json();
        } else {
          result = processAgentQuery(queryText);
        }
      } catch {
        result = processAgentQuery(queryText);
      }

      setTimeout(() => {
        setIsThinking(false);
        const agentMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: "agent",
          text: result.reply,
          actions: result.actions,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        };

        setMessages((prev) => [...prev, agentMsg]);

        if (result.highlightProjects && onHighlightProjects) {
          onHighlightProjects(result.highlightProjects);
        }
      }, 400);
    } catch {
      setIsThinking(false);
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
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle CV Assistant"
          className="relative group p-4 rounded-full bg-gradient-to-tr from-purple-700 via-indigo-600 to-cyan-500 text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.8)] hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <div className="relative flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
        </button>
      </div>

      {/* Floating Chat Modal (NO 3D robot, NO sound icon, NO refresh icon, NO cross icon, NO "Niraj AI Guide Online" box) */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 flex flex-col w-[94vw] sm:w-[440px] h-[550px] max-h-[85vh] glass-card rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden transition-all duration-300 border border-white/[0.09]">
          
          {/* Minimalist Header with subtle Close text button only */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                CV Verified Assistant
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-xs font-mono text-slate-400 hover:text-white px-2.5 py-1 rounded-lg glass-pill transition"
            >
              Close
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-slate-800">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed shadow-md ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-none font-medium"
                      : "glass-card text-slate-200 rounded-tl-none whitespace-pre-line border border-white/[0.07]"
                  }`}
                >
                  {msg.text}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                      {msg.actions.map((act, i) => (
                        <button
                          key={i}
                          onClick={() => handleActionClick(act)}
                          className="flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full glass-pill hover:bg-white/[0.1] text-cyan-300 border border-cyan-500/30 transition"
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
                <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">{msg.timestamp}</span>
              </div>
            ))}

            {isThinking && (
              <div className="flex items-center gap-2 text-xs text-slate-400 glass-card px-3 py-2 rounded-2xl rounded-tl-none w-fit">
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                <span className="font-mono text-cyan-300/80">Checking verified CV...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 border-t border-white/[0.08] overflow-x-auto whitespace-nowrap scrollbar-none flex gap-1.5 bg-white/[0.01]">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendQuery(prompt)}
                className="text-[11px] px-3 py-1 rounded-full glass-pill text-slate-300 hover:text-white transition shrink-0 font-mono"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Query Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendQuery(query);
            }}
            className="p-3 border-t border-white/[0.08] flex items-center gap-2 bg-[#030712]/90"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask verified CV question..."
              className="flex-1 glass-card rounded-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition"
            />
            <button
              type="submit"
              disabled={!query.trim() || isThinking}
              aria-label="Send query"
              className="p-2.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition shadow-lg"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
