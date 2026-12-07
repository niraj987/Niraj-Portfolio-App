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
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-blue-700">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-[2.05rem] sm:text-[2.45rem] lg:text-[2.9rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-[1.02rem] sm:text-[1.08rem] text-slate-600 leading-[1.7] max-w-2xl mx-auto font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
};
