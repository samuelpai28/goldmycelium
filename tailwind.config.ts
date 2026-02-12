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
        primary: {
          50: "#f0f9f4",
          100: "#dcf2e3",
          200: "#bce4ca",
          300: "#8fcea5",
          400: "#5aaf78",
          500: "#36915a",
          600: "#287349",
          700: "#225c3d",
          800: "#1e4a33",
          900: "#1a3d2b",
          950: "#0d2217",
        },
        earth: {
          50: "#faf8f5",
          100: "#f4f0e8",
          200: "#e8dfd0",
          300: "#d9c9b0",
          400: "#c7ae8a",
          500: "#b8966f",
          600: "#a8825c",
          700: "#8c6a4d",
          800: "#745842",
          900: "#604a38",
          950: "#32251c",
        },
      },
    },
  },
  plugins: [],
};
export default config;
