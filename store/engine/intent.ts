import type { LifeEvent, Category, FileType } from "../types";

/* =============================================================================
   Intent engine — the spine of MYnd.
   Natural language ▶ normalized LifeEvent. Rule-based today so the app runs
   offline; this is the ONE place to swap in a real LLM call. As long as the
   returned LifeEvent shape is unchanged, every module keeps working.

   To go live: replace the body with an API call whose system prompt asks for a
   JSON LifeEvent, parse it, and return it. Nothing downstream changes.
============================================================================= */

const CATS: Record<Category, string> = {
  food: "Food", travel: "Travel", shopping: "Shopping", bills: "Bills",
  subscriptions: "Subscriptions", health: "Health", entertainment: "Entertainment",
  investments: "Investments", other: "Other", review: "Needs review",
};
const CATKEYS: Record<string, Category> = {
  grocery: "food", groceries: "food", swiggy: "food", zomato: "food", coffee: "food",
  lunch: "food", dinner: "food", food: "food", uber: "travel", ola: "travel",
  petrol: "travel", fuel: "travel", cab: "travel", amazon: "shopping", clothes: "shopping",
  bill: "bills", electricity: "bills", rent: "bills", medicine: "health", gym: "health",
  netflix: "subscriptions", spotify: "subscriptions",
};
const inr = (n: number) => "₹" + Math.round(Math.abs(n)).toLocaleString("en-IN");

export function parseIntent(
  raw: string,
  ctx: { merchants: Record<string, Category>; defaultSpace?: string },
): LifeEvent {
  const t = raw.toLowerCase().trim();
  const amtStr = t.replace(/,/g, "").match(/(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)/);
  const amount = amtStr ? parseFloat(amtStr[1]) : null;
  const now = () => Date.now();

  const findCat = (): Category | null => {
    for (const k in CATKEYS) if (t.includes(k)) return CATKEYS[k];
    return null;
  };
  const findMerchant = (): string | null => {
    const m = t.match(/(?:at|for|from|to)\s+([a-z][a-z\s]{1,18})/);
    return m ? m[1].trim().replace(/\b\w/g, (c) => c.toUpperCase()) : null;
  };

  // water — add a specific amount
  const ml = t.match(/(\d+)\s*ml/);
  if (/(water|hydrat|drank|drink)/.test(t) && ml) {
    return { kind: "water_add", ml: parseInt(ml[1]), speak: `Logged ${ml[1]}ml. Every sip counts. 💧`, module: "health" };
  }
  // water — set goal
  const lit = t.match(/(\d+(?:\.\d+)?)\s*(l|litre|liter)/);
  if (/(water|hydrat)/.test(t) && lit) {
    const g = parseFloat(lit[1]);
    return { kind: "hydration_goal", goalL: g, speak: `Water goal set to ${g}L a day. I'll nudge you, gently.`, module: "health", memory: { icon: "💧", label: "Water goal", value: `${g}L / day`, ts: now() } };
  }
  // sleep goal
  if (/sleep/.test(t)) {
    const time = (t.match(/(\d{1,2})\s*(am|pm)?/) || [])[1] || "11";
    return { kind: "sleep_goal", time, speak: `Noted — winding down before ${time} PM. No pressure.`, module: "health", memory: { icon: "🛏️", label: "Sleep goal", value: `Before ${time} PM`, ts: now() } };
  }
  // reminder
  if (/remind/.test(t)) {
    const mins = (t.match(/(\d+)\s*min/) || [])[1];
    const what = (t.match(/to\s+(.+)$/) || [])[1] || "your reminder";
    return { kind: "reminder", every: mins ? +mins : 60, what, speak: `Reminder set — every ${mins || 60} min to ${what}.`, module: "health" };
  }
  // sip
  if (/sip/.test(t)) {
    const up = /(increase|raise|bump|more|add)/.test(t);
    const d = amount || 2000;
    return { kind: "sip", delta: up ? d : -d, speak: `${up ? "Bumped" : "Trimmed"} your monthly SIP by ${inr(d)}. Future you says thanks.`, module: "finance", memory: { icon: "📈", label: "Monthly SIP", value: "updated", ts: now() } };
  }
  // travel
  if (/(travel|trip|travelling|flight|vacation|goa)/.test(t)) {
    const place = (t.match(/to\s+([a-z]+)/) || [])[1] || null;
    const nice = place ? place.replace(/\b\w/, (c) => c.toUpperCase()) : null;
    return { kind: "travel", place: nice, speak: `A trip${nice ? " to " + nice : ""} — nice. I've started a Travel space and I'll watch for dates.`, module: "vault", memory: { icon: "✈️", label: "Upcoming trip", value: nice ?? "planned", ts: now() } };
  }
  // vault
  if (/(store|save|keep|note|put)/.test(t)) {
    const sp = (t.match(/(?:inside|in|under|to)\s+([a-z]+)/) || [])[1];
    const space = sp ? sp[0].toUpperCase() + sp.slice(1) : ctx.defaultSpace || "Personal";
    const title = raw.replace(/^(store|save|keep|note|put)\s+/i, "").split(/\s+(inside|in|under|to)\s+/i)[0].trim() || "Note";
    const ftype: FileType = /note|list|idea|thought/.test(t) ? "note" : "pdf";
    return { kind: "vault_add", space, title, ftype, speak: `Saved to your ${space} space. Somewhere you'll actually find it.`, module: "vault" };
  }
  // income
  if (amount && /(received|got|credited|salary|refund)/.test(t)) {
    const from = (t.match(/from\s+([a-z]+)/) || [])[1];
    return { kind: "income", amount, category: "other", merchant: from ? from.replace(/\b\w/, (c) => c.toUpperCase()) : "Income", account: "hdfc", speak: `Logged ${inr(amount)} coming in. Net worth's a little healthier.`, module: "finance" };
  }
  // expense
  if (amount && /(paid|spent|bought|pay|cost|at)/.test(t)) {
    const merchant = findMerchant();
    const remembered = merchant ? ctx.merchants[merchant.toLowerCase()] : undefined;
    const category = findCat() || remembered || "other";
    return {
      kind: "expense", amount, category, merchant: merchant || CATS[category], account: "hdfc",
      speak: `Done — ${inr(amount)} to ${CATS[category]}${merchant ? ` at ${merchant}` : ""}.${remembered ? " (recognised the merchant)" : ""}`,
      module: "finance",
    };
  }

  return { kind: "unknown", speak: `I'd rather get this right than guess — try “I paid ₹320 at Swiggy” or “I drank 500ml water.”`, module: null };
}
