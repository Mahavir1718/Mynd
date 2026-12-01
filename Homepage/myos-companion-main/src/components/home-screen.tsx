import { motion } from "framer-motion";
import {
  Briefcase, Heart, Sparkles, Wallet, Droplet, Dumbbell, TrendingUp, Calendar,
  Bell, BookOpen, Check, ChevronRight, Flame, Target, ArrowUpRight, Zap,
  CreditCard, Home as HomeIcon, Lightbulb, Plus,
} from "lucide-react";
import { Jaggu } from "./jaggu";

/* ---------- Shared bits ---------- */
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-3xl bg-card border border-border/60 p-5 ${className}`}>{children}</div>
);

const SectionTitle = ({ icon: Icon, title, action }: { icon: any; title: string; action?: string }) => (
  <div className="mb-3 flex items-center justify-between px-1">
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-primary" />
      <h2 className="font-display text-base font-semibold tracking-tight text-white">{title}</h2>
    </div>
    {action && <button className="text-xs text-muted-foreground hover:text-primary transition">{action}</button>}
  </div>
);

/* ---------- 1. Hero Greeting ---------- */
function HeroGreeting() {
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[28px] border border-primary/20 bg-companion p-6"
    >
      <div className="absolute -top-8 -right-8 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
      <div className="relative flex items-start gap-4">
        <Jaggu size={84} />
        <div className="flex-1 pt-1">
          <p className="font-assistant text-xs uppercase tracking-widest text-primary/80">{today}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold leading-tight text-white">
            Good Morning,<br />Mahavir <span className="text-yellow-300">☀️</span>
          </h1>
          <p className="mt-3 font-assistant text-sm italic leading-snug text-white/80">
            "Small disciplines repeated daily lead to extraordinary results."
          </p>

          {/* Weekly summary */}
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { icon: "✅", label: "18 tasks completed" },
              { icon: "💰", label: "₹4,500 saved" },
              { icon: "📚", label: "12 insights learned" },
              { icon: "🏋️", label: "4 workouts done" },
            ].map((stat) => (
              <span
                key={stat.label}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur"
              >
                <span>{stat.icon}</span>
                {stat.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- 2. Today's Mission ---------- */
type Mission = { id: string; text: string; time: string; kind: "professional" | "personal"; done?: boolean };
const DEFAULT_MISSIONS: Mission[] = [
  { id: "1", text: "Finalize investor pitch deck", time: "10:30 AM", kind: "professional" },
  { id: "2", text: "1:1 with engineering team", time: "1:00 PM", kind: "professional" },
  { id: "3", text: "Call Mom", time: "6:00 PM", kind: "personal" },
  { id: "4", text: "Gym — leg day", time: "7:30 PM", kind: "personal", done: true },
];

function TodaysMission() {
  const [tab, setTab] = useState<"professional" | "personal">("professional");
  const [missions, setMissions] = useState<Mission[]>(DEFAULT_MISSIONS);
  const [adding, setAdding] = useState(false);
  const [newText, setNewText] = useState("");
  const [newTime, setNewTime] = useState("");

  const items = missions.filter((m) => m.kind === tab);

  function addMission() {
    if (!newText.trim()) return;
    const id = Math.random().toString(36).slice(2);
    setMissions((prev) => [...prev, { id, text: newText.trim(), time: newTime.trim() || "Anytime", kind: tab }]);
    setNewText("");
    setNewTime("");
    setAdding(false);
  }

  function toggleMission(id: string) {
    setMissions((prev) => prev.map((m) => (m.id === id ? { ...m, done: !m.done } : m)));
  }

  return (
    <div>
      <SectionTitle icon={Target} title="Today's Mission" action="View all" />
      <Card>
        <div className="mb-4 inline-flex rounded-full bg-elevated p-1">
          {(["professional", "personal"] as const).map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-medium capitalize transition ${
                tab === k ? "text-white" : "text-muted-foreground"
              }`}
            >
              {tab === k && (
                <motion.span layoutId="mission-tab" className="absolute inset-0 rounded-full bg-primary" />
              )}
              <span className="relative flex items-center gap-1.5">
                {k === "professional" ? <Briefcase className="h-3 w-3" /> : <Heart className="h-3 w-3" />}
                {k}
              </span>
            </button>
          ))}
        </div>

        <ul className="space-y-3">
          {items.map((m, i) => (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative flex items-center gap-3"
            >
              <div className="relative flex flex-col items-center">
                <button
                  onClick={() => toggleMission(m.id)}
                  className={`grid h-7 w-7 place-items-center rounded-full border-2 transition ${
                    m.done ? "border-success bg-success/20" : "border-border hover:border-primary"
                  }`}
                >
                  {m.done && <Check className="h-3.5 w-3.5 text-success" />}
                </button>
                {i < items.length - 1 && (
                  <span className="absolute top-7 h-[calc(100%+0.75rem)] w-px bg-border" />
                )}
              </div>
              <div className="flex flex-1 items-center justify-between rounded-2xl bg-elevated/60 px-4 py-2.5">
                <span className={`text-sm ${m.done ? "text-muted-foreground line-through" : "text-white"}`}>
                  {m.text}
                </span>
                <span className="text-xs text-muted-foreground">{m.time}</span>
              </div>
            </motion.li>
          ))}
        </ul>

        {/* Add todo */}
        {adding ? (
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 space-y-2">
            <input
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full rounded-2xl bg-elevated px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
              onKeyDown={(e) => e.key === "Enter" && addMission()}
              autoFocus
            />
            <div className="flex items-center gap-2">
              <input
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                placeholder="Time (optional)"
                className="flex-1 rounded-2xl bg-elevated px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary"
                onKeyDown={(e) => e.key === "Enter" && addMission()}
              />
              <button
                onClick={addMission}
                className="rounded-2xl bg-primary px-4 py-2.5 text-sm font-medium text-white"
              >
                Add
              </button>
              <button
                onClick={() => setAdding(false)}
                className="rounded-2xl bg-elevated px-4 py-2.5 text-sm font-medium text-muted-foreground"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        ) : (
          <button
            onClick={() => setAdding(true)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-elevated/40 py-3 text-sm font-medium text-muted-foreground transition hover:border-primary hover:text-primary"
          >
            <Plus className="h-4 w-4" /> Add a todo
          </button>
        )}
      </Card>
    </div>
  );
}

/* ---------- 3. Companion Insight (HERO) ---------- */
function CompanionInsight() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
      className="relative animate-pulse-glow overflow-hidden rounded-[28px] border border-primary/40 bg-companion p-6"
    >
      <div className="absolute -bottom-12 -right-12 h-52 w-52 rounded-full bg-secondary/30 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <Jaggu size={44} glow={false} />
          <div>
            <p className="font-assistant text-xs uppercase tracking-widest text-primary/90">Jaggu's Insight</p>
            <p className="font-display text-sm font-medium text-white/90">Your week, decoded</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-white">
            <Sparkles className="h-3 w-3 text-secondary" /> Live
          </span>
        </div>

        <div className="mt-5 space-y-3">
          <div className="rounded-2xl bg-white/5 p-4 backdrop-blur">
            <p className="font-assistant text-[15px] leading-relaxed text-white">
              You completed <span className="font-semibold text-secondary">87%</span> of your planned tasks this week — your best streak in 2 months.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="font-assistant text-[15px] leading-relaxed text-white">
              On track to hit your <span className="font-semibold text-secondary">startup fund goal</span> by August. Keep going.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="font-assistant text-[15px] leading-relaxed text-white">
              You have <span className="font-semibold text-secondary">₹6,350</span> pending from reimbursements & friends.
            </p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button className="flex-1 rounded-2xl bg-white text-background py-3 text-sm font-semibold transition hover:bg-white/90">
            Ask Jaggu
          </button>
          <button className="flex-1 rounded-2xl border border-white/20 bg-white/5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
            Take action
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- 4. Financial Pulse ---------- */
function ProgressBar({ value, max, className = "" }: { value: number; max: number; className?: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-elevated ${className}`}>
      <motion.div
        initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: "linear-gradient(90deg, #A78BFA, #8B5CF6)" }}
      />
    </div>
  );
}

const BRAND = ({ label, color, letter }: { label: string; color: string; letter: string }) => (
  <div className="grid h-9 w-9 place-items-center rounded-xl font-display text-sm font-bold text-white" style={{ background: color }}>
    {letter}
  </div>
);

function FinancialPulse() {
  const payments = [
    { brand: <BRAND label="Netflix" color="#E50914" letter="N" />, name: "Netflix", days: 2, amt: "₹649" },
    { brand: <BRAND label="Spotify" color="#1DB954" letter="S" />, name: "Spotify", days: 5, amt: "₹119" },
    { brand: <BRAND label="YouTube" color="#FF0000" letter="Y" />, name: "YouTube Premium", days: 7, amt: "₹149" },
    { brand: <BRAND label="Axis" color="#97144D" letter="A" />, name: "Axis Credit Card", days: 9, amt: "₹14,200" },
    { brand: <BRAND label="Electricity" color="#F59E0B" letter="⚡" />, name: "Electricity Bill", days: 11, amt: "₹2,340" },
    { brand: <BRAND label="Rent" color="#3B82F6" letter="🏠" />, name: "Rent", days: 14, amt: "₹28,000" },
  ];
  return (
    <div>
      <SectionTitle icon={Wallet} title="Financial Pulse" action="Details" />
      <Card>
        {/* Budget */}
        <div>
          <div className="flex items-baseline justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Monthly Budget</p>
              <p className="mt-1 font-display text-2xl font-semibold text-white">
                ₹18,200 <span className="text-sm font-normal text-muted-foreground">/ ₹40,000</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Remaining</p>
              <p className="font-display text-lg font-semibold text-success">₹21,800</p>
            </div>
          </div>
          <ProgressBar value={18200} max={40000} className="mt-3" />
        </div>

        {/* Pending collections */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-elevated p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Friends owe you</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">₹4,200</p>
            <p className="mt-1 text-xs text-muted-foreground">3 people</p>
          </div>
          <div className="rounded-2xl bg-elevated p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Reimbursements</p>
            <p className="mt-1 font-display text-lg font-semibold text-white">₹2,150</p>
            <p className="mt-1 text-xs text-muted-foreground">2 pending</p>
          </div>
        </div>

        {/* Upcoming payments */}
        <div className="mt-5">
          <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Upcoming Payments</p>
          <div className="space-y-2">
            {payments.map((p) => (
              <div key={p.name} className="flex items-center gap-3 rounded-2xl bg-elevated/60 p-3">
                {p.brand}
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">{p.name}</p>
                  <p className="text-xs text-muted-foreground">in {p.days} days</p>
                </div>
                <p className="text-sm font-semibold text-white">{p.amt}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ---------- 5. Health Pulse ---------- */
function WaterGlass({ ml, goal }: { ml: number; goal: number }) {
  const pct = Math.min(100, (ml / goal) * 100);
  return (
    <div className="relative h-32 w-20">
      {/* glass */}
      <div className="absolute inset-0 overflow-hidden rounded-b-[28px] rounded-t-lg border-2 border-white/20 bg-white/5">
        <motion.div
          initial={{ y: "100%" }} animate={{ y: `${100 - pct}%` }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-x-0 bottom-0 top-0"
          style={{
            background: "linear-gradient(180deg, rgba(96,165,250,0.4) 0%, rgba(59,130,246,0.85) 100%)",
          }}
        >
          {/* wave */}
          <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute -top-1 left-0 h-2 w-full">
            <motion.path
              d="M0,4 Q25,0 50,4 T100,4 V8 H0 Z" fill="rgba(147,197,253,0.9)"
              animate={{ d: ["M0,4 Q25,0 50,4 T100,4 V8 H0 Z","M0,4 Q25,8 50,4 T100,4 V8 H0 Z","M0,4 Q25,0 50,4 T100,4 V8 H0 Z"] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </svg>
        </motion.div>
      </div>
      {/* highlight */}
      <div className="pointer-events-none absolute left-2 top-3 h-16 w-1.5 rounded-full bg-white/30" />
    </div>
  );
}

function HealthPulse() {
  const days = [
    { d: "Mon", done: true }, { d: "Tue", done: true }, { d: "Wed", done: true },
    { d: "Thu", done: true }, { d: "Fri", done: false }, { d: "Sat", done: false }, { d: "Sun", done: false },
  ];
  return (
    <div>
      <SectionTitle icon={Heart} title="Health Pulse" action="Log" />
      <Card>
        {/* Water */}
        <div className="flex items-center gap-5">
          <WaterGlass ml={1500} goal={3000} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Droplet className="h-4 w-4 text-blue-400" />
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Hydration</p>
            </div>
            <p className="mt-1 font-display text-2xl font-semibold text-white">1.5L <span className="text-sm text-muted-foreground">/ 3L</span></p>
            <button className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1.5 text-xs font-medium text-blue-300">
              <Plus className="h-3 w-3" /> 250ml
            </button>
          </div>
        </div>

        {/* Gym streak */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-secondary" />
              <p className="text-sm font-medium text-white">Gym Streak</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-warning">
              <Flame className="h-3.5 w-3.5" /> 4 days
            </span>
          </div>
          <div className="mt-3 flex justify-between">
            {days.map((d) => (
              <div key={d.d} className="flex flex-col items-center gap-1">
                <div className={`grid h-9 w-9 place-items-center rounded-full text-xs font-medium transition ${
                  d.done ? "bg-primary text-white" : "bg-elevated text-muted-foreground"
                }`}>
                  {d.done ? <Check className="h-4 w-4" /> : d.d[0]}
                </div>
                <span className="text-[10px] text-muted-foreground">{d.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weight */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" />
              <p className="text-sm font-medium text-white">Weight Goal</p>
            </div>
            <p className="text-xs text-muted-foreground">82kg → <span className="text-success">75kg</span></p>
          </div>
          <ProgressBar value={3} max={7} />
          <p className="mt-2 text-xs text-muted-foreground">3kg down · 4kg to go</p>
        </div>

        {/* Insight */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-primary/30 bg-primary/10 p-3">
          <Jaggu size={32} glow={false} />
          <p className="font-assistant text-sm text-white/90">
            Only <span className="font-semibold text-secondary">1.5L</span> more water today to hit your goal 💧
          </p>
        </div>
      </Card>
    </div>
  );
}

/* ---------- 6. Today's Schedule ---------- */
const SCHEDULE = [
  { time: "09:00", title: "Deep Work — Pitch Deck", tag: "Focus", color: "bg-primary" },
  { time: "11:30", title: "Investor sync — Sequoia", tag: "Meeting", color: "bg-blue-500" },
  { time: "13:00", title: "Lunch with Aanya", tag: "Personal", color: "bg-pink-500" },
  { time: "16:00", title: "Product review", tag: "Meeting", color: "bg-blue-500" },
  { time: "19:30", title: "Gym — Leg day", tag: "Health", color: "bg-success" },
];

function TodaysSchedule() {
  return (
    <div>
      <SectionTitle icon={Calendar} title="Today's Schedule" action="Calendar" />
      <Card>
        <ul className="space-y-3">
          {SCHEDULE.map((s, i) => (
            <li key={i} className="flex items-center gap-4">
              <div className="w-12 text-xs font-medium text-muted-foreground tabular-nums">{s.time}</div>
              <div className={`h-10 w-1 rounded-full ${s.color}`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{s.title}</p>
                <p className="text-xs text-muted-foreground">{s.tag}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ---------- 7. Alerts ---------- */
const ALERTS = [
  { icon: "🎬", text: "Netflix renews tomorrow", sub: "₹649", tone: "warning" as const },
  { icon: "💳", text: "Credit card due in 3 days", sub: "₹14,200", tone: "error" as const },
  { icon: "🛂", text: "Passport expires in 90 days", sub: "Renew soon", tone: "warning" as const },
  { icon: "💊", text: "Take vitamin D", sub: "9:00 PM", tone: "info" as const },
];

function Alerts() {
  return (
    <div>
      <SectionTitle icon={Bell} title="Alerts & Reminders" />
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar -mx-5 px-5">
        {ALERTS.map((a, i) => {
          const tone =
            a.tone === "error" ? "border-error/40 bg-error/10" :
            a.tone === "warning" ? "border-warning/40 bg-warning/10" :
            "border-primary/40 bg-primary/10";
          return (
            <div key={i} className={`min-w-[180px] rounded-2xl border p-4 ${tone}`}>
              <div className="text-2xl">{a.icon}</div>
              <p className="mt-2 text-sm font-medium text-white leading-tight">{a.text}</p>
              <p className="mt-1 text-xs text-muted-foreground">{a.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- 8. Recent Learnings ---------- */
const LEARNINGS = [
  { cat: "Startup", title: "PMF signals before scaling", icon: Lightbulb, color: "text-yellow-400" },
  { cat: "Finance", title: "Why index funds outperform", icon: TrendingUp, color: "text-success" },
  { cat: "Product", title: "Jobs-to-be-done framework", icon: Zap, color: "text-secondary" },
  { cat: "Books", title: "Atomic Habits — Ch. 4 notes", icon: BookOpen, color: "text-blue-400" },
];

function RecentLearnings() {
  return (
    <div>
      <SectionTitle icon={BookOpen} title="Recent Learnings" action="Vault" />
      <div className="grid grid-cols-2 gap-3">
        {LEARNINGS.map((l, i) => {
          const Icon = l.icon;
          return (
            <motion.div
              key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border/60 bg-card p-4"
            >
              <Icon className={`h-5 w-5 ${l.color}`} />
              <p className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">{l.cat}</p>
              <p className="mt-1 text-sm font-medium leading-tight text-white">{l.title}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Momentum strip ---------- */
function Momentum() {
  const stats = [
    { label: "Momentum", value: "87", suffix: "/100", icon: Zap },
    { label: "Streak", value: "23", suffix: "days", icon: Flame },
    { label: "Weekly Wins", value: "12", suffix: "", icon: Target },
  ];
  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div key={s.label} className="rounded-2xl border border-border/60 bg-card p-3 text-center">
            <Icon className="mx-auto h-4 w-4 text-secondary" />
            <p className="mt-1.5 font-display text-xl font-semibold text-white">
              {s.value}<span className="text-xs font-normal text-muted-foreground">{s.suffix}</span>
            </p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Bottom dock ---------- */
function Dock() {
  const items = [
    { icon: HomeIcon, label: "Home", active: true },
    { icon: Wallet, label: "Money" },
    { icon: Heart, label: "Health" },
    { icon: BookOpen, label: "Vault" },
  ];
  return (
    <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-md -translate-x-1/2 px-4 pb-4">
      <div className="relative flex items-center justify-around rounded-full border border-border/80 bg-card/90 px-3 py-2.5 backdrop-blur-xl glow-soft">
        {items.slice(0, 2).map((it) => (
          <DockBtn key={it.label} {...it} />
        ))}
        <button className="-mt-7 grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-[0_8px_30px_rgba(139,92,246,0.6)] transition hover:scale-105">
          <Sparkles className="h-6 w-6" />
        </button>
        {items.slice(2).map((it) => (
          <DockBtn key={it.label} {...it} />
        ))}
      </div>
    </div>
  );
}
function DockBtn({ icon: Icon, label, active }: { icon: any; label: string; active?: boolean }) {
  return (
    <button className={`flex flex-col items-center gap-0.5 px-3 py-1 ${active ? "text-primary" : "text-muted-foreground"}`}>
      <Icon className="h-5 w-5" />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

/* ---------- Main ---------- */
import { useState } from "react";
export function HomeScreen() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-background pb-32">
      {/* Status spacer */}
      <div className="px-5 pt-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-2xl bg-primary/20 font-display text-sm font-bold text-primary">M</div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">MyOS</p>
              <p className="font-display text-sm font-semibold text-white">Your personal OS</p>
            </div>
          </div>
          <button className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card text-muted-foreground">
            <Bell className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6">
          <HeroGreeting />
          <Momentum />
          <TodaysMission />
          <CompanionInsight />
          <FinancialPulse />
          <HealthPulse />
          <TodaysSchedule />
          <Alerts />
          <RecentLearnings />
        </div>
      </div>
      <Dock />
    </div>
  );
}
