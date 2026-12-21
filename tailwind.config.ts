import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17372b",
        navy: "#174b36",
        green: "#174b36",
        blue: "#2c6b4c",
        orange: "#ef8a35",
        sky: "#edf5ef",
        mist: "#f7faf8",
        line: "#dce8e0",
        muted: "#5f7167",
      },
      fontFamily: {
        sans: [
          "Noto Sans Arabic",
          "Noto Sans",
          "Segoe UI",
          "Tahoma",
          "sans-serif",
        ],
        display: [
          "Iowan Old Style",
          "Baskerville",
          "Times New Roman",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 75, 54, 0.09)",
        card: "0 8px 26px rgba(23, 75, 54, 0.07)",
      },
      letterSpacing: {
        editorial: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
