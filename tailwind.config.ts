import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    screens: {
      xs: "320px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
      ultrawide: "2560px"
    },
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-muted": "var(--surface-muted)",
        text: "var(--text)",
        "text-secondary": "var(--text-secondary)",
        muted: "var(--muted)",
        line: "var(--line)",
        blue: "var(--blue)",
        sky: "var(--sky)",
        azure: "var(--azure)",
        cyan: "var(--cyan)",
        turquoise: "var(--turquoise)",
        teal: "var(--teal)",
        mint: "var(--mint)",
        emerald: "var(--emerald)",
        lime: "var(--lime)",
        yellow: "var(--yellow)",
        amber: "var(--amber)",
        orange: "var(--orange)",
        coral: "var(--coral)",
        rose: "var(--rose)",
        magenta: "var(--magenta)",
        purple: "var(--purple)",
        indigo: "var(--indigo)",
        lavender: "var(--lavender)",
        gold: "var(--gold)"
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      maxWidth: {
        prose: "var(--prose-width)",
        container: "1400px"
      },
      boxShadow: {
        soft: "0 6px 24px rgba(15, 23, 42, 0.07)",
        lift: "0 12px 36px rgba(15, 23, 42, 0.1)",
        color: "0 8px 32px rgba(37, 99, 235, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
