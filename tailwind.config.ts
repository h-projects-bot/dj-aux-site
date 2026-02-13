import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0a",
        glow: "#39ffb4",
        neon: "#6be7ff",
        ember: "#ff5f6d"
      },
      boxShadow: {
        glow: "0 0 24px rgba(57, 255, 180, 0.35)",
        neon: "0 0 28px rgba(107, 231, 255, 0.35)"
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-30%)" },
          "100%": { transform: "translateY(30%)" }
        },
        flicker: {
          "0%, 100%": { opacity: "0.9" },
          "50%": { opacity: "0.6" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        scan: "scan 6s linear infinite",
        flicker: "flicker 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
