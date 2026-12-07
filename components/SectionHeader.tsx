"use client";

import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: "center" | "left";
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  eyebrow,
  align = "center",
  className = "mb-12"
}) => {
  return (
    <div
      className={`relative ${
        align === "center" ? "text-center max-w-3xl mx-auto" : "text-left max-w-3xl"
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-2.5 mb-3 ${
            align === "center" ? "justify-center" : "justify-start"
          }`}
        >
          <span className="h-[1px] w-6 bg-blue-600/50"></span>
          <span className="text-[10px] font-mono text-blue-700 tracking-[0.2em] uppercase">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3.5 text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
