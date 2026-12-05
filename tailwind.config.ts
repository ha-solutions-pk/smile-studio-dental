import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Studio cobalt — the clinic's primary colour. A bold royal blue
        // on warm paper: editorial, gallery-like, "the studio" rather
        // than a clinic. Deliberately NOT the previous clinics' forest
        // green, plum, navy, terracotta, petrol or indigo.
        cobalt: {
          50: "#eef1fe",
          100: "#dce3fd",
          200: "#b9c6fa",
          300: "#8fa3f5",
          400: "#5c78ec",
          500: "#3a55e3",
          600: "#2a44d8",
          700: "#2238b4",
          800: "#1e3195",
          900: "#1b2c77",
          950: "#121d4d",
        },
        // Cobalt — the accent (buttons, highlights), used sparingly.
        accent: {
          DEFAULT: "#2a44d8",
          dark: "#2238b4",
          light: "#e9edfb",
        },
        paper: "#faf7f2",
        tint: "#e9edfb",
        gold: "#c9a227",
        ink: "#191817",
        muted: "#5c564f",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        quote: ['"Fraunces"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
