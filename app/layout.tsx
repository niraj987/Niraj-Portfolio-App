import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niraj Kumar | AI Engineer & ML Specialist | Data Science & Risk Consultant",
  description:
    "Official portfolio of Niraj Kumar. Computer Science Engineer specializing in Agentic AI (LangGraph, Gemini API), Machine Learning Engineering, Data Science, and Quantitative Risk Consulting.",
  keywords: [
    "Niraj Kumar",
    "AI Engineer",
    "ML Engineer",
    "Data Scientist",
    "Data Analyst",
    "Risk Consultant",
    "Agentic AI",
    "LangGraph",
    "Machine Learning",
    "LightGBM",
    "SHAP",
    "Portfolio",
    "3D Robot Agent"
  ],
  authors: [{ name: "Niraj Kumar" }],
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#030712] text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950 font-sans">
        {children}
      </body>
    </html>
  );
}
