import type { MyndState } from "../store/types";

const D = 864e5;
const now = Date.now();

/* Seed data — replace with Supabase hydration later (see README). */
export const seed: MyndState = {
  user: { name: "Mahavir" },
  accounts: [
    { id: "hdfc", name: "HDFC Savings", inst: "HDFC Bank", type: "Bank", opening: 110000 },
    { id: "cash", name: "Cash Wallet", inst: "Cash", type: "Cash", opening: 6400 },
    { id: "icici", name: "ICICI Coral", inst: "ICICI · Credit", type: "Credit Card", opening: 0 },
    { id: "zerodha", name: "Zerodha", inst: "Investments", type: "Investment", opening: 320000 },
  ],
  txns: [
    { id: "t1", kind: "income", amount: 92000, category: "other", merchant: "Salary", account: "hdfc", ts: now - 1 * D },
    { id: "t2", kind: "expense", amount: 480, category: "food", merchant: "Swiggy", account: "hdfc", ts: now - 1 * D },
    { id: "t3", kind: "expense", amount: 260, category: "travel", merchant: "Uber", account: "hdfc", ts: now - 2 * D },
    { id: "t4", kind: "cc", amount: 1299, category: "shopping", merchant: "Amazon", account: "icici", ts: now - 2 * D },
    { id: "t5", kind: "expense", amount: 1800, category: "bills", merchant: "Electricity", account: "hdfc", ts: now - 3 * D },
    { id: "t6", kind: "expense", amount: 649, category: "subscriptions", merchant: "Netflix", account: "hdfc", ts: now - 4 * D },
    { id: "t7", kind: "expense", amount: 540, category: "health", merchant: "Apollo Pharmacy", account: "hdfc", ts: now - 5 * D },
    { id: "t8", kind: "investment", amount: 10000, category: "investments", merchant: "SIP", account: "hdfc", dest: "zerodha", ts: now - 6 * D },
    { id: "t9", kind: "expense", amount: 890, category: "food", merchant: "Zomato", account: "hdfc", ts: now - 7 * D },
    { id: "t10", kind: "expense", amount: 320, category: "review", merchant: "QuickMart", account: "cash", ts: now - 1 * D },
  ],
  payables: [
    { id: "pay1", label: "ICICI Card bill", amount: 8600, due: "Tomorrow", kind: "Credit card", paid: false },
    { id: "pay2", label: "Rent — Landlord", amount: 24000, due: "1 Aug", kind: "Rent", paid: false },
    { id: "pay3", label: "Health insurance", amount: 3200, due: "12 Aug", kind: "Insurance", paid: false },
  ],
  collectables: [
    { id: "col1", person: "Rahul", amount: 2500, note: "Dinner split", due: "This week", done: false },
    { id: "col2", person: "Priya", amount: 2000, note: "Goa cab", due: "No date", done: false },
  ],
  recurring: [
    { id: "u1", label: "Rent", amount: 24000, when: "1st monthly", paused: false },
    { id: "u2", label: "Netflix", amount: 649, when: "15th monthly", paused: false },
    { id: "u3", label: "Gym", amount: 1500, when: "5th monthly", paused: false },
    { id: "u4", label: "Spotify", amount: 119, when: "20th monthly", paused: true },
  ],
  financeGoals: [
    { id: "g1", name: "Emergency Fund", icon: "🛟", saved: 41000, target: 50000, date: "Sep 2026" },
    { id: "g2", name: "Europe Trip", icon: "✈️", saved: 60000, target: 200000, date: "2027" },
    { id: "g3", name: "New Laptop", icon: "💻", saved: 30000, target: 90000, date: null },
  ],
  merchants: { swiggy: "food", zomato: "food", uber: "travel", ola: "travel", amazon: "shopping", netflix: "subscriptions" },
  health: {
    water: { consumed: 2300, goal: 4000 },
    sleep: { hours: 7.25, bedtime: "11:00 PM", wake: "6:30 AM" },
    meals: [
      { key: "breakfast", label: "Breakfast", icon: "🍳", done: true, note: "Oats & fruit" },
      { key: "lunch", label: "Lunch", icon: "🥗", done: false, note: "" },
      { key: "dinner", label: "Dinner", icon: "🍜", done: false, note: "" },
      { key: "snacks", label: "Snacks", icon: "🍎", done: false, note: "" },
    ],
    medicines: [
      { id: "m1", name: "Vitamin D", time: "9:00 AM", icon: "☀️", taken: true },
      { id: "m2", name: "Omega 3", time: "2:00 PM", icon: "🐟", taken: false },
      { id: "m3", name: "Magnesium", time: "10:00 PM", icon: "🌙", taken: false },
    ],
    healthGoals: [
      { id: "gw", name: "Drink 4L water", icon: "💧", linked: "water" },
      { id: "gs", name: "Sleep before 11 PM", icon: "🌙", pct: 80 },
      { id: "gm", name: "Morning stretch", icon: "🧘", pct: 100 },
      { id: "gg", name: "Walk daily", icon: "🚶", pct: 60 },
    ],
    reminders: [
      { id: "r1", label: "Sip water", detail: "Every 30 min · until goal", enabled: true, paused: false },
      { id: "r2", label: "Vitamin D", detail: "Daily · 9:00 AM", enabled: true, paused: false },
      { id: "r3", label: "Wind down", detail: "Daily · 10:30 PM", enabled: true, paused: false },
      { id: "r4", label: "Stretch after work", detail: "Weekdays · 6:00 PM", enabled: false, paused: false },
    ],
  },
  vault: {
    spaces: [
      { id: "s1", name: "Career", icon: "💼", pinned: true },
      { id: "s2", name: "Personal", icon: "👤", pinned: false },
      { id: "s3", name: "Medical", icon: "🩺", pinned: false },
      { id: "s4", name: "Finance", icon: "💰", pinned: false },
      { id: "s5", name: "Travel", icon: "🌍", pinned: false },
      { id: "s6", name: "Ideas", icon: "💡", pinned: false },
    ],
    items: [
      { id: "i1", space: "s1", title: "Resume 2025.pdf", type: "pdf", date: now - 2 * D, tags: ["Important", "Work"], pinned: true },
      { id: "i4", space: "s2", title: "Apartment Agreement.pdf", type: "pdf", date: now - 5 * D, tags: ["Important"], pinned: true },
      { id: "i5", space: "s2", title: "Passport.jpg", type: "image", date: now - 60 * D, tags: ["Important"], pinned: true },
      { id: "i6", space: "s3", title: "Health Insurance.pdf", type: "pdf", date: now - 8 * D, tags: ["Medical"], pinned: false },
      { id: "i8", space: "s5", title: "Goa Itinerary.pdf", type: "pdf", date: now - 3 * D, tags: ["Travel"], pinned: false },
      { id: "i10", space: "s6", title: "Startup Ideas", type: "note", date: now - 1 * D, tags: ["Work"], pinned: false, body: "MYnd — one app to run your life.", checklist: [{ id: "c1", text: "Stitch all pages", done: true }, { id: "c2", text: "Wire Supabase", done: false }] },
    ],
  },
  toto: {
    messages: [{ role: "toto", text: "Hey Mahavir. I'm right here. Tell me anything about your day and I'll take care of the rest." }],
    memory: [
      { icon: "💰", label: "Salary", value: "₹92,000 / month", ts: now },
      { icon: "🏠", label: "Rent", value: "₹24,000 / month", ts: now },
      { icon: "💧", label: "Water goal", value: "3L / day", ts: now },
    ],
  },
  activity: [
    { icon: "💰", t: "Salary credited", when: "2h ago", module: "finance" },
    { icon: "💧", t: "Water goal updated to 3L", when: "5h ago", module: "health" },
    { icon: "📄", t: "Resume uploaded to Career", when: "Yesterday", module: "vault" },
  ],
  pulse: { modules: [], key: 0 },
};
