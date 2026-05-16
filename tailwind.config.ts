import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "gym-red": {
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
          900: "#7F1D1D",
        },
        "gym-orange": {
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
        },
        "gym-gold": {
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
        },
        "gym-dark": {
          950: "#040404",
          900: "#080808",
          800: "#0F0F0F",
          700: "#141414",
          600: "#1A1A1A",
          500: "#222222",
          400: "#2A2A2A",
          300: "#333333",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-bebas)", "Impact", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #040404 0%, #0F0F0F 50%, #1A0505 100%)",
        "red-glow": "radial-gradient(circle, rgba(220,38,38,0.15) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(220, 38, 38, 0.3)" },
          "100%": { boxShadow: "0 0 40px rgba(220, 38, 38, 0.7)" },
        },
      },
      boxShadow: {
        "red-glow": "0 0 30px rgba(220, 38, 38, 0.3)",
        "red-glow-lg": "0 0 60px rgba(220, 38, 38, 0.4)",
        "gold-glow": "0 0 30px rgba(245, 158, 11, 0.3)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
      },
      backdropBlur: {
        xs: "2px",
      },
      screens: {
        "3xl": "1920px",
        "4xl": "2560px",
      },
    },
  },
  plugins: [],
};

export default config;
