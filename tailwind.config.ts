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
        "canvas-white": "#ffffff",
        "midnight-charcoal": "#292d34",
        "dark-onyx": "#202023",
        "ash-gray": "#e8e8e8",
        "smoke-gray": "#b3b3b3",
        "hint-of-sky": "#e9ebf0",
        "shadow-tint-blue": "#edf6fd",
        "deep-violet": "#7b68ee",
        "electric-blue": "#0091ff",
        "rich-plum": "#514b81",
        "vivid-purple": "#6647f0",
        "deep-space-charcoal": "#090c1d",
        "warm-fade-gradient": "#ff5b36"
      },
      fontFamily: {
        "plus-jakarta-sans": ["var(--font-plus-jakarta-sans)", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        inter: ["var(--font-inter)", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        "sometype-mono": ["var(--font-sometype-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"]
      },
      boxShadow: {
        subtle: "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
        xl: "rgba(255, 255, 255, 0.08) 0px -32px 64px 0px inset",
        "subtle-2": "rgba(18, 43, 165, 0.04) 0px 1px 1px -0.5px, rgba(18, 43, 165, 0.04) 0px 3px 3px -1.5px, rgba(18, 43, 165, 0.04) 0px 6px 6px -3px, rgba(18, 43, 165, 0.04) 0px 12px 12px -6px",
        sm: "rgba(13, 21, 48, 0.04) 0px 4px 4px 0px",
        "xl-2": "rgba(255, 255, 255, 0.08) 0px -32px 64px 0px inset"
      },
      borderRadius: {
        lg: "9px",
        xl: "12px",
        "2xl": "16px",
        "2xl-2": "20px",
        "3xl": "24px",
        "3xl-2": "28px",
        "3xl-3": "32px",
        "3xl-4": "39px",
        "3xl-5": "45px",
        full: "54px",
        "full-2": "653px"
      }
    }
  },
  plugins: []
};

export default config;
