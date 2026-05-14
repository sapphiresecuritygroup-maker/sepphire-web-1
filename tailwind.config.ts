import type { Config } from "tailwindcss";

/**
 * Sapphire Security — Tailwind config.
 * Tokens pulled verbatim from DESIGN.md. Do not improvise.
 *
 *   Spacing scale: 2 4 8 12 16 24 32 48 64 96 128 160 only.
 *   Type scale:    DESIGN.md "Type Scale (Strict — Don't Improvise)".
 *   Colors:        DESIGN.md "Refined Color System".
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
    // Strict spacing scale per DESIGN.md.
    spacing: {
      px: "1px",
      0: "0px",
      0.5: "2px",
      1: "4px",
      2: "8px",
      3: "12px",
      4: "16px",
      6: "24px",
      8: "32px",
      12: "48px",
      16: "64px",
      20: "80px",
      24: "96px",
      32: "128px",
      40: "160px",
      48: "192px",
    },
    fontFamily: {
      sans: ["var(--font-inter)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      // Reserved for Direction C upgrade. Not loaded by default.
      serif: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
    },
    fontSize: {
      // Body & UI
      micro: ["13px", { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "600" }],
      "body-sm": ["15px", { lineHeight: "1.55", fontWeight: "400" }],
      body: ["17px", { lineHeight: "1.65", fontWeight: "400" }],
      "body-lg": ["20px", { lineHeight: "1.6", fontWeight: "400" }],
      // Headings — mobile defaults. Use explicit md: classes for desktop.
      "h4-m": ["18px", { lineHeight: "1.4", fontWeight: "600" }],
      h4: ["22px", { lineHeight: "1.4", fontWeight: "600" }],
      "h3-m": ["22px", { lineHeight: "1.35", fontWeight: "600" }],
      h3: ["32px", { lineHeight: "1.3", fontWeight: "600" }],
      "h2-m": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
      h2: ["56px", { lineHeight: "1.15", fontWeight: "600", letterSpacing: "-0.02em" }],
      "display-m": ["48px", { lineHeight: "1.1", fontWeight: "600", letterSpacing: "-0.02em" }],
      display: ["80px", { lineHeight: "1.05", fontWeight: "600", letterSpacing: "-0.03em" }],
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      white: "#FFFFFF",
      black: "#000000",
      // Foundation (DESIGN.md "Refined Color System")
      ink: {
        DEFAULT: "#0A0E1A",
        deep: "#060F24",
      },
      graphite: "#1C2230",
      slate: "#4A5366",
      mist: "#8B92A3",
      fog: "#E5E8EE",
      paper: "#F7F8FA",
      // Brand
      sapphire: {
        DEFAULT: "#0B2545",
        deep: "#060F24",
      },
      // Accent — used like saffron in a dish. Strictly limited.
      gold: {
        DEFAULT: "#C9A961",
        muted: "#A88B45",
      },
    },
    borderRadius: {
      none: "0",
      DEFAULT: "6px",
      sm: "4px",
      md: "6px",
      lg: "8px",
      xl: "12px",
      full: "9999px",
    },
    extend: {
      maxWidth: {
        content: "1280px",
        reading: "720px",
        prose: "65ch",
      },
      letterSpacing: {
        eyebrow: "0.08em",
      },
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
