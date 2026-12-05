import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#070B1A",
          900: "#070B1A",
          800: "#0D1328",
          700: "#151C38",
          600: "#222B4D",
        },
        brand: {
          50: "#EEF1FF",
          100: "#DDE3FF",
          300: "#93A4FF",
          400: "#6B82FF",
          500: "#3B5BFF",
          600: "#2C47E6",
          700: "#2238BF",
        },
        violet: {
          400: "#9C85FF",
          500: "#7C5CFF",
        },
        muted: "#5B6478",
        line: "#E6E8F0",
        mist: "#F6F7FB",
      },
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgb(7 11 26 / 0.06), 0 12px 32px -12px rgb(7 11 26 / 0.18)",
        lift: "0 2px 4px rgb(7 11 26 / 0.06), 0 24px 48px -16px rgb(7 11 26 / 0.28)",
        glow: "0 0 0 1px rgb(59 91 255 / 0.4), 0 10px 30px -8px rgb(59 91 255 / 0.6)",
        book: "0 40px 80px -20px rgb(0 0 0 / 0.55), 0 18px 30px -12px rgb(0 0 0 / 0.4)",
      },
      borderRadius: {
        card: "20px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "48px 48px" },
        },
        pulseglow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "grid-pan": "grid-pan 12s linear infinite",
        pulseglow: "pulseglow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
