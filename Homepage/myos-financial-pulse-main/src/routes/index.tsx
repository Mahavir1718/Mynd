import { createFileRoute, Link } from "@tanstack/react-router";
import { Wallet, Heart, BookOpen, Home as HomeIcon, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MyOS — Your Personal Operating System" },
      { name: "description", content: "MyOS is an AI-powered personal operating system for your money, health, learning and life." },
      { property: "og:title", content: "MyOS" },
      { property: "og:description", content: "Your AI-powered personal operating system." },
    ],
  }),
  component: Home,
});

function Home() {
  const tiles = [
    { label: "Money", to: "/finance" as const, icon: Wallet, desc: "Spending, budgets, goals", live: true },
    { label: "Health", to: "/health" as const, icon: Heart, desc: "Habits, hydration, goals", live: true },
    { label: "Vault", to: "/vault" as const, icon: BookOpen, desc: "Docs & IDs", live: true },
    { label: "Home", to: "/" as const, icon: HomeIcon, desc: "Daily pulse" },
  ];

  return (
    <div className="dark min-h-screen bg-background text-foreground font-body relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/15 blur-[140px]" />
      </div>

      <main className="mx-auto max-w-2xl px-6 pt-16 pb-32">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary-glow font-insight">
          <Sparkles className="size-3.5" /> MyOS
        </div>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl mt-4 leading-[1.05]">
          Your personal <br />
          <span className="text-glow">operating system.</span>
        </h1>
        <p className="text-muted-foreground mt-4 max-w-md">
          Powered by Jaggu — your AI companion for money, health, learning and life.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-10">
          {tiles.map((t) => (
            <Link
              key={t.label}
              to={t.to}
              className="group relative rounded-2xl p-5 bg-elevated/60 border border-white/5 hover:border-primary/40 transition overflow-hidden"
            >
              {t.live && (
                <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/20 text-primary-glow border border-primary/30">
                  Live
                </span>
              )}
              <div className="size-10 rounded-2xl bg-primary/15 grid place-items-center text-primary-glow">
                <t.icon className="size-5" />
              </div>
              <div className="font-heading font-semibold mt-4">{t.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{t.desc}</div>
              <ArrowRight className="absolute bottom-4 right-4 size-4 text-muted-foreground group-hover:text-primary-glow group-hover:translate-x-0.5 transition" />
            </Link>
          ))}
        </div>

        <Link
          to="/finance"
          className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium glow-purple hover:scale-[1.02] transition"
        >
          Open Finance <ArrowRight className="size-4" />
        </Link>
      </main>
    </div>
  );
}
