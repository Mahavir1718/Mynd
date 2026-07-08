import { useNavigate } from "react-router-dom";
import { Sun, Moon, ChevronRight, Wallet, Droplet, CreditCard, TrendingUp } from "lucide-react";
import { useMynd } from "../../store/useMynd";
import { useFinanceDerived, useHealthDerived } from "../../store/selectors";
import { Card, Eyebrow, Bar } from "../../components/ui/primitives";
import { TotoPanda } from "../../components/Toto/TotoPanda";
import { inr, litres } from "../../lib/tokens";

export function HomePage() {
  const nav = useNavigate();
  const user = useMynd((s) => s.user);
  const activity = useMynd((s) => s.activity);
  const health = useMynd((s) => s.health);
  const fin = useFinanceDerived();
  const h = useHealthDerived();

  const hr = new Date().getHours();
  const night = hr < 6 || hr >= 19;
  const greet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const mode = hr < 11 ? "morning" : hr < 16 ? "afternoon" : hr < 19 ? "evening" : "night";

  return (
    <div className="animate-rise px-[18px] pb-5 pt-12">
      {/* hero */}
      <div className="glass relative overflow-hidden rounded-[28px] p-5" style={{ minHeight: 190 }}>
        <div className="pointer-events-none absolute -right-6 top-6 h-24 w-24 rounded-full bg-purple/30 blur-2xl" />
        <div className="relative z-10 max-w-[220px]">
          <div className="flex items-center gap-1.5 text-[12.5px] text-sub">
            {night ? <Moon size={14} /> : <Sun size={14} />} {greet}, {user.name}
          </div>
          <h1 className="mt-1.5 font-display text-[24px] font-semibold leading-tight tracking-tight">Here's what needs you today.</h1>
        </div>
        <div className="absolute bottom-1 right-3 z-10">
          <TotoPanda size={120} mode={mode as any} />
        </div>
      </div>

      {/* Toto briefing */}
      <div onClick={() => nav("/toto")} className="glass mt-4 flex cursor-pointer items-center gap-3 rounded-3xl p-4" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.16),rgba(255,255,255,0.03))" }}>
        <TotoPanda size={42} mode="day" />
        <div className="flex-1">
          <div className="text-[13px] font-semibold">Toto</div>
          <div className="text-[12.5px] leading-snug text-sub">You've spent {inr(fin.spent)} this month. Rent's due soon — want me to set it aside?</div>
        </div>
        <ChevronRight size={18} className="text-faint" />
      </div>

      {/* at a glance */}
      <Eyebrow className="mt-6">At a glance</Eyebrow>
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4" delay={0.05}>
          <div className="text-[11px] text-faint">Net worth</div>
          <div className="mt-1 font-display text-[20px] font-semibold">{inr(fin.netWorth)}</div>
          <div className="mt-1 text-[11px] text-ok"><TrendingUp size={11} className="inline" /> tracking well</div>
        </Card>
        <Card className="p-4" delay={0.1}>
          <div className="text-[11px] text-faint">Hydration</div>
          <div className="mt-1 font-display text-[20px] font-semibold">{litres(health.water.consumed)}/{litres(health.water.goal)}</div>
          <Bar pct={h.waterPct} color="#38BDF8" />
        </Card>
      </div>

      {/* cross-module highlights */}
      <Eyebrow className="mt-6">Across your life</Eyebrow>
      <div className="-mx-[18px] flex gap-3 overflow-x-auto px-[18px] pb-1">
        <HL onTap={() => nav("/finance")} icon={<Wallet size={16} />} kicker="Finance" big={inr(fin.netWorth)} small="Net worth" accent="#A78BFA" />
        <HL onTap={() => nav("/health")} icon={<Droplet size={16} />} kicker="Health" big={`${h.waterPct}%`} small="Water" accent="#38BDF8" />
        <HL onTap={() => nav("/finance")} icon={<CreditCard size={16} />} kicker="To pay" big={inr(fin.toPay)} small="Due soon" accent="#FB7185" />
      </div>

      {/* activity timeline (the shared memory) */}
      <Eyebrow className="mt-6">What happened</Eyebrow>
      <Card className="pb-1.5">
        {activity.map((a, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white/[0.05] text-[13px]">{a.icon}</span>
              {i !== activity.length - 1 && <span className="min-h-[20px] w-px flex-1 bg-line" />}
            </div>
            <div className="pb-3.5">
              <div className="text-[13px] leading-tight">{a.t}</div>
              <div className="mt-0.5 text-[11px] text-faint">{a.when}</div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}

function HL({ icon, kicker, big, small, accent, onTap }: { icon: React.ReactNode; kicker: string; big: string; small: string; accent: string; onTap: () => void }) {
  return (
    <button onClick={onTap} className="glass w-[138px] shrink-0 rounded-[20px] p-[15px] text-left">
      <div className="flex items-center justify-between">
        <span className="grid h-[30px] w-[30px] place-items-center rounded-[10px] bg-white/[0.06]" style={{ color: accent }}>{icon}</span>
        <ChevronRight size={15} className="text-faint" />
      </div>
      <div className="mt-3 text-[10.5px] uppercase tracking-wider text-faint">{kicker}</div>
      <div className="mt-0.5 font-display text-[19px] font-semibold">{big}</div>
      <div className="text-[11.5px] text-sub">{small}</div>
    </button>
  );
}
