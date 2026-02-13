import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#0a0a0a",
        palm: "#2d5a27",
        sage: "#8fbc8f",
        sand: "#f5f5dc",
        glow: "#8fbc8f"
      },
      boxShadow: {
        glow: "0 0 24px rgba(143, 188, 143, 0.35)",
        neon: "0 0 28px rgba(45, 90, 39, 0.35)"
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
