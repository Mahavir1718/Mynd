/* =============================================================================
   MYnd — domain types
   One shared memory. Every module is a *view* over this state; nothing here is
   owned by a single module. The LifeEvent union is the contract between Toto's
   intent engine and the store — the only way data ever mutates.
============================================================================= */

/* ---------- Finance ---------- */
export type AccountType = "Bank" | "Cash" | "Credit Card" | "Investment";
export interface Account {
  id: string;
  name: string;
  inst: string;
  type: AccountType;
  opening: number; // balances are DERIVED from opening + transactions, never stored
}
export type TxnKind = "expense" | "income" | "transfer" | "investment" | "cc";
export type Category =
  | "food" | "travel" | "shopping" | "bills" | "subscriptions"
  | "health" | "entertainment" | "investments" | "other" | "review";
export interface Txn {
  id: string;
  kind: TxnKind;
  amount: number;
  category: Category;
  merchant: string;
  account: string; // source account id
  dest?: string; // destination for transfer/investment
  ts: number;
}
export interface Payable { id: string; label: string; amount: number; due: string; kind: string; paid: boolean; }
export interface Collectable { id: string; person: string; amount: number; note: string; due: string; done: boolean; }
export interface Recurring { id: string; label: string; amount: number; when: string; paused: boolean; }
export interface FinanceGoal { id: string; name: string; icon: string; saved: number; target: number; date?: string | null; }

/* ---------- Health ---------- */
export interface Meal { key: string; label: string; icon: string; done: boolean; note: string; }
export interface Medicine { id: string; name: string; time: string; icon: string; taken: boolean; skipped?: boolean; }
export interface HealthGoal { id: string; name: string; icon: string; linked?: "water"; pct?: number; }
export interface Reminder { id: string; label: string; detail: string; enabled: boolean; paused: boolean; }

/* ---------- Vault ---------- */
export interface Space { id: string; name: string; icon: string; pinned: boolean; }
export type FileType = "pdf" | "image" | "note" | "doc";
export interface ChecklistItem { id: string; text: string; done: boolean; }
export interface VaultItem {
  id: string; space: string; title: string; type: FileType; date: number;
  tags: string[]; pinned: boolean; body?: string; checklist?: ChecklistItem[];
}

/* ---------- Toto ---------- */
export interface Memory { icon: string; label: string; value: string; ts: number; }
export interface ChatMessage {
  role: "user" | "toto";
  text: string;
  module?: ModuleName;    // which tab lit up (for the ripple chip)
  memory?: string;        // memory label remembered, if any
}
export interface ActivityEntry { icon: string; t: string; when: string; module: ModuleName; }

export type ModuleName = "home" | "finance" | "health" | "vault" | "toto";

/* ---------- the master state ---------- */
export interface MyndState {
  user: { name: string };
  accounts: Account[];
  txns: Txn[];
  payables: Payable[];
  collectables: Collectable[];
  recurring: Recurring[];
  financeGoals: FinanceGoal[];
  merchants: Record<string, Category>; // merchant memory
  health: {
    water: { consumed: number; goal: number }; // ml
    sleep: { hours: number; bedtime: string; wake: string };
    meals: Meal[];
    medicines: Medicine[];
    healthGoals: HealthGoal[];
    reminders: Reminder[];
  };
  vault: { spaces: Space[]; items: VaultItem[] };
  toto: { messages: ChatMessage[]; memory: Memory[] };
  activity: ActivityEntry[]; // cross-module memory timeline (feeds Home)
  pulse: { modules: ModuleName[]; key: number }; // transient cross-module ripple
}

/* =============================================================================
   LifeEvent — the normalized output of parseIntent(). This is the seam where a
   real LLM slots in later: return the same union and nothing downstream changes.
============================================================================= */
export type LifeEvent =
  | { kind: "expense" | "income"; amount: number; category: Category; merchant: string; account: string; speak: string; module: ModuleName; memory?: Memory }
  | { kind: "sip"; delta: number; speak: string; module: ModuleName; memory?: Memory }
  | { kind: "water_add"; ml: number; speak: string; module: ModuleName }
  | { kind: "hydration_goal"; goalL: number; speak: string; module: ModuleName; memory?: Memory }
  | { kind: "sleep_goal"; time: string; speak: string; module: ModuleName; memory?: Memory }
  | { kind: "reminder"; every: number; what: string; speak: string; module: ModuleName }
  | { kind: "vault_add"; space: string; title: string; ftype: FileType; speak: string; module: ModuleName }
  | { kind: "travel"; place: string | null; speak: string; module: ModuleName; memory?: Memory }
  | { kind: "unknown"; speak: string; module: null };
