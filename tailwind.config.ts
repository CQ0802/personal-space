import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#fafafa",
        ink: "#0a0a0a",
        subtle: "#737373",
        line: "#e5e5e5",
        /** 低饱和强调色（蓝灰） */
        accent: "#5c6b7a",
      },
      fontFamily: {
        sans: [
          "var(--font-sans-latin)",
          "var(--font-sans-cjk)",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-sans-latin)",
          "var(--font-sans-cjk)",
          "system-ui",
          "sans-serif",
        ],
      },
      animation: {
        "fade-up": "fadeUp 0.85s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
