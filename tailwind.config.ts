import type { Config } from "tailwindcss";

const names = [
  "background", "foreground", "muted", "faint", "card", "card-strong", "border", "line", "skeleton",
  "nav", "control", "track", "nav-idle", "nav-active", "gold", "copper", "sage", "sky", "cream", "banner", "gain", "danger",
];

export default {
  darkMode: "class",
  content: ["./index.html", "./client/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        serif: ['"DM Serif Display"', "Georgia", "serif"],
        mono: ['"Roboto Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ...Object.fromEntries(names.map((name) => [name, `var(--${name})`])),
        ink: "#13110F",
      },
      borderRadius: { card: "14px" },
    },
  },
} satisfies Config;
