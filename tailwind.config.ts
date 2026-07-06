import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05050b",
          900: "#0a0a14",
          800: "#0f0f1e",
          700: "#161629",
        },
        accent: {
          blue: "#3b82f6",
          purple: "#8b5cf6",
          cyan: "#22d3ee",
        },
        ink: {
          100: "#f1f2fb",
          300: "#c3c6de",
          500: "#8b8fb3",
          700: "#5a5d7a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
        "grad-radial": "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.18), transparent 60%)",
        "grad-mesh": "radial-gradient(at 20% 20%, rgba(59,130,246,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(139,92,246,0.15) 0px, transparent 50%), radial-gradient(at 0% 80%, rgba(34,211,238,0.1) 0px, transparent 50%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(139,92,246,0.25)",
        "glow-sm": "0 0 20px rgba(59,130,246,0.2)",
        glass: "0 8px 32px 0 rgba(0,0,0,0.36)",
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
