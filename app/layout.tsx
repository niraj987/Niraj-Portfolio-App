import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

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
  themeColor: "#fbf9f3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#fbf9f3] text-slate-700 antialiased selection:bg-blue-200 selection:text-blue-950 font-sans">
        {children}
      </body>
    </html>
  );
}
