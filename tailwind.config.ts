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
          bg: "rgb(var(--brand-bg) / <alpha-value>)",
          section: "rgb(var(--brand-section) / <alpha-value>)",
          "section-alt": "rgb(var(--brand-section-alt) / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          "surface-elevated": "rgb(var(--brand-surface-elevated) / <alpha-value>)",
          input: "rgb(var(--brand-input) / <alpha-value>)",
          accent: "rgb(var(--brand-accent) / <alpha-value>)",
          "accent-btn": "rgb(var(--brand-accent-btn) / <alpha-value>)",
          "accent-hover": "rgb(var(--brand-accent-hover) / <alpha-value>)",
          "accent-soft": "rgb(var(--brand-accent-soft) / <alpha-value>)",
          text: "rgb(var(--brand-text) / <alpha-value>)",
          "text-secondary": "rgb(var(--brand-text-secondary) / <alpha-value>)",
          muted: "rgb(var(--brand-muted) / <alpha-value>)",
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
