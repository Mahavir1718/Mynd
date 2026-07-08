import { useState } from "react";
import { Sparkles, Check, HelpCircle } from "lucide-react";
import { useMynd } from "../../store/useMynd";
import { useFinanceDerived } from "../../store/selectors";
import { Card, Eyebrow, Bar } from "../../components/ui/primitives";
import { inr } from "../../lib/tokens";
import type { Category } from "../../store/types";

const CAT: Record<string, { l: string; c: string }> = {
  food: { l: "Food", c: "#FB923C" }, travel: { l: "Travel", c: "#38BDF8" }, shopping: { l: "Shopping", c: "#F472B6" },
  bills: { l: "Bills", c: "#FBBF24" }, subscriptions: { l: "Subscriptions", c: "#A78BFA" }, health: { l: "Health", c: "#4ADE80" },
  entertainment: { l: "Entertainment", c: "#F87171" }, investments: { l: "Investments", c: "#34D399" }, other: { l: "Other", c: "#94A3B8" }, review: { l: "Needs review", c: "#94A3B8" },
};

export function FinancePage() {
  const accounts = useMynd((s) => s.accounts);
  const txns = useMynd((s) => s.txns);
  const payables = useMynd((s) => s.payables);
  const goals = useMynd((s) => s.financeGoals);
  const markPaid = useMynd((s) => s.markPaid);
  const moveToGoal = useMynd((s) => s.moveToGoal);
  const categorize = useMynd((s) => s.categorize);
  const d = useFinanceDerived();
  const [sug, setSug] = useState(true);

  const reviewCats: Category[] = ["food", "travel", "shopping", "bills", "subscriptions", "health", "other"];

  return (
    <div className="animate-rise px-[18px] pb-5 pt-12">
      <Eyebrow>Finance</Eyebrow>
      <h1 className="mb-1 font-display text-[25px] font-semibold tracking-tight">Where your money is</h1>

      {/* needs review — merchant learning */}
      {d.review.length > 0 && (
        <Card className="mt-3.5 flex items-center gap-2.5 p-[13px]" delay={0}>
          <HelpCircle size={17} className="text-warn" />
          <span className="flex-1 text-[12.5px]">{d.review[0].merchant} needs a category — tap to teach me.</span>
        </Card>
      )}
      {d.review.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {reviewCats.map((c) => (
            <button key={c} onClick={() => categorize(d.review[0].id, c, d.review[0].merchant)} className="rounded-full glass px-3 py-1.5 text-[11.5px]">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-sm align-middle" style={{ background: CAT[c].c }} />{CAT[c].l}
            </button>
          ))}
        </div>
      )}

      {/* accounts */}
      <div className="-mx-[18px] mt-4 flex gap-3 overflow-x-auto px-[18px] pb-1.5">
        {accounts.map((a) => {
          const cc = a.type === "Credit Card";
          return (
            <div key={a.id} className="glass w-[172px] shrink-0 rounded-[20px] p-4" style={cc ? {} : { background: a.id === "hdfc" ? "linear-gradient(135deg,rgba(139,92,246,0.22),rgba(255,255,255,0.03))" : undefined }}>
              <div className="text-[10px] uppercase tracking-wider text-faint">{a.type}</div>
              <div className="mt-3 text-[12.5px] text-sub">{a.name}</div>
              <div className="text-[10.5px] text-faint">{a.inst}</div>
              <div className="mt-1.5 font-display text-[20px] font-semibold" style={{ color: cc ? "#FB7185" : "#F4F2F8" }}>{cc ? "−" : ""}{inr(d.balances[a.id])}</div>
              <div className="mt-0.5 text-[10px] text-faint">{cc ? "outstanding" : "available"}</div>
            </div>
          );
        })}
      </div>

      {/* snapshot */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Snap label="Net worth" val={inr(d.netWorth)} />
        <Snap label="To pay" val={inr(d.toPay)} tone="#FB7185" />
        <Snap label="To collect" val={inr(d.toCollect)} tone="#4ADE80" />
        <Snap label="This month" val={inr(d.spent)} tone="#A78BFA" sub="spent" />
      </div>

      {/* AI insight */}
      <Eyebrow className="mt-6">Toto's read on your money</Eyebrow>
      <Card style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.13),rgba(255,255,255,0.03))" } as any}>
        <div className="flex items-start gap-2.5">
          <Sparkles size={15} className="mt-0.5 text-purple-soft" />
          <span className="flex-1 text-[13px] leading-snug text-sub">
            Food is your biggest category at {inr((d.cats.find((c) => c[0] === "food") || ["food", 0])[1])}. Your ₹10,000 SIP is done for the month — nicely handled.
          </span>
        </div>
      </Card>

      {/* categories */}
      <Eyebrow className="mt-6">Spending · {inr(d.spent)}</Eyebrow>
      <Card className="p-2">
        {d.cats.slice(0, 6).map(([k, v]) => (
          <div key={k} className="flex items-center gap-3 p-2.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: CAT[k].c }} />
            <div className="flex-1">
              <div className="text-[13.5px]">{CAT[k].l}</div>
              <Bar pct={(v / d.spent) * 100} color={CAT[k].c} />
            </div>
            <div className="text-right">
              <div className="text-[13px] font-semibold">{inr(v)}</div>
              <div className="text-[10.5px] text-faint">{Math.round((v / d.spent) * 100)}%</div>
            </div>
          </div>
        ))}
      </Card>

      {/* goals + surplus suggestion */}
      <Eyebrow className="mt-6">Goals</Eyebrow>
      {sug && d.surplus > 0 && (
        <Card className="mb-3" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.2),rgba(255,255,255,0.03))" } as any}>
          <div className="text-[13px] leading-snug">You have {inr(d.surplus)} unallocated this month. Move ₹5,000 toward {goals[0].name}?</div>
          <div className="mt-3 flex gap-2">
            <button onClick={() => { moveToGoal(goals[0].id, 5000, goals[0].name); setSug(false); }} className="rounded-full bg-grad-purple px-3.5 py-2 text-[12px] font-medium text-white">Yes, move ₹5,000</button>
            <button onClick={() => setSug(false)} className="rounded-full border border-line px-3.5 py-2 text-[12px] text-sub">Not now</button>
          </div>
          <div className="mt-2 text-[10.5px] text-faint">MYnd never moves money without asking.</div>
        </Card>
      )}
      {goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return (
          <Card key={g.id} className="mb-2.5 p-[15px]">
            <div className="flex items-center gap-2.5">
              <span className="text-[20px]">{g.icon}</span>
              <div className="flex-1">
                <div className="text-[13.5px] font-medium">{g.name}</div>
                <div className="text-[11px] text-faint">{inr(g.saved)} of {inr(g.target)}</div>
              </div>
              <div className="font-display text-[15px] font-semibold text-purple-soft">{pct}%</div>
            </div>
            <Bar pct={pct} color="#8B5CF6" />
          </Card>
        );
      })}

      {/* payables — mark paid flows through the engine */}
      <Eyebrow className="mt-6">To pay</Eyebrow>
      {payables.map((p) => (
        <Card key={p.id} className="mb-2.5 p-[15px]" style={{ opacity: p.paid ? 0.55 : 1 } as any}>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="text-[14px] font-medium" style={{ textDecoration: p.paid ? "line-through" : "none" }}>{p.label}</div>
              <div className="text-[11.5px] text-faint">{p.kind} · due {p.due}</div>
            </div>
            <div className="font-display text-[16px] font-semibold text-bad">{inr(p.amount)}</div>
          </div>
          {!p.paid ? (
            <button onClick={() => markPaid(p.id)} className="mt-3 w-full rounded-full bg-grad-purple py-2 text-[12px] font-medium text-white">Mark paid (from HDFC)</button>
          ) : (
            <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-ok"><Check size={13} /> Paid · balance updated</div>
          )}
        </Card>
      ))}

      {/* recent */}
      <Eyebrow className="mt-6">Recent</Eyebrow>
      <Card className="px-3.5 py-1.5">
        {txns.slice(0, 6).map((t, i, arr) => {
          const income = t.kind === "income";
          return (
            <div key={t.id} className={`flex items-center gap-3 py-[11px] ${i !== arr.length - 1 ? "border-b border-line" : ""}`}>
              <span className="grid h-[34px] w-[34px] place-items-center rounded-[11px] bg-white/[0.05] text-[13px] font-semibold" style={{ color: income ? "#4ADE80" : CAT[t.category].c }}>{t.merchant[0]}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-medium">{t.merchant}</div>
                <div className="text-[11px] text-faint">{CAT[t.category].l}{t.kind === "cc" ? " · Credit card" : ""}</div>
              </div>
              <div className="text-[13.5px] font-semibold" style={{ color: income ? "#4ADE80" : "#F4F2F8" }}>{income ? "+" : "−"}{inr(t.amount)}</div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

function Snap({ label, val, sub, tone }: { label: string; val: string; sub?: string; tone?: string }) {
  return (
    <div className="glass rounded-[20px] p-4">
      <div className="text-[11px] text-faint" style={{ color: tone }}>{label}</div>
      <div className="mt-1.5 font-display text-[19px] font-semibold">{val}</div>
      {sub && <div className="mt-0.5 text-[11px] text-faint">{sub}</div>}
    </div>
  );
}
