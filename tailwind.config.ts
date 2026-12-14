import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "./shared/**/*.ts"],
  theme: {
    extend: {
      colors: {
        obsidian: "#12111b",
        cosmos: "#11111d",
        cosmosAlt: "#171728",
        starlight: "#e0def3",
        lavender: "#b6b5ce",
        orbit: "#28253e",
        orbitStrong: "#413a63",
        plum: "#563282",
        plumHover: "#45276a",
        wisteria: "#c7a8ff",
        sapphire: "#9ab4e8",
        gold: "#dfc278",
        crimson: "#f08ba8"
      },
      fontFamily: {
        display: ['"Space Mono"', "monospace"],
        sans: ['"Space Grotesk Variable"', "system-ui", "-apple-system", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
