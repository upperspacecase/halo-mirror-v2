import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./remotion/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F2ECE3",
        cream: "#EBE3D6",
        ink: "#161310",
        ember: "#C8482B",
        emberDeep: "#A23A20",
        emberSoft: "#E78062",
        muted: "#6B6357",
        rule: "#D8CFC0",
      },
      fontFamily: {
        sans: [
          "'Inter Tight'",
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "'Inter Tight'",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "'Instrument Serif'",
          "'Times New Roman'",
          "serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
