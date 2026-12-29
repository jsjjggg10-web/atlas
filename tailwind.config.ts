import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B2B4A",
          50: "#EEF5FB",
          100: "#D9E8F5",
          200: "#B3D1EB",
          300: "#7FB3DC",
          400: "#3D8BC7",
          500: "#1A6BA8",
          600: "#124F7D",
          700: "#0E3D60",
          800: "#0B2B4A",
          900: "#071D33",
        },
        turquoise: {
          DEFAULT: "#14B8A6",
          50: "#F0FDFA",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
          700: "#0F766E",
          800: "#115E59",
          900: "#134E4A",
        },
        gold: "#F59E0B",
      },
      fontFamily: {
        cairo: ["Cairo", "Tajawal", "Segoe UI", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(11, 43, 74, 0.12)",
        card: "0 4px 24px -4px rgba(11, 43, 74, 0.10)",
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(ellipse at top left, rgba(20,184,166,0.18), transparent 50%), radial-gradient(ellipse at bottom right, rgba(26,107,168,0.25), transparent 55%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
