/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        card: "var(--card)",
        print: "var(--print)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-3": "var(--ink-3)",
        rule: "var(--rule)",
        signal: "var(--signal)",
        "signal-ink": "var(--signal-ink)",
        hazard: "var(--hazard)",
        "on-swatch": "var(--on-swatch)",
        flare: "var(--flare)",
        steel: "var(--steel)",
        olive: "var(--olive)",
        manila: "var(--manila)",
        concrete: "var(--concrete)",
        run: "var(--run)",
        select: "var(--select)",
      },
      fontFamily: {
        display: ["Handjet", "sans-serif"],
        sans: ['"Host Grotesk"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
        type: ['"Special Elite"', "monospace"],
      },
      boxShadow: {
        paper: "var(--shadow-paper-v)",
        lift: "var(--shadow-lift-v)",
      },
    },
  },
  plugins: [],
}
