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
        background: "#FAF9F7",
        surface: "#EDE8E0",
        primary: "#191918",
        secondary: "#6B6B65",
        accent: "#DA7756",
        border: "#DDD8CE",
      },
      fontFamily: {
        syne: ["Inter", "sans-serif"],
        dm: ["Inter", "sans-serif"],
        kannada: ["Noto Sans Kannada", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
