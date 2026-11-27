import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        brand: { blue: "#1763C5", "blue-dark": "#114C99", green: "#80D943", "green-dark": "#5FB52A", navy: "#172B4D", light: "#F3F8FF", grey: "#F5F7FA" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(23,43,77,0.04), 0 8px 24px -12px rgba(23,43,77,0.12)",
        lift: "0 2px 4px rgba(23,43,77,0.04), 0 18px 40px -16px rgba(23,99,197,0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
