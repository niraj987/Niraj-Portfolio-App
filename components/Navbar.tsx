"use client";

import React, { useState, useEffect } from "react";
import { Download, Menu, X, Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#fbf9f3]/90 backdrop-blur-2xl border-b border-blue-900/10 py-3 shadow-[0_6px_20px_rgba(30,58,95,0.06)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-sky-600 to-sky-600 p-[1.5px] shadow-[0_4px_14px_rgba(37,99,235,0.25)] transition-all">
            <div className="w-full h-full bg-[#fdfcf7] rounded-[11px] flex items-center justify-center">
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-sky-700 text-base font-mono">
                NK
              </span>
            </div>
          </div>
          <div>
            <span className="text-slate-900 font-bold tracking-tight text-base sm:text-lg group-hover:text-blue-800 transition-colors">
              Niraj Kumar
            </span>
            <span className="hidden sm:block text-[11px] text-slate-500 -mt-1 tracking-wide font-mono">
              AI Engineer · Data Science · Risk
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[0.72rem] font-semibold text-slate-600 hover:text-blue-800 transition-colors uppercase tracking-[0.1em] relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/Niraj-CV.pdf"
            download="Niraj_Kumar_CV.pdf"
            className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-blue-700 via-sky-700 to-sky-700 hover:from-blue-600 hover:to-sky-600 text-white text-xs font-semibold shadow-[0_4px_16px_rgba(37,99,235,0.25)] transition hover:scale-[1.02]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-blue-900/[0.06] transition"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fbf9f3]/97 border-b border-blue-900/10 px-4 py-4 space-y-3 backdrop-blur-2xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-slate-600 hover:text-blue-800 py-1.5 transition"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-blue-900/10 flex items-center justify-between">
            <a
              href="/Niraj-CV.pdf"
              download="Niraj_Kumar_CV.pdf"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-700 text-white text-xs font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>
            <div className="flex items-center gap-3 text-slate-500">
              <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="hover:text-blue-800">
                <Github className="w-5 h-5" />
              </a>
              <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-800">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
