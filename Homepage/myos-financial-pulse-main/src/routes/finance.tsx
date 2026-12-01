import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Sparkles, TrendingUp, TrendingDown, Minus, Plus, Bell, Check,
  UtensilsCrossed, Car, ShoppingBag, Home as HomeIcon, Wallet,
  Heart, BookOpen, Sprout, TreePine, Plane, User, Building2,
  CreditCard, Music, Film, Calendar, ArrowUpRight, Wand2,
} from "lucide-react";

export const Route = createFileRoute("/finance")({
  head: () => ({
    meta: [
      { title: "Finance — MyOS" },
      { name: "description", content: "Your AI-powered financial pulse. Track spending, grow savings, and stay in control with Jaggu." },
      { property: "og:title", content: "Finance — MyOS" },
      { property: "og:description", content: "Premium personal finance experience powered by AI." },
    ],
  }),
  component: FinancePage,
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function FinancePage() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-body relative overflow-x-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute top-[40%] -right-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <TopBar />

      <main className="mx-auto max-w-2xl px-5 pb-40 pt-6 space-y-10">
        <FinancialPulse />
        <SpendingOverview />
        <SpendingTrends />
        <SavingGoals />
        <MoneyToReceive />
        <UpcomingPayments />
        <SmartReviewQueue />
        <CustomCategories />
        <JagguInsights />
      </main>

      <FAB />
      <BottomNav />
    </div>
  );
}

/* ---------- Top Bar ---------- */
function TopBar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-background/70 border-b border-white/5">
      <div className="mx-auto max-w-2xl px-5 py-4 flex items-center justify-between">
        <Link to="/" className="text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition">← MyOS</Link>
        <h1 className="font-heading font-semibold text-base">Finance</h1>
        <button className="size-9 rounded-full glass grid place-items-center">
          <Bell className="size-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}

/* ---------- 1. Financial Pulse Hero ---------- */
function FinancialPulse() {
  const spent = 18200;
  const remaining = 21800;
  const total = spent + remaining;
  const pct = Math.round((spent / total) * 100);

  const size = 220;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setProgress(pct), 200);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <section className="relative rounded-[28px] p-6 glass overflow-hidden glow-purple animate-pulse-glow">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-transparent to-accent/15 pointer-events-none" />

      <div className="relative flex items-start gap-3 mb-6">
        <div className="size-10 rounded-2xl bg-primary/20 grid place-items-center border border-primary/30">
          <span className="text-lg">🐼</span>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-primary-glow font-insight font-semibold">Jaggu Financial Insight</div>
          <p className="font-insight text-[15px] mt-1 leading-snug">
            You're on track to save <span className="text-glow font-semibold">{inr(28000)}</span> this month.
          </p>
        </div>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="oklch(0.74 0.17 295)" />
                <stop offset="100%" stopColor="oklch(0.65 0.22 295)" />
              </linearGradient>
            </defs>
            <circle cx={size/2} cy={size/2} r={r} stroke="oklch(1 0 0 / 0.06)" strokeWidth={stroke} fill="none" />
            <circle
              cx={size/2} cy={size/2} r={r}
              stroke="url(#ringGrad)" strokeWidth={stroke} fill="none"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C - (C * progress) / 100}
              style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)", filter: "drop-shadow(0 0 12px oklch(0.74 0.17 295 / 0.6))" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Used</div>
              <div className="font-heading text-4xl font-bold mt-1">{pct}%</div>
              <div className="text-xs text-muted-foreground mt-1">of monthly budget</div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 w-full">
          <Stat label="Spent" value={inr(spent)} tone="warning" />
          <Stat label="Remaining" value={inr(remaining)} tone="success" />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "success" | "warning" }) {
  const dot = tone === "success" ? "bg-[var(--color-success)]" : "bg-[var(--color-warning)]";
  return (
    <div className="rounded-2xl bg-elevated/60 border border-white/5 px-4 py-3">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
        <span className={`size-1.5 rounded-full ${dot}`} />
        {label}
      </div>
      <div className="font-heading font-semibold text-lg mt-1">{value}</div>
    </div>
  );
}

/* ---------- 2. Spending Overview ---------- */
function SpendingOverview() {
  const items = [
    { icon: UtensilsCrossed, label: "Food", amount: 5400, trend: 8, cap: 7000, hue: "from-orange-400/30 to-orange-400/0", iconColor: "text-orange-300" },
    { icon: Car, label: "Travel", amount: 2200, trend: -12, cap: 4000, hue: "from-sky-400/30 to-sky-400/0", iconColor: "text-sky-300" },
    { icon: ShoppingBag, label: "Shopping", amount: 3800, trend: 5, cap: 5000, hue: "from-pink-400/30 to-pink-400/0", iconColor: "text-pink-300" },
    { icon: HomeIcon, label: "Bills", amount: 1500, trend: 0, cap: 3000, hue: "from-emerald-400/30 to-emerald-400/0", iconColor: "text-emerald-300" },
  ];

  return (
    <section>
      <SectionHeader title="Monthly Spending" subtitle="Where your money moved this month" />
      <div className="grid grid-cols-2 gap-3">
        {items.map((i) => {
          const pct = Math.min(100, Math.round((i.amount / i.cap) * 100));
          const TrendIcon = i.trend > 0 ? TrendingUp : i.trend < 0 ? TrendingDown : Minus;
          const trendColor = i.trend > 0 ? "text-[var(--color-warning)]" : i.trend < 0 ? "text-[var(--color-success)]" : "text-muted-foreground";
          return (
            <div key={i.label} className="relative rounded-2xl p-4 bg-elevated/60 border border-white/5 overflow-hidden group hover:border-primary/40 transition">
              <div className={`absolute inset-0 bg-gradient-to-br ${i.hue} opacity-60`} />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div className={`size-9 rounded-xl bg-white/5 grid place-items-center ${i.iconColor}`}>
                    <i.icon className="size-4.5" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
                    <TrendIcon className="size-3" />
                    {i.trend === 0 ? "—" : `${Math.abs(i.trend)}%`}
                  </div>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground mt-3">{i.label}</div>
                <div className="font-heading font-semibold text-lg">{inr(i.amount)}</div>
                <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 3. Spending Trends Chart ---------- */
function SpendingTrends() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const expenses = [22, 28, 24, 31, 26, 18];
  const savings = [8, 10, 12, 9, 14, 22];

  const W = 600, H = 200, P = 24;
  const maxV = 35;
  const xs = (i: number) => P + (i * (W - P * 2)) / (months.length - 1);
  const ys = (v: number) => H - P - ((v / maxV) * (H - P * 2));

  const smoothPath = (vals: number[]) => {
    const pts = vals.map((v, i) => [xs(i), ys(v)]);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const cx = (x1 + x2) / 2;
      d += ` C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;
    }
    return d;
  };
  const areaPath = (vals: number[]) => `${smoothPath(vals)} L ${xs(vals.length - 1)} ${H - P} L ${xs(0)} ${H - P} Z`;

  return (
    <section>
      <SectionHeader title="Spending Trends" subtitle="Last 6 months" />
      <div className="rounded-2xl glass p-5">
        <div className="flex items-center gap-4 mb-3 text-xs">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" /> Expenses</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-[var(--color-success)]" /> Savings</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-48">
          <defs>
            <linearGradient id="expFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.65 0.22 295)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="oklch(0.65 0.22 295)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="savFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.72 0.19 145)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="oklch(0.72 0.19 145)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={P} x2={W - P} y1={P + i * ((H - P * 2) / 3)} y2={P + i * ((H - P * 2) / 3)} stroke="oklch(1 0 0 / 0.04)" />
          ))}
          <path d={areaPath(expenses)} fill="url(#expFill)" />
          <path d={smoothPath(expenses)} fill="none" stroke="oklch(0.65 0.22 295)" strokeWidth="2.5" strokeLinecap="round" style={{ filter: "drop-shadow(0 4px 12px oklch(0.65 0.22 295 / 0.5))" }} />
          <path d={areaPath(savings)} fill="url(#savFill)" />
          <path d={smoothPath(savings)} fill="none" stroke="oklch(0.72 0.19 145)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="0" />
          {expenses.map((v, i) => (
            <circle key={i} cx={xs(i)} cy={ys(v)} r="3" fill="oklch(0.74 0.17 295)" />
          ))}
        </svg>
        <div className="flex justify-between text-[10px] text-muted-foreground mt-2 px-1">
          {months.map((m) => <span key={m}>{m}</span>)}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Saving Goals — Wealth Garden ---------- */
function SavingGoals() {
  const goals = [
    { name: "Emergency Fund", emoji: "🌱", saved: 25000, target: 150000, stage: 1 },
    { name: "Startup Fund", emoji: "🌳", saved: 60000, target: 500000, stage: 2 },
    { name: "Travel Fund", emoji: "✈️", saved: 15000, target: 100000, stage: 1 },
  ];

  return (
    <section>
      <SectionHeader title="Wealth Garden" subtitle="Watch your goals grow" />
      <div className="space-y-3">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
          return (
            <div key={g.name} className="relative rounded-2xl p-5 bg-elevated/60 border border-white/5 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/8 via-transparent to-primary/10" />
              <div className="relative flex items-center gap-5">
                <Plant pct={pct} emoji={g.emoji} />
                <div className="flex-1 min-w-0">
                  <div className="font-heading font-semibold">{g.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    <span className="text-foreground font-medium">{inr(g.saved)}</span> of {inr(g.target)}
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-primary transition-all duration-1000" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="text-[11px] text-primary-glow mt-1.5 font-medium">{pct}% grown</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Plant({ pct, emoji }: { pct: number; emoji: string }) {
  // Plant size scales with pct
  const scale = 0.5 + (pct / 100) * 0.8;
  return (
    <div className="relative size-20 rounded-2xl bg-gradient-to-b from-emerald-950/40 to-amber-950/30 border border-white/5 overflow-hidden grid place-items-end justify-center">
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-amber-900/40" />
      <div
        className="relative z-10 mb-1 animate-float-slow"
        style={{ transform: `scale(${scale})`, filter: "drop-shadow(0 4px 12px oklch(0.72 0.19 145 / 0.4))" }}
      >
        <span className="text-3xl">{emoji}</span>
      </div>
    </div>
  );
}

/* ---------- 5. Money to Receive ---------- */
function MoneyToReceive() {
  const items = [
    { name: "Rahul", note: "Lunch split", icon: User, amount: 1000, due: "3 days" },
    { name: "Priya", note: "Concert ticket", icon: Heart, amount: 800, due: "5 days" },
    { name: "Meesho Reimbursement", note: "Work expense", icon: Building2, amount: 4500, due: "Pending" },
  ];
  const total = items.reduce((s, i) => s + i.amount, 0);

  return (
    <section>
      <div className="flex items-end justify-between mb-3">
        <div>
          <h2 className="font-heading font-semibold text-lg">Pending Collections</h2>
          <p className="text-xs text-muted-foreground mt-0.5">From the people who owe you</p>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">To Receive</div>
          <div className="font-heading font-bold text-xl text-[var(--color-success)]">{inr(total)}</div>
        </div>
      </div>
      <div className="space-y-2">
        {items.map((i) => (
          <div key={i.name} className="flex items-center gap-3 rounded-2xl p-3.5 bg-elevated/60 border border-white/5">
            <div className="size-11 rounded-full bg-gradient-to-br from-primary/30 to-accent/20 grid place-items-center">
              <i.icon className="size-5 text-primary-glow" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm truncate">{i.name}</div>
              <div className="text-xs text-muted-foreground">{i.note} · Due {i.due}</div>
            </div>
            <div className="text-right">
              <div className="font-heading font-semibold">{inr(i.amount)}</div>
              <button className="text-[11px] text-primary-glow hover:text-primary mt-0.5 inline-flex items-center gap-1">
                <Bell className="size-3" /> Remind
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 6. Upcoming Payments ---------- */
function UpcomingPayments() {
  const items = [
    { name: "Netflix", icon: Film, amount: 199, days: 5, color: "bg-red-500/20 text-red-300" },
    { name: "Spotify", icon: Music, amount: 119, days: 9, color: "bg-green-500/20 text-green-300" },
    { name: "Axis Credit Card", icon: CreditCard, amount: 12500, days: 4, color: "bg-purple-500/20 text-purple-300" },
    { name: "Rent", icon: HomeIcon, amount: 15000, days: 12, color: "bg-amber-500/20 text-amber-300" },
  ];

  return (
    <section>
      <SectionHeader title="Upcoming Payments" subtitle="Stay ahead of due dates" />
      <div className="space-y-2">
        {items.map((i) => {
          const urgent = i.days <= 5;
          return (
            <div key={i.name} className="flex items-center gap-3 rounded-2xl p-3.5 bg-elevated/60 border border-white/5">
              <div className={`size-11 rounded-2xl grid place-items-center ${i.color}`}>
                <i.icon className="size-5" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-sm">{i.name}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Calendar className="size-3 text-muted-foreground" />
                  <span className={`text-xs ${urgent ? "text-[var(--color-warning)]" : "text-muted-foreground"}`}>
                    Due in {i.days} days
                  </span>
                  {urgent && <span className="size-1.5 rounded-full bg-[var(--color-warning)] animate-pulse" />}
                </div>
              </div>
              <div className="font-heading font-semibold">{inr(i.amount)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- 7. Smart Review Queue ---------- */
function SmartReviewQueue() {
  const queue = [
    { merchant: "R K Cafe", amount: 850, suggested: "Food", confidence: 72 },
    { merchant: "ABC Events", amount: 1200, suggested: "Unknown", confidence: 0 },
  ];

  return (
    <section>
      <div className="rounded-2xl p-5 bg-gradient-to-br from-primary/15 to-transparent border border-primary/20">
        <div className="flex items-center gap-3 mb-4">
          <div className="size-10 rounded-2xl bg-primary/20 grid place-items-center border border-primary/30">
            <span className="text-lg">🐼</span>
          </div>
          <div>
            <h3 className="font-heading font-semibold">Jaggu Needs Your Help</h3>
            <p className="text-xs text-muted-foreground">I couldn't confidently categorize these.</p>
          </div>
        </div>
        <div className="space-y-2">
          {queue.map((q) => (
            <div key={q.merchant} className="rounded-2xl bg-background/50 border border-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-heading font-semibold">{inr(q.amount)}</div>
                  <div className="text-xs text-muted-foreground">{q.merchant}</div>
                </div>
                {q.confidence > 0 ? (
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Suggested</div>
                    <div className="text-sm font-medium">{q.suggested}</div>
                    <div className="text-[11px] text-primary-glow">{q.confidence}% confident</div>
                  </div>
                ) : (
                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted-foreground">Unclear</span>
                )}
              </div>
              <div className="flex gap-2 mt-3">
                {q.confidence > 0 ? (
                  <>
                    <button className="flex-1 rounded-xl bg-primary text-primary-foreground text-sm font-medium py-2 hover:bg-primary/90 transition inline-flex items-center justify-center gap-1.5">
                      <Check className="size-4" /> Confirm
                    </button>
                    <button className="flex-1 rounded-xl bg-white/5 text-sm py-2 hover:bg-white/10 transition">Change</button>
                  </>
                ) : (
                  <>
                    <button className="flex-1 rounded-xl bg-primary text-primary-foreground text-sm font-medium py-2 hover:bg-primary/90 transition">Categorize</button>
                    <button className="flex-1 rounded-xl bg-white/5 text-sm py-2 hover:bg-white/10 transition inline-flex items-center justify-center gap-1.5">
                      <Plus className="size-4" /> New
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Custom Categories ---------- */
function CustomCategories() {
  const cats = ["Party", "Dates", "Startup", "Books", "Family", "College", "Gifts"];
  return (
    <section>
      <SectionHeader title="Your Categories" subtitle="Build a system that feels like you" />
      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <span key={c} className="px-3.5 py-1.5 rounded-full text-sm bg-elevated/60 border border-white/5 hover:border-primary/40 transition cursor-pointer">
            {c}
          </span>
        ))}
        <button className="px-3.5 py-1.5 rounded-full text-sm bg-primary/20 border border-primary/40 text-primary-glow inline-flex items-center gap-1.5 hover:bg-primary/30 transition">
          <Plus className="size-3.5" /> Create
        </button>
      </div>
    </section>
  );
}

/* ---------- 9. Jaggu Insights ---------- */
function JagguInsights() {
  const insights = [
    { text: "You spent 22% more on dining this month.", action: "Review Spending", tone: "warning" as const },
    { text: "At your current rate you'll hit your Startup Fund in 18 months.", action: "View Goal", tone: "success" as const },
    { text: "Food expenses have grown 3 months in a row.", action: "Adjust Budget", tone: "warning" as const },
  ];

  return (
    <section>
      <SectionHeader title="Jaggu Insights" subtitle="Patterns I noticed for you" />
      <div className="space-y-3">
        {insights.map((i, idx) => (
          <div key={idx} className="relative rounded-2xl p-5 glass overflow-hidden group">
            <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/30 blur-3xl" />
            <div className="relative flex gap-4">
              <div className="size-10 rounded-2xl bg-primary/20 grid place-items-center border border-primary/30 shrink-0">
                <Sparkles className="size-4 text-primary-glow" />
              </div>
              <div className="flex-1">
                <p className="font-insight text-[14px] leading-relaxed">{i.text}</p>
                <button className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary-glow hover:text-primary transition">
                  {i.action} <ArrowUpRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Section Header helper ---------- */
function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <h2 className="font-heading font-semibold text-lg">{title}</h2>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
  );
}

/* ---------- FAB ---------- */
function FAB() {
  const [open, setOpen] = useState(false);
  const actions = [
    { label: "Add Expense", icon: Wallet },
    { label: "Add Income", icon: TrendingUp },
    { label: "Add Goal", icon: Sprout },
    { label: "Add Collection", icon: User },
    { label: "Add Reminder", icon: Bell },
  ];
  return (
    <div className="fixed bottom-28 right-5 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col items-end gap-2 mb-1 animate-grow-up">
          {actions.map((a) => (
            <button key={a.label} className="flex items-center gap-2 pl-4 pr-3 py-2 rounded-full glass border border-white/10 text-sm hover:border-primary/40 transition">
              <span>{a.label}</span>
              <span className="size-7 rounded-full bg-primary/20 grid place-items-center">
                <a.icon className="size-3.5 text-primary-glow" />
              </span>
            </button>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="size-14 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-primary-foreground glow-purple animate-pulse-glow hover:scale-105 transition"
        aria-label="Quick add"
      >
        {open ? <Plus className="size-6 rotate-45 transition" /> : <Plus className="size-6 transition" />}
      </button>
    </div>
  );
}

/* ---------- Bottom Nav ---------- */
function BottomNav() {
  const items = [
    { label: "Home", icon: HomeIcon, to: "/" as const, active: false },
    { label: "Money", icon: Wallet, to: "/finance" as const, active: true },
    { label: "Jaggu", icon: Wand2, to: "/finance" as const, center: true },
    { label: "Health", icon: Heart, to: "/health" as const, active: false },
    { label: "Vault", icon: BookOpen, to: "/vault" as const, active: false },
  ];
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30">
      <div className="flex items-center gap-1 px-3 py-2.5 rounded-full glass border border-white/10 backdrop-blur-2xl">
        {items.map((i) => {
          if (i.center) {
            return (
              <Link key={i.label} to={i.to} className="mx-1 size-12 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center glow-purple">
                <Sparkles className="size-5 text-primary-foreground" />
              </Link>
            );
          }
          return (
            <Link
              key={i.label}
              to={i.to}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-full transition ${i.active ? "text-primary-glow" : "text-muted-foreground hover:text-foreground"}`}
            >
              <i.icon className="size-4.5" />
              <span className="text-[10px]">{i.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
