import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#E2581A",
          50: "#FDF2EB",
          100: "#FAE4D6",
          200: "#F5C9AD",
          300: "#F0AE84",
          400: "#EB935B",
          500: "#E2581A",
          600: "#B84615",
          700: "#8A3410",
          800: "#5C230B",
          900: "#2E1106",
        },
        accent: {
          DEFAULT: "#CF4D2D",
          50: "#F9EBE9",
          100: "#F0D6D1",
          200: "#E1ADA3",
          300: "#D28475",
          400: "#C35B47",
          500: "#CF4D2D",
          600: "#A63D24",
          700: "#7D2E1B",
          800: "#541F12",
          900: "#2B0F09",
        },
        cream: {
          DEFAULT: "#F0EDEA",
          50: "#FFFFFF",
          100: "#F0EDEA",
          200: "#E0DBD6",
          300: "#C9C2BA",
          400: "#B2A99E",
          500: "#9B9082",
        },
        ivory: {
          DEFAULT: "#DAC0A7",
          50: "#F5E6D8",
          100: "#EFDCC9",
          200: "#E5CEB8",
          300: "#DBC0A7",
          400: "#DAC0A7",
          500: "#C4A68A",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
