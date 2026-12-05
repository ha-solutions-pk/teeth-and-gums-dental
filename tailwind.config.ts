import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep pine green — the clinic's primary colour (premium, calm,
        // golf-resort feel for DHA Raya; deliberately NOT the previous
        // clinics' petrol, plum, navy or terracotta). Champagne gold
        // accent, ivory background.
        navy: {
          50: "#eef6f1",
          100: "#d7e9dd",
          200: "#b0d3bf",
          300: "#81b598",
          400: "#51956f",
          500: "#2f7a54",
          600: "#226144",
          700: "#1b4d38",
          800: "#163d2d",
          900: "#0e2b23",
          950: "#081d17",
        },
        // Dark champagne gold — the accent (buttons, highlights). Dark
        // enough for white bold text at 4.5:1+.
        accent: {
          DEFAULT: "#8a6d2b",
          dark: "#755d24",
          light: "#f7efdc",
        },
        aqua: "#2f7a54",
        ice: "#faf8f2",
        mist: "#f0ece1",
        gold: "#c9a227",
        ink: "#122019",
        muted: "#4d5f55",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
