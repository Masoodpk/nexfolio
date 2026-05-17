import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/templates/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#121417",
        paper: "#f8f6f1",
        clay: "#c56f4f",
        mint: "#8ec5a7",
        cobalt: "#2f5f98"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(18, 20, 23, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
