import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1816",
        cream: "#f5f2ed",
        gold: "#c4a77d",
        umber: "#8b7355",
        clay: "#d4a574",
        warm: "#e8e4df"
      },
      boxShadow: {
        zen: "0 16px 40px rgba(26, 24, 22, 0.25)",
        lift: "0 10px 24px rgba(26, 24, 22, 0.18)"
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
