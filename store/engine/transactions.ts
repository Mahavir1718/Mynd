import type { Account, Txn } from "../types";

/* =============================================================================
   Central transaction engine.
   RULE: money never disappears; balances are DERIVED, never stored or edited.
   Every financial number in the app comes from replaying transactions over
   each account's opening balance.
============================================================================= */

export function deriveBalances(accounts: Account[], txns: Txn[]): Record<string, number> {
  const b: Record<string, number> = {};
  accounts.forEach((a) => (b[a.id] = a.opening));
  for (const t of txns) {
    switch (t.kind) {
      case "income": b[t.account] += t.amount; break;
      case "expense": b[t.account] -= t.amount; break;
      case "cc": b[t.account] += t.amount; break; // credit-card outstanding grows
      case "transfer":
      case "investment":
        b[t.account] -= t.amount;
        if (t.dest) b[t.dest] += t.amount;
        break;
    }
  }
  return b;
}

export function netWorth(accounts: Account[], balances: Record<string, number>): number {
  const assets = accounts.filter((a) => a.type !== "Credit Card").reduce((s, a) => s + balances[a.id], 0);
  const debts = accounts.filter((a) => a.type === "Credit Card").reduce((s, a) => s + balances[a.id], 0);
  return assets - debts; // credit-card outstanding is a liability
}
