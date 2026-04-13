import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f4",
          100: "#ffe0e8",
          200: "#ffc3d2",
          300: "#ff97b1",
          400: "#ff6289",
          500: "#ff3b6f",
          600: "#ed1a55",
          700: "#c80f47",
          800: "#a50f41",
          900: "#89113d",
        },
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(255, 59, 111, 0.25)",
      },
    },
  },
  plugins: [],
};
export default config;
