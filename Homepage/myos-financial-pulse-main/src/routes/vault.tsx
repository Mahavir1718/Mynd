import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles, Plus, Search, Lock, Shield, Star, Pin, Copy, Check,
  FileText, IdCard, Home as HomeIcon, Folder, Heart, Wallet,
  BookOpen, Wand2, ArrowUpRight, Layers, CreditCard, AtSign, Phone,
  Github, Linkedin, Droplet, Eye,
} from "lucide-react";

export const Route = createFileRoute("/vault")({
  head: () => ({
    meta: [
      { title: "Vault — MyOS" },
      { name: "description", content: "Your important documents, IDs and info — one tap away. Powered by Jaggu." },
      { property: "og:title", content: "Vault — MyOS" },
      { property: "og:description", content: "A premium personal locker for everything that matters." },
    ],
  }),
  component: VaultPage,
});

const C = {
  work: "#8B5CF6",
  travel: "#38BDF8",
  startup: "#F59E0B",
  personal: "#22C55E",
  photos: "#EC4899",
  college: "#A78BFA",
};

function VaultPage() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-body relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute top-[45%] -right-40 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <TopBar />

      <main className="mx-auto max-w-2xl px-5 pt-6 pb-40 space-y-10">
        <Hero />
        <SearchBar />
        <QuickAccess />
        <Favorites />
        <Categories />
        <Collections />
        <InfoCards />
        <JagguInsights />
      </main>

      <Fab />
      <BottomNav />
    </div>
  );
}

/* ---------- Top Bar ---------- */
function TopBar() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-background/70 border-b border-white/5">
      <div className="mx-auto max-w-2xl px-5 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition">
          <span className="size-7 rounded-full bg-primary/15 grid place-items-center text-primary-glow">
            <Sparkles className="size-3.5" />
          </span>
          MyOS
        </Link>
        <div className="flex items-center gap-2 text-xs text-success/90 font-insight">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          End-to-end secured
        </div>
      </div>
    </header>
  );
}

/* ---------- Section 1: Hero ---------- */
function Hero() {
  return (
    <section className="relative rounded-3xl overflow-hidden glass border border-white/10 p-6 sm:p-8 animate-pulse-glow">
      <div className="absolute -top-20 -right-20 size-64 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-success/15 border border-success/25 text-success text-[11px] font-insight">
            <Shield className="size-3" /> Vault secure
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mt-3 leading-tight">
            <span className="text-glow">🔐 My Vault</span>
          </h1>
          <p className="text-muted-foreground mt-2 max-w-sm">
            Everything important. One tap away.
          </p>
        </div>
        <div className="size-14 sm:size-16 shrink-0 rounded-2xl bg-primary/15 grid place-items-center text-2xl animate-float-slow">
          🔒
        </div>
      </div>

      <div className="relative mt-5 flex items-start gap-3 p-3 rounded-2xl bg-surface/60 border border-white/5">
        <div className="size-9 rounded-full bg-primary/20 grid place-items-center text-lg shrink-0">🐼</div>
        <p className="text-sm text-muted-foreground leading-relaxed font-insight">
          <span className="text-foreground">Jaggu:</span> I've organized your most important things for quick access.
        </p>
      </div>

      <div className="relative grid grid-cols-3 gap-3 mt-5">
        {[
          { label: "Items", value: "42" },
          { label: "Pinned", value: "8" },
          { label: "Collections", value: "5" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-elevated/60 border border-white/5 px-3 py-3 text-center">
            <div className="font-heading text-xl">{s.value}</div>
            <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Section 7: Search (moved up for prominence) ---------- */
function SearchBar() {
  const [q, setQ] = useState("");
  const suggestions = ["Resume", "Passport Photo", "Startup Deck", "Aadhaar"];
  return (
    <section>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search anything..."
          className="w-full h-14 pl-11 pr-4 rounded-2xl bg-elevated/70 border border-white/10 placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/60 focus:bg-elevated transition font-body"
        />
      </div>
      <div className="flex flex-wrap gap-2 mt-3">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => setQ(s)}
            className="text-xs px-3 py-1.5 rounded-full glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- Section 2: Quick Access ---------- */
type QuickItem = { id: string; icon: string; label: string; sub: string; color: string };
function QuickAccess() {
  const items: QuickItem[] = [
    { id: "resume", icon: "📄", label: "Resume", sub: "PDF · 240 KB", color: C.work },
    { id: "passport", icon: "📸", label: "Passport Photo", sub: "JPG · 1.2 MB", color: C.travel },
    { id: "intern", icon: "🎓", label: "Internship Cert", sub: "PDF · 380 KB", color: C.college },
    { id: "aadhaar", icon: "🪪", label: "Aadhaar", sub: "Encrypted", color: C.personal },
    { id: "deck", icon: "⭐", label: "Pitch Deck v3", sub: "PDF · 4.1 MB", color: C.startup },
  ];
  return (
    <section>
      <SectionHeader title="Quick Access" hint="Pinned by you" icon={<Pin className="size-4" />} />
      <div className="grid grid-cols-2 gap-3">
        {items.map((it) => (
          <button
            key={it.id}
            className="group relative text-left rounded-2xl p-4 bg-elevated/60 border border-white/5 hover:border-primary/40 transition overflow-hidden"
          >
            <div
              className="absolute -top-12 -right-12 size-28 rounded-full opacity-30 blur-2xl group-hover:opacity-50 transition"
              style={{ background: it.color }}
            />
            <div className="relative flex items-start justify-between">
              <div className="size-11 rounded-2xl grid place-items-center text-xl" style={{ background: `${it.color}22` }}>
                {it.icon}
              </div>
              <Pin className="size-3.5 text-primary-glow fill-primary-glow" />
            </div>
            <div className="relative mt-3 font-heading font-semibold text-sm">{it.label}</div>
            <div className="relative text-[11px] text-muted-foreground mt-0.5">{it.sub}</div>
          </button>
        ))}
        <button className="rounded-2xl border border-dashed border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/40 transition flex flex-col items-center justify-center gap-1.5 p-4 min-h-[112px]">
          <Plus className="size-5" />
          <span className="text-xs">Pin item</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Section 3: Favorites ---------- */
function Favorites() {
  const favs = [
    { icon: "📄", label: "Resume", meta: "Opened 12× this month", color: C.work },
    { icon: "🔗", label: "LinkedIn", meta: "linkedin.com/in/you", color: "#38BDF8" },
    { icon: "🎨", label: "Portfolio", meta: "yourname.design", color: C.startup },
    { icon: "📸", label: "Passport Photo", meta: "Last used 3 days ago", color: C.travel },
    { icon: "🎓", label: "Degree Cert", meta: "PDF · 1 MB", color: C.college },
  ];
  return (
    <section>
      <SectionHeader title="⭐ Favorites" hint="Most accessed" />
      <div className="-mx-5 px-5 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {favs.map((f) => (
          <button
            key={f.label}
            className="shrink-0 w-56 text-left rounded-2xl p-4 glass border border-white/10 hover:border-primary/40 transition group"
          >
            <div className="flex items-center gap-3">
              <div className="size-11 rounded-xl grid place-items-center text-xl" style={{ background: `${f.color}22` }}>
                {f.icon}
              </div>
              <Star className="ml-auto size-4 text-warning fill-warning" />
            </div>
            <div className="font-heading font-semibold text-sm mt-3">{f.label}</div>
            <div className="text-[11px] text-muted-foreground mt-1 truncate">{f.meta}</div>
            <div className="mt-3 inline-flex items-center gap-1 text-[11px] text-primary-glow opacity-0 group-hover:opacity-100 transition">
              Open <ArrowUpRight className="size-3" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- Section 4: Categories ---------- */
function Categories() {
  const cats = [
    { icon: "💼", label: "Work", count: 12, color: C.work },
    { icon: "🎓", label: "College", count: 8, color: C.college },
    { icon: "✈️", label: "Travel", count: 5, color: C.travel },
    { icon: "📁", label: "Important", count: 9, color: "#A78BFA" },
    { icon: "📷", label: "Photos", count: 24, color: C.photos },
    { icon: "🚀", label: "Startup", count: 6, color: C.startup },
    { icon: "🏠", label: "Personal", count: 11, color: C.personal },
  ];
  return (
    <section>
      <SectionHeader title="My Categories" hint="Yours to shape" icon={<Folder className="size-4" />} />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {cats.map((c) => (
          <button
            key={c.label}
            className="group relative text-left rounded-2xl p-4 bg-surface/70 border border-white/5 hover:border-primary/40 transition overflow-hidden"
          >
            <div className="absolute inset-x-0 bottom-0 h-1 opacity-70" style={{ background: c.color }} />
            <div className="size-10 rounded-xl grid place-items-center text-lg" style={{ background: `${c.color}22` }}>
              {c.icon}
            </div>
            <div className="font-heading font-semibold text-sm mt-3">{c.label}</div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{c.count} items</div>
          </button>
        ))}
        <button className="rounded-2xl border border-dashed border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/40 transition flex flex-col items-center justify-center gap-1.5 p-4">
          <Plus className="size-5" />
          <span className="text-xs">New category</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Section 5: Smart Collections ---------- */
function Collections() {
  const packs = [
    {
      icon: "💼",
      title: "Job Search Pack",
      desc: "Everything you need when applying",
      items: ["Resume", "Certificates", "LinkedIn", "Portfolio"],
      color: C.work,
    },
    {
      icon: "✈️",
      title: "Travel Pack",
      desc: "Ready before you board",
      items: ["Passport Photo", "Tickets", "Travel Docs"],
      color: C.travel,
    },
    {
      icon: "🚀",
      title: "Startup Pack",
      desc: "For investor and partner meetings",
      items: ["Pitch Deck", "Business Docs", "Notes"],
      color: C.startup,
    },
  ];
  return (
    <section>
      <SectionHeader title="Smart Collections" hint="Bundled by purpose" icon={<Layers className="size-4" />} />
      <div className="space-y-3">
        {packs.map((p) => (
          <div
            key={p.title}
            className="relative rounded-2xl p-5 glass border border-white/10 overflow-hidden group hover:border-primary/40 transition"
          >
            <div
              className="absolute -top-16 -right-16 size-40 rounded-full opacity-20 blur-2xl"
              style={{ background: p.color }}
            />
            <div className="relative flex items-start gap-4">
              <div className="size-12 rounded-2xl grid place-items-center text-2xl" style={{ background: `${p.color}22` }}>
                {p.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-heading font-semibold">{p.title}</div>
                  <span className="text-[11px] text-muted-foreground">{p.items.length} items</span>
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{p.desc}</div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {p.items.map((i) => (
                    <span key={i} className="text-[11px] px-2 py-1 rounded-full bg-elevated/80 border border-white/5 text-muted-foreground">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <button className="relative mt-4 w-full text-sm py-2 rounded-xl bg-primary/15 text-primary-glow hover:bg-primary/25 transition font-medium">
              Open pack
            </button>
          </div>
        ))}
        <button className="w-full rounded-2xl border border-dashed border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/40 transition flex items-center justify-center gap-2 py-4">
          <Plus className="size-4" /> <span className="text-sm">Create collection</span>
        </button>
      </div>
    </section>
  );
}

/* ---------- Section 6: Personal Info Cards ---------- */
function InfoCards() {
  const cards = [
    { icon: AtSign, label: "UPI ID", value: "yourname@upi", color: "#22C55E" },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/you", color: "#38BDF8" },
    { icon: Github, label: "GitHub", value: "github.com/you", color: "#A78BFA" },
    { icon: CreditCard, label: "PAN", value: "ABCDE1234F", color: "#F59E0B" },
    { icon: IdCard, label: "Passport No.", value: "M1234567", color: "#EC4899" },
    { icon: Droplet, label: "Blood Group", value: "O+", color: "#EF4444" },
    { icon: Phone, label: "Emergency", value: "+91 98765 43210", color: "#8B5CF6" },
  ];
  return (
    <section>
      <SectionHeader title="Personal Info" hint="Tap to copy" icon={<Lock className="size-4" />} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {cards.map((c) => <InfoCard key={c.label} {...c} />)}
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: string }) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const sensitive = label === "PAN" || label === "Passport No." || label === "UPI ID";
  const display = sensitive && !revealed ? "•••• •••• ••" : value;

  const onCopy = () => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="group relative rounded-2xl p-4 bg-elevated/60 border border-white/5 hover:border-primary/40 transition">
      <div className="flex items-center gap-3">
        <div className="size-10 rounded-xl grid place-items-center" style={{ background: `${color}22`, color }}>
          <Icon className="size-4.5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="font-insight text-sm mt-0.5 truncate">{display}</div>
        </div>
        <div className="flex items-center gap-1">
          {sensitive && (
            <button
              onClick={() => setRevealed((v) => !v)}
              className="size-8 rounded-lg grid place-items-center text-muted-foreground hover:text-foreground hover:bg-white/5 transition"
              aria-label="Reveal"
            >
              <Eye className="size-4" />
            </button>
          )}
          <button
            onClick={onCopy}
            className="size-8 rounded-lg grid place-items-center text-muted-foreground hover:text-primary-glow hover:bg-white/5 transition"
            aria-label="Copy"
          >
            {copied ? <Check className="size-4 text-success" /> : <Copy className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section 8: Jaggu Insights ---------- */
function JagguInsights() {
  const insights = [
    { emoji: "📄", text: "Your resume hasn't been updated in 5 months.", action: "Update" },
    { emoji: "🎨", text: "You opened your portfolio 8 times this month.", action: "Open" },
    { emoji: "🎓", text: "You recently added an internship certificate.", action: "Pin" },
  ];
  return (
    <section>
      <SectionHeader title="Jaggu Insights" hint="Just for you" icon={<Sparkles className="size-4 text-primary-glow" />} />
      <div className="space-y-3">
        {insights.map((i, idx) => (
          <div
            key={idx}
            className="relative rounded-2xl p-4 glass border border-primary/25 overflow-hidden"
            style={{ boxShadow: "0 0 50px -20px oklch(0.65 0.22 295 / 0.6)" }}
          >
            <div className="absolute -top-10 -left-10 size-32 rounded-full bg-primary/25 blur-2xl" />
            <div className="relative flex items-start gap-3">
              <div className="size-10 rounded-full bg-primary/25 grid place-items-center text-lg shrink-0">{i.emoji}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-insight leading-snug">{i.text}</p>
                <div className="flex gap-2 mt-3">
                  <button className="text-xs px-3 py-1.5 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition">
                    {i.action}
                  </button>
                  <button className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-muted-foreground hover:text-foreground transition">
                    Dismiss
                  </button>
                </div>
              </div>
              <div className="text-xl shrink-0">🐼</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Section Header ---------- */
function SectionHeader({ title, hint, icon }: { title: string; hint?: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-3">
      <h2 className="font-heading font-semibold text-lg flex items-center gap-2">
        {icon && <span className="text-primary-glow">{icon}</span>}
        {title}
      </h2>
      {hint && <span className="text-[11px] text-muted-foreground font-insight">{hint}</span>}
    </div>
  );
}

/* ---------- Floating Action Button ---------- */
function Fab() {
  const [open, setOpen] = useState(false);
  const actions = [
    { label: "Upload File", icon: FileText, color: C.work },
    { label: "Create Category", icon: Folder, color: C.personal },
    { label: "Create Collection", icon: Layers, color: C.startup },
    { label: "Add Info Card", icon: IdCard, color: C.travel },
    { label: "Pin Item", icon: Pin, color: "#A78BFA" },
  ];
  return (
    <div className="fixed bottom-28 right-5 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="flex flex-col items-end gap-2 mb-1 animate-grow-up">
          {actions.map((a) => (
            <button
              key={a.label}
              className="flex items-center gap-2 pl-4 pr-3 py-2 rounded-full glass border border-white/10 text-sm hover:border-primary/40 transition"
            >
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
    { label: "Health", icon: Heart, to: "/health" as const },
    { label: "Vault", icon: BookOpen, to: "/vault" as const, active: true },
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
