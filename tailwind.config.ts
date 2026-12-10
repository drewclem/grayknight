import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./app/**/*.{vue,js,ts}"],
  theme: {
    extend: {
      colors: {
        primary: "#3E4054",
        accent: "#BBAF7D",
      },
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
        display: ["Din Condensed", "Outfit", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--reka-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--reka-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#3E4054",
            "--tw-prose-headings": "#3E4054",
            "--tw-prose-bold": "#3E4054",
            "--tw-prose-links": "#3E4054",
            "--tw-prose-bullets": "#BBAF7D",
            "--tw-prose-counters": "#BBAF7D",
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
