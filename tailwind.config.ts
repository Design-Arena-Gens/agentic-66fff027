import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#5B21B6",
          light: "#C4B5FD",
          dark: "#3C0E8F"
        }
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(circle at 10% 20%, rgba(124,58,237,0.45) 0, transparent 50%), radial-gradient(circle at 90% 30%, rgba(167,139,250,0.35) 0, transparent 55%), radial-gradient(circle at 50% 80%, rgba(6,182,212,0.25) 0, transparent 50%)"
      }
    }
  },
  plugins: []
};

export default config;
