/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: "#090d16",
        cardBg: "#0f172a",
        primary: "#3b82f6",
        secondary: "#8b5cf6",
        accent: "#06b6d4",
        neonGreen: "#10b981",
        borderSubtle: "rgba(255, 255, 255, 0.08)",
        glass: "rgba(15, 23, 42, 0.75)"
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(59,130,246,0.4))' },
          '100%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(139,92,246,0.8))' },
        }
      }
    },
  },
  plugins: [],
}
