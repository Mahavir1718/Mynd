/** JS-side mirror of the design tokens for gradients / inline use.
 *  Class-based tokens live in tailwind.config.ts. */
export const tokens = {
  gradPurple: "linear-gradient(135deg,#8B5CF6 0%,#6D5CE0 52%,#7C3AED 100%)",
  waterFill: "linear-gradient(180deg,#4FC3F7,#5B6EF5)",
} as const;

export const inr = (n: number) => "₹" + Math.round(Math.abs(n)).toLocaleString("en-IN");
export const litres = (ml: number) => (ml / 1000).toFixed(ml % 1000 === 0 ? 0 : 1) + "L";
export const ago = (ts: number) => {
  const h = Math.round((Date.now() - ts) / 36e5);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? "yesterday" : `${d}d ago`;
};
