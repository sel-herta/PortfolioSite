import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#08080e",
        cosmos: "#11111d",
        cosmosAlt: "#171728",
        starlight: "#f3f0f8",
        lavender: "#b5afc8",
        orbit: "#28253e",
        orbitStrong: "#413a63",
        plum: "#563282",
        plumHover: "#45276a",
        wisteria: "#c9b8ea",
        sapphire: "#9ab4e8",
        gold: "#dfc278",
        crimson: "#d96b86"
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Karla"', "system-ui", "-apple-system", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
