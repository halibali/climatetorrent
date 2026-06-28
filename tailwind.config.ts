import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211d",
        moss: "#2f6b4f",
        reef: "#0f766e",
        sun: "#f4b740",
        clay: "#cc6b49",
        mist: "#eef7f3",
        paper: "#fbfaf6"
      },
      boxShadow: {
        soft: "0 14px 45px rgba(23, 33, 29, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
