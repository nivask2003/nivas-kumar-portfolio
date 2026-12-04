import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#07080C",
          section: "#0B0B0F",
          "section-alt": "#0E0E13",
          surface: "#141418",
          "surface-elevated": "#19191F",
          input: "#131419",
          accent: "#FF6B1A",
          "accent-btn": "#D94E0B",
          "accent-hover": "#EA580C",
          "accent-soft": "#F55E0D",
          text: "#FAFAFA",
          "text-secondary": "#D4D4D8",
          muted: "#A1A1AA",
          border: "rgba(255, 255, 255, 0.08)",
          "border-accent": "rgba(255, 107, 26, 0.38)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "orange-glow": "0 0 36px rgba(255, 107, 26, 0.35)",
        "orange-glow-lg": "0 0 65px rgba(255, 107, 26, 0.45)",
        "card-dark": "0 14px 36px rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 65% 42%, rgba(245, 94, 13, 0.22) 0%, rgba(245, 94, 13, 0.06) 35%, transparent 68%)",
        "section-glow":
          "radial-gradient(ellipse at 50% 0%, rgba(255, 107, 26, 0.07) 0%, transparent 60%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
