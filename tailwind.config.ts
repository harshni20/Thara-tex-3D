import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      colors: {
        obsidian: "#080808",
        charcoal: "#141210",
        "warm-gold": "#d4b483",
        "warm-beige": "#e8dcc8",
      },
    },
  },
  plugins: [],
}

export default config

