import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles, Plus, Bell, Check, Droplet, Dumbbell, Pill, Apple,
  Flame, Trophy, Target, Mountain, Wallet, Heart, BookOpen,
  Home as HomeIcon, Wand2, ArrowUpRight, Clock, TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/health")({
  head: () => ({
    meta: [
      { title: "Health — MyOS" },
      { name: "description", content: "Your AI-powered wellness companion. Track hydration, workouts, nutrition and habits with Jaggu." },
      { property: "og:title", content: "Health — MyOS" },
      { property: "og:description", content: "Premium personal health experience powered by AI." },
    ],
  }),
  component: HealthPage,
});

/* Accent tokens (per brief) */
const C = {
  water: "#38BDF8",
  health: "#22C55E",
  nutrition: "#F59E0B",
  medicine: "#EC4899",
};

function HealthPage() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-body relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute top-[40%] -left-40 w-[500px] h-[500px] rounded-full" style={{ background: `${C.water}22`, filter: "blur(120px)" }} />
        <div className="absolute bottom-[10%] -right-40 w-[500px] h-[500px] rounded-full" style={{ background: `${C.health}1a`, filter: "blur(120px)" }} />
      </div>

      <TopBar />

      <main className="mx-auto max-w-2xl px-5 pb-40 pt-6 space-y-10">
        <HealthPulse />
        <Hydration />
        <WorkoutJourney />
        <WeightJourney />
        <Nutrition />
        <Medicine />
        <HealthGoals />
        <Streaks />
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
        <h1 className="font-heading font-semibold text-base">Health</h1>
        <button className="size-9 rounded-full glass grid place-items-center" aria-label="Notifications">
          <Bell className="size-4" />
        </button>
      </div>
    </header>
  );
}

/* ---------- Section header ---------- */
function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <h2 className="font-heading font-semibold text-lg">{title}</h2>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
  );
}

/* ---------- 1. HEALTH PULSE HERO ---------- */
function HealthPulse() {
  const stats = [
    { label: "Water", value: "2.1/3L", pct: 70, color: C.water, icon: Droplet },
    { label: "Workout", value: "Done", pct: 100, color: C.health, icon: Dumbbell },
    { label: "Medicine", value: "1/2", pct: 50, color: C.medicine, icon: Pill },
    { label: "Nutrition", value: "75%", pct: 75, color: C.nutrition, icon: Apple },
  ];
  return (
    <section className="relative">
      <div className="relative rounded-3xl glass border border-white/10 p-6 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="flex items-start gap-3">
          <div className="size-12 rounded-2xl bg-gradient-to-br from-primary to-accent grid place-items-center text-2xl shrink-0 animate-float-slow">🐼</div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary-glow font-insight">Jaggu · today</div>
            <p className="font-heading text-lg mt-1 leading-snug">
              You're doing great today. <span className="text-glow">Keep your hydration streak alive.</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mt-6">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-elevated/60 border border-white/5 p-3 text-center">
              <div className="relative mx-auto size-12">
                <svg viewBox="0 0 36 36" className="size-12 -rotate-90">
                  <circle cx="18" cy="18" r="15" stroke="rgba(255,255,255,0.06)" strokeWidth="3" fill="none" />
                  <circle
                    cx="18" cy="18" r="15" fill="none"
                    stroke={s.color} strokeWidth="3" strokeLinecap="round"
                    strokeDasharray={`${(s.pct / 100) * 94.2} 94.2`}
                  />
                </svg>
                <s.icon className="absolute inset-0 m-auto size-4" style={{ color: s.color }} />
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2">{s.label}</div>
              <div className="text-xs font-medium mt-0.5">{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. HYDRATION ---------- */
function Hydration() {
  const [ml, setMl] = useState(2100);
  const goal = 3000;
  const pct = Math.min(100, (ml / goal) * 100);
  const add = (v: number) => setMl((m) => Math.min(goal + 500, m + v));

  return (
    <section>
      <SectionHeader title="Hydration" subtitle="Sip your way to a better day" />
      <div className="rounded-3xl glass border border-white/10 p-6 flex items-center gap-6">
        {/* Bottle */}
        <div className="relative w-28 h-44 shrink-0">
          <svg viewBox="0 0 100 160" className="w-full h-full">
            <defs>
              <linearGradient id="water-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor={C.water} />
              </linearGradient>
              <clipPath id="bottle-clip">
                <path d="M30 20 h40 v15 c0 5 10 10 10 25 v90 c0 8 -6 14 -14 14 h-32 c-8 0 -14 -6 -14 -14 v-90 c0 -15 10 -20 10 -25 z" />
              </clipPath>
            </defs>
            {/* Bottle outline */}
            <path
              d="M30 20 h40 v15 c0 5 10 10 10 25 v90 c0 8 -6 14 -14 14 h-32 c-8 0 -14 -6 -14 -14 v-90 c0 -15 10 -20 10 -25 z"
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1.5"
            />
            {/* Cap */}
            <rect x="36" y="10" width="28" height="12" rx="3" fill="rgba(255,255,255,0.15)" />
            {/* Water */}
            <g clipPath="url(#bottle-clip)">
              <rect
                x="0"
                y={164 - (pct / 100) * 144}
                width="100"
                height="200"
                fill="url(#water-grad)"
                style={{ transition: "y 0.8s cubic-bezier(0.22,1,0.36,1)" }}
              />
              {/* Wave */}
              <path
                d={`M0,${164 - (pct / 100) * 144} Q25,${158 - (pct / 100) * 144} 50,${164 - (pct / 100) * 144} T100,${164 - (pct / 100) * 144} V200 H0 Z`}
                fill="rgba(255,255,255,0.18)"
                style={{ transition: "d 0.8s cubic-bezier(0.22,1,0.36,1)" }}
              />
            </g>
          </svg>
          {/* Bubbles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-6 bottom-6 size-1.5 rounded-full bg-white/40 animate-float-slow" />
            <div className="absolute left-10 bottom-12 size-1 rounded-full bg-white/30 animate-float-slow" style={{ animationDelay: "1s" }} />
            <div className="absolute right-8 bottom-10 size-1.5 rounded-full bg-white/30 animate-float-slow" style={{ animationDelay: "2s" }} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-semibold">{(ml / 1000).toFixed(1)}L</span>
            <span className="text-muted-foreground text-sm">/ {goal / 1000}L</span>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs" style={{ background: `${C.water}1a`, color: C.water }}>
            <Flame className="size-3" /> 7-day streak
          </div>

          <div className="grid grid-cols-3 gap-2 mt-5">
            {[250, 500, 1000].map((v) => (
              <button
                key={v}
                onClick={() => add(v)}
                className="rounded-2xl py-2.5 text-sm font-medium border border-white/10 bg-elevated/60 hover:border-[color:var(--water)]/50 transition"
                style={{ ["--water" as any]: C.water }}
              >
                +{v < 1000 ? `${v}ml` : "1L"}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. WORKOUT JOURNEY ---------- */
function WorkoutJourney() {
  const days = [
    { d: "M", s: "done" }, { d: "T", s: "done" }, { d: "W", s: "miss" },
    { d: "T", s: "done" }, { d: "F", s: "done" }, { d: "S", s: "pending" }, { d: "S", s: "pending" },
  ] as const;
  return (
    <section>
      <SectionHeader title="Workout Journey" />
      <div className="rounded-3xl glass border border-white/10 p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Today</div>
            <div className="font-heading text-xl mt-0.5 flex items-center gap-2">
              <span className="size-8 rounded-xl grid place-items-center" style={{ background: `${C.health}22` }}>
                <Check className="size-4" style={{ color: C.health }} />
              </span>
              Completed
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(245,158,11,0.12)", color: "#F59E0B" }}>
            <Flame className="size-3.5" /> 5 day streak
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 mt-5">
          {days.map((day, i) => (
            <div key={i} className="text-center">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{day.d}</div>
              <div
                className="mt-1.5 mx-auto size-9 rounded-2xl grid place-items-center text-xs font-medium border"
                style={
                  day.s === "done"
                    ? { background: `${C.health}22`, borderColor: `${C.health}55`, color: C.health }
                    : day.s === "miss"
                    ? { background: "rgba(239,68,68,0.12)", borderColor: "rgba(239,68,68,0.35)", color: "#EF4444" }
                    : { background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)", color: "#A1A1AA" }
                }
              >
                {day.s === "done" ? "✓" : day.s === "miss" ? "✕" : "·"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. WEIGHT JOURNEY (Mountain) ---------- */
function WeightJourney() {
  const start = 75, current = 72, target = 68;
  const progress = (start - current) / (start - target); // 0..1
  const pct = Math.min(1, Math.max(0, progress));

  return (
    <section>
      <SectionHeader title="Weight Journey" subtitle="Every step closer to the summit" />
      <div className="relative rounded-3xl glass border border-white/10 p-6 overflow-hidden">
        {/* Mountain illustration */}
        <div className="relative h-44 -mx-2 mb-4">
          <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0b0b0e" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mtn-far" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#3F3F46" />
                <stop offset="100%" stopColor="#18181B" />
              </linearGradient>
              <linearGradient id="mtn-near" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#52525b" />
                <stop offset="100%" stopColor="#18181B" />
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#sky)" />
            {/* Far mountains */}
            <path d="M0,150 L80,70 L160,130 L240,40 L340,110 L400,80 L400,180 L0,180 Z" fill="url(#mtn-far)" opacity="0.7" />
            {/* Near mountain */}
            <path d="M0,180 L120,90 L220,150 L320,30 L400,140 L400,180 Z" fill="url(#mtn-near)" />
            {/* Snow caps */}
            <path d="M310,45 L320,30 L335,55 L325,55 L322,48 Z" fill="white" opacity="0.9" />
            {/* Flag at summit */}
            <line x1="320" y1="30" x2="320" y2="10" stroke="#A78BFA" strokeWidth="1.5" />
            <path d="M320,10 L335,15 L320,20 Z" fill="#8B5CF6" />
            {/* Trail path */}
            <path d="M20,170 Q120,140 200,120 T320,30" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 4" fill="none" opacity="0.5" />
            {/* Climber dot */}
            <circle
              cx={20 + pct * 300}
              cy={170 - pct * 140}
              r="6"
              fill="#8B5CF6"
              stroke="white"
              strokeWidth="2"
              style={{ filter: "drop-shadow(0 0 8px rgba(139,92,246,0.8))" }}
            />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Stat label="Current" value={`${current} kg`} />
          <Stat label="Lost" value={`${(start - current).toFixed(1)} kg`} accent={C.health} />
          <Stat label="Target" value={`${target} kg`} accent="#A78BFA" />
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{((1 - pct) * (start - target)).toFixed(1)} kg to go</span>
          <span>Target · Aug 15</span>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-2xl bg-elevated/60 border border-white/5 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-heading text-lg mt-1" style={accent ? { color: accent } : undefined}>{value}</div>
    </div>
  );
}

/* ---------- 5. NUTRITION ---------- */
function Nutrition() {
  const meals = [
    { name: "Breakfast", emoji: "🥣", done: true },
    { name: "Lunch", emoji: "🥗", done: true },
    { name: "Dinner", emoji: "🍛", done: false },
    { name: "Snacks", emoji: "🍎", done: false },
  ];
  const protein = 75, proteinGoal = 100;
  const pct = (protein / proteinGoal) * 100;
  const r = 32, C2 = 2 * Math.PI * r;

  return (
    <section>
      <SectionHeader title="Nutrition" />
      <div className="rounded-3xl glass border border-white/10 p-6">
        <div className="grid grid-cols-4 gap-2">
          {meals.map((m) => (
            <button
              key={m.name}
              className={`rounded-2xl p-3 border text-center transition ${m.done ? "border-[#F59E0B]/40 bg-[#F59E0B]/10" : "border-white/10 bg-elevated/60 hover:border-white/20"}`}
            >
              <div className="text-2xl">{m.emoji}</div>
              <div className="text-[11px] mt-1 text-muted-foreground">{m.name}</div>
              <div className="text-[10px] mt-0.5" style={{ color: m.done ? C.nutrition : "#71717a" }}>
                {m.done ? "Logged" : "Tap to add"}
              </div>
            </button>
          ))}
        </div>

        {/* Protein ring */}
        <div className="mt-5 flex items-center gap-4 rounded-2xl bg-elevated/60 border border-white/5 p-4">
          <div className="relative size-20 shrink-0">
            <svg viewBox="0 0 80 80" className="size-20 -rotate-90">
              <circle cx="40" cy="40" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
              <circle
                cx="40" cy="40" r={r} fill="none"
                stroke={C.nutrition} strokeWidth="6" strokeLinecap="round"
                strokeDasharray={`${(pct / 100) * C2} ${C2}`}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-sm font-heading font-semibold">{protein}g</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Protein Goal</div>
            <div className="font-heading text-base mt-0.5">{protein}g <span className="text-muted-foreground">/ {proteinGoal}g</span></div>
            <div className="text-xs mt-1" style={{ color: C.nutrition }}>25g away — try Greek yogurt 🥄</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. MEDICINE ---------- */
function Medicine() {
  const meds = [
    { name: "Vitamin D", time: "8:00 AM", taken: true, color: "#FDE68A" },
    { name: "Omega 3", time: "1:00 PM", taken: true, color: "#FCA5A5" },
    { name: "Multivitamin", time: "9:00 PM", taken: false, color: "#C4B5FD" },
  ];
  return (
    <section>
      <SectionHeader title="Medicine Reminders" />
      <div className="space-y-2">
        {meds.map((m) => (
          <div key={m.name} className="flex items-center gap-3 rounded-2xl glass border border-white/10 p-4">
            <div className="size-11 rounded-2xl grid place-items-center text-xl shrink-0" style={{ background: `${C.medicine}1f` }}>
              💊
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-heading text-sm">{m.name}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                <Clock className="size-3" /> {m.time}
              </div>
            </div>
            {m.taken ? (
              <div className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full" style={{ background: `${C.health}22`, color: C.health }}>
                <Check className="size-3" /> Taken
              </div>
            ) : (
              <button className="text-xs px-3 py-1.5 rounded-full font-medium" style={{ background: C.medicine, color: "white" }}>
                Mark taken
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 7. HEALTH GOALS ---------- */
function HealthGoals() {
  const goals = [
    { icon: "💧", label: "Drink 3L water daily", pct: 70, color: C.water },
    { icon: "🏋️", label: "Workout 5 days a week", pct: 80, color: C.health },
    { icon: "⚖️", label: "Reach 68 kg", pct: 43, color: "#A78BFA" },
    { icon: "🥩", label: "Eat 100g protein", pct: 75, color: C.nutrition },
  ];
  return (
    <section>
      <SectionHeader title="Health Goals" />
      <div className="grid grid-cols-2 gap-3">
        {goals.map((g) => (
          <div key={g.label} className="rounded-2xl glass border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-2xl">{g.icon}</div>
              <span className="text-xs font-medium" style={{ color: g.color }}>{g.pct}%</span>
            </div>
            <div className="text-xs mt-2 leading-snug">{g.label}</div>
            <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${g.pct}%`, background: g.color, boxShadow: `0 0 12px ${g.color}88` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 8. STREAKS ---------- */
function Streaks() {
  const streaks = [
    { icon: "💧", label: "Hydration", days: 7, color: C.water },
    { icon: "🏋️", label: "Workout", days: 5, color: C.health },
    { icon: "🥗", label: "Healthy eating", days: 12, color: C.nutrition },
    { icon: "💊", label: "Medicine", days: 21, color: C.medicine },
  ];
  return (
    <section>
      <SectionHeader title="Streaks & Achievements" />
      <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-2 scrollbar-none">
        {streaks.map((s) => (
          <div
            key={s.label}
            className="shrink-0 w-36 rounded-3xl border border-white/10 p-4 relative overflow-hidden"
            style={{ background: `linear-gradient(160deg, ${s.color}22, transparent 70%)` }}
          >
            <div className="absolute -top-6 -right-6 size-20 rounded-full" style={{ background: `${s.color}22`, filter: "blur(20px)" }} />
            <div className="text-3xl">{s.icon}</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-heading text-2xl font-semibold">{s.days}</span>
              <span className="text-xs text-muted-foreground">days</span>
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            <Flame className="absolute bottom-3 right-3 size-4" style={{ color: s.color }} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 9. JAGGU INSIGHTS ---------- */
function JagguInsights() {
  const insights = [
    { msg: "You've maintained a 5-day workout streak.", action: "View progress", icon: Trophy },
    { msg: "You drank 25% less water yesterday.", action: "Log water", icon: Droplet },
    { msg: "You're only 2 kg away from your goal.", action: "Update goal", icon: Mountain },
  ];
  return (
    <section>
      <SectionHeader title="Jaggu Insights" subtitle="Personal nudges, just for you" />
      <div className="space-y-3">
        {insights.map((i, idx) => (
          <div
            key={idx}
            className="relative rounded-3xl p-5 border border-primary/30 overflow-hidden glow-purple"
            style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.18), rgba(167,139,250,0.05))" }}
          >
            <div className="absolute -top-10 -right-10 size-32 rounded-full bg-primary/30 blur-3xl" />
            <div className="flex items-start gap-3 relative">
              <div className="size-10 rounded-2xl bg-primary/30 grid place-items-center text-xl shrink-0 animate-float-slow">🐼</div>
              <div className="flex-1">
                <p className="font-heading text-sm leading-snug">{i.msg}</p>
                <button className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition">
                  <i.icon className="size-3.5" /> {i.action} <ArrowUpRight className="size-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FAB ---------- */
function FAB() {
  const [open, setOpen] = useState(false);
  const actions = [
    { label: "Log Water", icon: Droplet, color: C.water },
    { label: "Log Meal", icon: Apple, color: C.nutrition },
    { label: "Log Workout", icon: Dumbbell, color: C.health },
    { label: "Add Medicine", icon: Pill, color: C.medicine },
    { label: "Update Weight", icon: TrendingUp, color: "#A78BFA" },
  ];
  return (
    <div className="fixed bottom-28 right-5 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col items-end gap-2 mb-1 animate-grow-up">
          {actions.map((a) => (
            <button key={a.label} className="flex items-center gap-2 pl-4 pr-3 py-2 rounded-full glass border border-white/10 text-sm hover:border-primary/40 transition">
              <span>{a.label}</span>
              <span className="size-7 rounded-full grid place-items-center" style={{ background: `${a.color}22` }}>
                <a.icon className="size-3.5" style={{ color: a.color }} />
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
        <Plus className={`size-6 transition ${open ? "rotate-45" : ""}`} />
      </button>
    </div>
  );
}

/* ---------- Bottom Nav ---------- */
function BottomNav() {
  const items = [
    { label: "Home", icon: HomeIcon, to: "/" as const },
    { label: "Money", icon: Wallet, to: "/finance" as const },
    { label: "Jaggu", icon: Wand2, to: "/" as const, center: true },
    { label: "Health", icon: Heart, to: "/health" as const, active: true },
    { label: "Vault", icon: BookOpen, to: "/vault" as const },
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
