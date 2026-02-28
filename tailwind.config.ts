import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./store/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  container: {
    center: true,
    padding: {
      DEFAULT: "1rem",
      sm: "1rem",
      lg: "1.5rem",
      xl: "2rem"
    }
  },
  theme: {
    extend: {
      colors: {
        bg: "#F8FAFC",
        text: "#0F172A",
        primary: "#2563EB",
        accent: "#F59E0B",
        success: "#16A34A",
        error: "#DC2626"
      },
      boxShadow: {
        panel: "0 12px 24px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
