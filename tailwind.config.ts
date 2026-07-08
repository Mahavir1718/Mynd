import type { Config } from "tailwindcss";

/** MYnd design tokens — the single source of truth for the visual language.
 *  Dark-only, purple accent, glass. Mirror of src/lib/tokens.ts for JS usage. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0710",
        ink: "#F4F2F8",
        sub: "rgba(244,242,248,0.58)",
        faint: "rgba(244,242,248,0.34)",
        line: "rgba(255,255,255,0.09)",
        purple: { DEFAULT: "#8B5CF6", soft: "#A78BFA" },
        ok: "#4ADE80",
        warn: "#FBBF24",
        bad: "#FB7185",
        info: "#38BDF8",
      },
      fontFamily: {
        display: ['"Sora"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grad-purple": "linear-gradient(135deg,#8B5CF6 0%,#6D5CE0 52%,#7C3AED 100%)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        breathe: { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.035)" } },
        blink: { "0%,92%,100%": { transform: "scaleY(1)" }, "96%": { transform: "scaleY(0.08)" } },
        glowp: { "0%,100%": { opacity: "0.5" }, "50%": { opacity: "0.85" } },
        wave: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: {
        rise: "rise .5s cubic-bezier(.2,.7,.2,1) both",
        breathe: "breathe 5s ease-in-out infinite",
        blink: "blink 5s infinite",
        glowp: "glowp 7s ease-in-out infinite",
        wave: "wave 6s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
