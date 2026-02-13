import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        primary: "#f5d547",
        green: "#1a5d1a",
        red: "#c41e3a",
        cream: "#f5f0e1",
        blue: "#1e3a5f"
      },
      boxShadow: {
        zen: "0 16px 40px rgba(10, 10, 10, 0.35)",
        lift: "0 10px 24px rgba(10, 10, 10, 0.25)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
