import type { Config } from "tailwindcss";

/**
 * Sapphire Security — Tailwind config (E3: Cinematic Engineering).
 * Tokens pulled verbatim from DESIGN.md. Do not improvise.
 *
 *   Colors:   DESIGN.md "Color System" — dark/light chapter groups.
 *   Type:     DESIGN.md "Type scale" — fluid clamp() for display headings.
 *   Radius:   DESIGN.md "Border radius scale" — nested bezel radii.
 *   Easing:   house curve cubic-bezier(0.32,0.72,0,1).
 *
 * Cross-check DESIGN.md before any change.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    fontFamily: {
      sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
    },
    fontSize: {
      // Mono labels / eyebrows
      micro: ["10px", { lineHeight: "1.4", letterSpacing: "0.2em", fontWeight: "500" }],
      "label-sm": ["10px", { lineHeight: "1.4", letterSpacing: "0.16em", fontWeight: "500" }],
      label: ["11px", { lineHeight: "1.4", letterSpacing: "0.12em", fontWeight: "500" }],
      // Body & UI
      "body-xs": ["13px", { lineHeight: "1.55", fontWeight: "400" }],
      "body-sm": ["14.5px", { lineHeight: "1.65", fontWeight: "400" }],
      body: ["16px", { lineHeight: "1.65", fontWeight: "400" }],
      "body-lg": ["17px", { lineHeight: "1.7", fontWeight: "400" }],
      "body-xl": ["18px", { lineHeight: "1.65", fontWeight: "400" }],
      // Headings — fluid clamp per DESIGN.md type scale
      "h4": ["21px", { lineHeight: "1.25", fontWeight: "700", letterSpacing: "-0.018em" }],
      "h3": ["30px", { lineHeight: "1.2", fontWeight: "700", letterSpacing: "-0.022em" }],
      "h2": ["clamp(34px, 4.6vw, 60px)", { lineHeight: "1.04", fontWeight: "800", letterSpacing: "-0.035em" }],
      "display": ["clamp(48px, 8vw, 116px)", { lineHeight: "0.96", fontWeight: "800", letterSpacing: "-0.045em" }],
      "display-cta": ["clamp(40px, 6vw, 84px)", { lineHeight: "0.98", fontWeight: "800", letterSpacing: "-0.045em" }],
      // Counter / instrument value
      "counter": ["66px", { lineHeight: "1", fontWeight: "800", letterSpacing: "-0.04em" }],
      "counter-m": ["48px", { lineHeight: "1", fontWeight: "800", letterSpacing: "-0.04em" }],
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      white: "#FFFFFF",
      black: "#000000",
      // Dark chapter
      ink: {
        DEFAULT: "#080B14",
        2: "#0C1120",
      },
      graphite: {
        DEFAULT: "#141A28",
        2: "#1B2333",
      },
      sapphire: "#0B2545",
      // Light chapter
      paper: {
        DEFAULT: "#F6F7F9",
        2: "#FFFFFF",
      },
      fog: "#E5E8EE",
      // Text
      mist: "#8B92A3",
      slate: "#5A6478",
      // Accent
      gold: {
        DEFAULT: "#C9A961",
        bright: "#E2C988",
      },
    },
    borderRadius: {
      none: "0",
      sm: "6px",
      DEFAULT: "12px",
      core: "15px",
      "core-lg": "17px",
      stage: "19px",
      "stage-lg": "21px",
      bezel: "24px",
      "bezel-lg": "26px",
      "bezel-xl": "28px",
      full: "9999px",
    },
    extend: {
      spacing: {
        // Bezel padding + section rhythm values used across E3
        1.75: "7px",
        18: "72px",
        21: "84px",
        33: "130px",
        38: "150px",
        50: "200px",
      },
      maxWidth: {
        content: "1280px",
        reading: "720px",
        prose: "52ch",
      },
      letterSpacing: {
        eyebrow: "0.2em",
        label: "0.16em",
      },
      transitionTimingFunction: {
        house: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
      backdropBlur: {
        nav: "20px",
      },
      keyframes: {
        "ring-pulse": {
          "0%,100%": { transform: "scale(1)", opacity: "0.6" },
          "50%": { transform: "scale(1.18)", opacity: "0" },
        },
        "pulse-travel": {
          "0%": { offsetDistance: "0%", opacity: "0" },
          "7%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { offsetDistance: "100%", opacity: "0" },
        },
        "map-ping": {
          "0%,86%,100%": { opacity: "1" },
          "40%,60%": { opacity: "0.3" },
        },
      },
      animation: {
        "ring-pulse": "ring-pulse 3.4s cubic-bezier(0.32,0.72,0,1) infinite",
        "map-ping": "map-ping 3.6s cubic-bezier(0.32,0.72,0,1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
