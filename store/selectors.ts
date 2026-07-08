import { useMemo } from "react";
import { useMynd } from "./useMynd";
import { deriveBalances, netWorth } from "./engine/transactions";
import type { Category } from "./types";

const D = 864e5;

/** All derived finance numbers, computed from the transaction engine. */
export function useFinanceDerived() {
  const accounts = useMynd((s) => s.accounts);
  const txns = useMynd((s) => s.txns);
  const payables = useMynd((s) => s.payables);
  const collectables = useMynd((s) => s.collectables);

  return useMemo(() => {
    const balances = deriveBalances(accounts, txns);
    const nw = netWorth(accounts, balances);
    const monthTx = txns.filter((t) => Date.now() - t.ts < 31 * D);
    const spendTx = monthTx.filter((t) => (t.kind === "expense" || t.kind === "cc") && t.category !== "investments");
    const spent = spendTx.reduce((x, t) => x + t.amount, 0);
    const byCat: Partial<Record<Category, number>> = {};
    spendTx.forEach((t) => (byCat[t.category] = (byCat[t.category] || 0) + t.amount));
    const cats = Object.entries(byCat).sort((a, b) => b[1]! - a[1]!) as [Category, number][];
    const income = monthTx.filter((t) => t.kind === "income").reduce((x, t) => x + t.amount, 0);
    const invested = monthTx.filter((t) => t.category === "investments").reduce((x, t) => x + t.amount, 0);
    const surplus = income - spent - invested;
    const toPay = payables.filter((p) => !p.paid).reduce((x, p) => x + p.amount, 0);
    const toCollect = collectables.filter((c) => !c.done).reduce((x, c) => x + c.amount, 0);
    const review = txns.filter((t) => t.category === "review");
    return { balances, netWorth: nw, spent, cats, income, surplus, toPay, toCollect, review };
  }, [accounts, txns, payables, collectables]);
}

/** Health at-a-glance. */
export function useHealthDerived() {
  const health = useMynd((s) => s.health);
  return useMemo(() => {
    const waterPct = Math.min(100, Math.round((health.water.consumed / health.water.goal) * 100));
    const medsLeft = health.medicines.filter((m) => !m.taken && !m.skipped).length;
    const nextMeal = health.meals.find((m) => !m.done) || null;
    return { waterPct, medsLeft, nextMeal };
  }, [health]);
}
