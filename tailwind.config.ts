import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#C9A77A",

        neutral: {
          100: "#F2F2F2",
          200: "#DAD9DA",
          300: "#B5B4B5",
          400: "#848385",
          500: "#535254",
          600: "#222023",
          700: "#0A080B",
        },

        accent: {
          soft: "#F2EDE8",
          lavender: "#BFA5D9",
        },
      },

      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};

export default config;