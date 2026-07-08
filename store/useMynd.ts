import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type {
  MyndState, LifeEvent, ModuleName, Category, FileType, Memory,
} from "./types";
import { seed } from "../data/seed";

/* =============================================================================
   The single MYnd store — one shared memory for the whole app.
   Modules never hold their own state; they read from here and dispatch actions.
   applyLifeEvent() is where Toto's intent lands and ripples into every module.
============================================================================= */

let uid = 1000;
const nid = (p: string) => p + ++uid;
const nowLabel = "just now";

interface Actions {
  /* the spine: one utterance → the right mutation across modules */
  applyLifeEvent: (e: LifeEvent) => void;
  pushMessage: (m: MyndState["toto"]["messages"][number]) => void;
  clearPulse: () => void;

  /* finance */
  markPaid: (id: string) => void;
  markCollected: (id: string) => void;
  moveToGoal: (goalId: string, amount: number, name: string) => void;
  categorize: (txnId: string, cat: Category, merchant: string) => void;
  recurringPause: (id: string) => void;
  recurringDelete: (id: string) => void;

  /* health */
  waterAdd: (ml: number) => void;
  medTaken: (id: string) => void;
  medSkip: (id: string) => void;
  mealLog: (key: string) => void;
  reminderToggle: (id: string) => void;
  reminderPause: (id: string) => void;

  /* vault */
  createSpace: (name: string, icon: string) => void;
  pinItem: (id: string) => void;
  renameItem: (id: string, title: string) => void;
  deleteItem: (id: string) => void;
  moveItem: (id: string, space: string) => void;
  addTag: (id: string, tag: string) => void;
  createNote: (space: string) => string;
  updateNote: (id: string, patch: Partial<MyndState["vault"]["items"][number]>) => void;
}

const pulse = (s: MyndState, mods: ModuleName[]) => {
  s.pulse = { modules: mods, key: s.pulse.key + 1 };
};
const logActivity = (s: MyndState, icon: string, t: string, module: ModuleName) => {
  s.activity.unshift({ icon, t, when: nowLabel, module });
  s.activity = s.activity.slice(0, 15);
};
const remember = (s: MyndState, m: Memory) => {
  s.toto.memory.unshift(m);
};

export const useMynd = create<MyndState & Actions>()(
  immer((set, get) => ({
    ...seed,

    /* ---------------------------- the spine --------------------------------- */
    applyLifeEvent: (e) =>
      set((s) => {
        switch (e.kind) {
          case "expense":
          case "income": {
            s.txns.unshift({ id: nid("t"), kind: e.kind, amount: e.amount, category: e.category, merchant: e.merchant, account: e.account, ts: Date.now() });
            if (e.merchant) s.merchants[e.merchant.toLowerCase()] = e.category;
            logActivity(s, e.kind === "income" ? "💰" : "💸", `${e.merchant} · ₹${e.amount}`, "finance");
            pulse(s, ["finance", "home"]);
            break;
          }
          case "sip": {
            const g = s.financeGoals[0];
            if (g) g.saved = Math.max(0, g.saved + Math.max(0, e.delta));
            if (e.memory) remember(s, e.memory);
            pulse(s, ["finance", "home"]);
            break;
          }
          case "water_add": {
            s.health.water.consumed += e.ml;
            logActivity(s, "💧", `Drank ${e.ml}ml water`, "health");
            pulse(s, ["health", "home"]);
            break;
          }
          case "hydration_goal": {
            s.health.water.goal = e.goalL * 1000;
            if (e.memory) remember(s, e.memory);
            logActivity(s, "💧", `Water goal set to ${e.goalL}L`, "health");
            pulse(s, ["health", "home"]);
            break;
          }
          case "sleep_goal": {
            s.health.sleep.bedtime = `${e.time}:00 PM`;
            if (e.memory) remember(s, e.memory);
            pulse(s, ["health", "home"]);
            break;
          }
          case "reminder": {
            s.health.reminders.unshift({ id: nid("r"), label: e.what, detail: `Every ${e.every} min`, enabled: true, paused: false });
            logActivity(s, "⏰", `Reminder: ${e.what}`, "health");
            pulse(s, ["health", "home"]);
            break;
          }
          case "vault_add": {
            let space = s.vault.spaces.find((sp) => sp.name.toLowerCase() === e.space.toLowerCase());
            if (!space) { space = { id: nid("s"), name: e.space, icon: "📁", pinned: false }; s.vault.spaces.push(space); }
            s.vault.items.unshift({ id: nid("i"), space: space.id, title: e.title, type: e.ftype, date: Date.now(), tags: [], pinned: false });
            logActivity(s, "📄", `${e.title} → ${e.space}`, "vault");
            pulse(s, ["vault", "home"]);
            break;
          }
          case "travel": {
            let space = s.vault.spaces.find((sp) => sp.name === "Travel");
            if (!space) { space = { id: nid("s"), name: "Travel", icon: "🌍", pinned: false }; s.vault.spaces.push(space); }
            if (e.memory) remember(s, e.memory);
            logActivity(s, "✈️", `Trip planned${e.place ? ` to ${e.place}` : ""}`, "vault");
            pulse(s, ["vault", "home"]);
            break;
          }
          case "unknown":
          default:
            break;
        }
      }),

    pushMessage: (m) => set((s) => { s.toto.messages.push(m); }),
    clearPulse: () => set((s) => { s.pulse.modules = []; }),

    /* ------------------------------ finance -------------------------------- */
    markPaid: (id) => set((s) => {
      const p = s.payables.find((x) => x.id === id); if (!p) return;
      p.paid = true;
      s.txns.unshift({ id: nid("t"), kind: "expense", amount: p.amount, category: "bills", merchant: p.label, account: "hdfc", ts: Date.now() });
      logActivity(s, "✅", `Paid ${p.label}`, "finance");
    }),
    markCollected: (id) => set((s) => {
      const c = s.collectables.find((x) => x.id === id); if (!c) return;
      c.done = true;
      s.txns.unshift({ id: nid("t"), kind: "income", amount: c.amount, category: "other", merchant: c.person, account: "hdfc", ts: Date.now() });
      logActivity(s, "💰", `Collected from ${c.person}`, "finance");
    }),
    moveToGoal: (goalId, amount, name) => set((s) => {
      const g = s.financeGoals.find((x) => x.id === goalId); if (!g) return;
      g.saved += amount;
      s.txns.unshift({ id: nid("t"), kind: "expense", amount, category: "investments", merchant: "→ " + name, account: "hdfc", ts: Date.now() });
    }),
    categorize: (txnId, cat, merchant) => set((s) => {
      const t = s.txns.find((x) => x.id === txnId); if (t) t.category = cat;
      s.merchants[merchant.toLowerCase()] = cat;
    }),
    recurringPause: (id) => set((s) => { const u = s.recurring.find((x) => x.id === id); if (u) u.paused = !u.paused; }),
    recurringDelete: (id) => set((s) => { s.recurring = s.recurring.filter((x) => x.id !== id); }),

    /* ------------------------------- health -------------------------------- */
    waterAdd: (ml) => set((s) => { s.health.water.consumed += ml; logActivity(s, "💧", `Drank ${ml}ml water`, "health"); }),
    medTaken: (id) => set((s) => { const m = s.health.medicines.find((x) => x.id === id); if (m) { m.taken = true; logActivity(s, m.icon, `${m.name} taken`, "health"); } }),
    medSkip: (id) => set((s) => { const m = s.health.medicines.find((x) => x.id === id); if (m) m.skipped = true; }),
    mealLog: (key) => set((s) => { const m = s.health.meals.find((x) => x.key === key); if (m) { m.done = !m.done; if (m.done) logActivity(s, m.icon, `${m.label} logged`, "health"); } }),
    reminderToggle: (id) => set((s) => { const r = s.health.reminders.find((x) => x.id === id); if (r) r.enabled = !r.enabled; }),
    reminderPause: (id) => set((s) => { const r = s.health.reminders.find((x) => x.id === id); if (r) r.paused = !r.paused; }),

    /* ------------------------------- vault --------------------------------- */
    createSpace: (name, icon) => set((s) => { s.vault.spaces.push({ id: nid("s"), name, icon, pinned: false }); }),
    pinItem: (id) => set((s) => { const i = s.vault.items.find((x) => x.id === id); if (i) i.pinned = !i.pinned; }),
    renameItem: (id, title) => set((s) => { const i = s.vault.items.find((x) => x.id === id); if (i) i.title = title; }),
    deleteItem: (id) => set((s) => { s.vault.items = s.vault.items.filter((x) => x.id !== id); }),
    moveItem: (id, space) => set((s) => { const i = s.vault.items.find((x) => x.id === id); if (i) i.space = space; }),
    addTag: (id, tag) => set((s) => { const i = s.vault.items.find((x) => x.id === id); if (i && !i.tags.includes(tag)) i.tags.push(tag); }),
    createNote: (space) => {
      const id = nid("i");
      set((s) => { s.vault.items.unshift({ id, space, title: "Untitled note", type: "note", date: Date.now(), tags: [], pinned: false, body: "", checklist: [] }); });
      return id;
    },
    updateNote: (id, patch) => set((s) => { const i = s.vault.items.find((x) => x.id === id); if (i) Object.assign(i, patch, { date: Date.now() }); }),
  })),
);
