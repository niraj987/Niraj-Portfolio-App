"use client";

import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  align = "center",
  className = "mb-14",
}) => {
  return (
    <div
      className={`relative group transition-all duration-700 ${
        align === "center" ? "text-center max-w-3xl mx-auto" : "text-left max-w-3xl"
      } ${className}`}
    >
      {/* Decorative hairline with subtle purple glow */}
      <div
        className={`flex items-center gap-2 mb-3.5 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="text-[10px] font-mono text-purple-400/70 tracking-widest uppercase transition-opacity duration-300 group-hover:text-purple-300">
          • • •
        </span>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
        <span className="text-[10px] font-mono text-purple-400/70 tracking-widest uppercase transition-opacity duration-300 group-hover:text-purple-300">
          • • •
        </span>
      </div>

      {/* Main Title with Silver, White, and Purple Gradient Transition */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-purple-200 transition-all duration-500 group-hover:from-white group-hover:via-purple-200 group-hover:to-cyan-200">
        {title}
      </h2>

      {/* Optional Subtitle with Slate/Silver text */}
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-2xl mx-auto transition-colors duration-300 group-hover:text-slate-100 font-normal">
          {subtitle}
        </p>
      )}

      {/* Bottom glowing hairline with purple gradient */}
      <div
        className={`mt-4 h-[1px] bg-gradient-to-r from-transparent via-purple-500/40 to-transparent max-w-xs transition-all duration-500 group-hover:max-w-md group-hover:via-purple-400/60 ${
          align === "center" ? "mx-auto" : ""
        }`}
      ></div>
    </div>
  );
};
