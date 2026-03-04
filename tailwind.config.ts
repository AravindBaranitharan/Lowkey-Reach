import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0B0D",
        surface1: "#121217",
        surface2: "#17171D",
        surface3: "#1D1D24",
        border: "#2A2A33",
        primary: "#F2EDE3",
        secondary: "#B8B1A2",
        muted: "#8F8778",
        gold: "#C8A46B",
        "gold-dim": "#A38550",
        blue: "#7EA0FF",
        "blue-dim": "#5A7ACC",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Manrope", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(48px, 7vw, 88px)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        section: ["clamp(30px, 4vw, 52px)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        "body-lg": ["18px", { lineHeight: "1.7" }],
        body: ["16px", { lineHeight: "1.7" }],
      },
      maxWidth: {
        container: "1240px",
        prose: "62ch",
      },
      borderRadius: {
        card: "20px",
      },
      boxShadow: {
        luxury: "0 8px 32px -4px rgba(0,0,0,0.5), 0 2px 8px -2px rgba(0,0,0,0.3)",
        "luxury-lg": "0 16px 48px -8px rgba(0,0,0,0.62), 0 4px 12px -4px rgba(0,0,0,0.42)",
        "gold-glow": "0 0 40px -8px rgba(200,164,107,0.15), 0 0 80px -16px rgba(200,164,107,0.08)",
        "card-hover": "0 14px 42px -8px rgba(0,0,0,0.58), 0 4px 16px -4px rgba(0,0,0,0.36)",
      },
      spacing: {
        "section-y": "clamp(56px, 7vw, 96px)",
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
