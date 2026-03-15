import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        surface: "#f8f5f0",
        primary: "#1a1a1a",
        secondary: "#6b6b6b",
        accent: "#e85d26",
        border: "#e8e2d6",
      },
      fontFamily: {
        syne: ["Plus Jakarta Sans", "sans-serif"],
        dm: ["Plus Jakarta Sans", "sans-serif"],
        kannada: ["Noto Sans Kannada", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
