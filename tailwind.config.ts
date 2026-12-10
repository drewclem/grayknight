import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const navy = "#24385A";
const slate = "#3F5A82";
const gold = "#DDA543";
const cream = "#F5F3EE";
const mist = "#E7E9F1";
const muted = "#5B6474";

export default {
  content: ["./app/**/*.{vue,js,ts}"],
  theme: {
    extend: {
      colors: {
        navy,
        slate,
        gold,
        cream,
        mist,
        muted,
        // Aliases kept so form components shared with gicc-site still work
        primary: navy,
        accent: gold,
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
        display: ['"Source Serif 4"', "Georgia", "serif"],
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
            "--tw-prose-body": muted,
            "--tw-prose-headings": navy,
            "--tw-prose-bold": navy,
            "--tw-prose-links": navy,
            "--tw-prose-bullets": gold,
            "--tw-prose-counters": gold,
            "--tw-prose-quote-borders": gold,
            "h1, h2, h3, h4": { fontFamily: '"Source Serif 4", Georgia, serif', fontWeight: "400" },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
