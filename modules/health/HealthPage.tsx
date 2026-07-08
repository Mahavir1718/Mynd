import { motion } from "framer-motion";
import { Droplet, Moon, Pill, Utensils, Check, Clock, Pause, Play, MessageCircle } from "lucide-react";
import { useMynd } from "../../store/useMynd";
import { useHealthDerived } from "../../store/selectors";
import { Card, Eyebrow, Bar } from "../../components/ui/primitives";
import { litres } from "../../lib/tokens";

export function HealthPage() {
  const health = useMynd((s) => s.health);
  const waterAdd = useMynd((s) => s.waterAdd);
  const medTaken = useMynd((s) => s.medTaken);
  const medSkip = useMynd((s) => s.medSkip);
  const mealLog = useMynd((s) => s.mealLog);
  const reminderToggle = useMynd((s) => s.reminderToggle);
  const reminderPause = useMynd((s) => s.reminderPause);
  const h = useHealthDerived();
  const done = h.waterPct >= 100;

  return (
    <div className="animate-rise px-[18px] pb-5 pt-12">
      <Eyebrow>Health</Eyebrow>
      <h1 className="mb-4 font-display text-[25px] font-semibold tracking-tight">You're doing well today.</h1>

      {/* overview */}
      <div className="grid grid-cols-4 gap-2">
        <Ov icon={<Droplet size={15} />} tone="#38BDF8" val={litres(health.water.consumed)} label="Water" />
        <Ov icon={<Moon size={15} />} tone="#A78BFA" val={`${Math.floor(health.sleep.hours)}h`} label="Sleep" />
        <Ov icon={<Pill size={15} />} tone="#4ADE80" val={String(h.medsLeft)} label="Meds left" />
        <Ov icon={<Utensils size={15} />} tone="#FBBF24" val={h.nextMeal ? "•" : "✓"} label={h.nextMeal ? h.nextMeal.label : "Fed"} />
      </div>

      {/* hydration hero */}
      <div className="glass relative mt-4 h-[220px] overflow-hidden rounded-[26px]">
        <motion.div className="absolute inset-x-0 bottom-0" animate={{ height: `${h.waterPct}%` }} transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }} style={{ background: "linear-gradient(180deg,#4FC3F7,#5B6EF5)" }}>
          <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute -top-3 left-0 h-6 w-[200%] animate-wave opacity-90">
            <path d="M0 20 Q50 4 100 20 T200 20 T300 20 T400 20 V40 H0 Z" fill="#5B6EF5" />
          </svg>
        </motion.div>
        <div className="relative z-10 flex h-full flex-col justify-between p-[18px]">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[12.5px]" style={{ color: h.waterPct > 55 ? "rgba(255,255,255,0.85)" : "rgba(244,242,248,0.58)" }}><Droplet size={14} /> Hydration</span>
            <span className="text-[12px]" style={{ color: h.waterPct > 55 ? "rgba(255,255,255,0.9)" : "rgba(244,242,248,0.34)" }}>{h.waterPct}%</span>
          </div>
          <div>
            <div className="font-display text-[34px] font-bold leading-none">{litres(health.water.consumed)} <span className="text-[16px] font-normal opacity-70">/ {litres(health.water.goal)}</span></div>
            {done ? (
              <div className="mt-2 flex items-center gap-1.5 text-[12.5px] text-white"><Check size={14} /> Goal reached — reminders paused for today 🎉</div>
            ) : (
              <div className="mt-3.5 flex gap-2">
                {[[250, "+250ml"], [500, "+500ml"], [1000, "+1L"]].map(([ml, l]) => (
                  <button key={ml as number} onClick={() => waterAdd(ml as number)} className="flex-1 rounded-[14px] border border-white/25 bg-white/[0.14] py-2.5 text-[12.5px] font-semibold text-white backdrop-blur">{l}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* sleep */}
      <Card className="mt-3.5 flex items-center gap-4" style={{ background: "linear-gradient(135deg,rgba(139,92,246,0.14),rgba(255,255,255,0.03))" } as any}>
        <span className="text-[34px]">🌙</span>
        <div className="flex-1">
          <div className="text-[12px] text-sub">Last night</div>
          <div className="font-display text-[22px] font-semibold">{Math.floor(health.sleep.hours)}h {Math.round((health.sleep.hours % 1) * 60)}m</div>
          <div className="mt-1 text-[11.5px] text-faint">Bed {health.sleep.bedtime} · Wake {health.sleep.wake}</div>
        </div>
      </Card>

      {/* meals */}
      <Eyebrow className="mt-6">Meals today</Eyebrow>
      <div className="grid grid-cols-2 gap-2.5">
        {health.meals.map((m) => (
          <button key={m.key} onClick={() => mealLog(m.key)} className="glass rounded-[18px] p-3.5 text-left" style={{ border: m.done ? "1px solid rgba(74,222,128,0.4)" : undefined }}>
            <div className="flex items-center justify-between">
              <span className="text-[22px]">{m.icon}</span>
              {m.done && <Check size={15} className="text-ok" />}
            </div>
            <div className="mt-2 text-[13.5px] font-medium">{m.label}</div>
            <div className="text-[11px] text-faint">{m.done ? m.note || "logged" : "tap to log"}</div>
          </button>
        ))}
      </div>

      {/* medicines */}
      <Eyebrow className="mt-6">Medicines & supplements</Eyebrow>
      <Card className="p-2">
        {health.medicines.map((m, i) => (
          <div key={m.id} className={`flex items-center gap-3 p-2.5 ${i !== health.medicines.length - 1 ? "border-b border-line" : ""}`}>
            <span className="grid h-[34px] w-[34px] place-items-center rounded-[11px] bg-white/[0.05] text-[18px]">{m.icon}</span>
            <div className="flex-1">
              <div className="text-[13.5px] font-medium" style={{ textDecoration: m.taken ? "line-through" : "none", color: m.taken ? "rgba(244,242,248,0.34)" : undefined }}>{m.name}</div>
              <div className="text-[11px] text-faint">{m.time}</div>
            </div>
            {m.taken ? <span className="flex items-center gap-1.5 text-[11.5px] text-ok"><Check size={13} /> taken</span>
              : m.skipped ? <span className="text-[11.5px] text-faint">skipped</span>
                : <div className="flex gap-1.5">
                  <button onClick={() => medSkip(m.id)} className="rounded-full border border-line px-3 py-1.5 text-[11.5px] text-faint">Skip</button>
                  <button onClick={() => medTaken(m.id)} className="rounded-full bg-grad-purple px-3 py-1.5 text-[11.5px] font-medium text-white">Take</button>
                </div>}
          </div>
        ))}
      </Card>

      {/* reminders */}
      <Eyebrow className="mt-6">Smart reminders</Eyebrow>
      <Card className="p-2">
        {health.reminders.map((r, i) => (
          <div key={r.id} className={`flex items-center gap-3 p-2.5 ${i !== health.reminders.length - 1 ? "border-b border-line" : ""}`} style={{ opacity: r.enabled && !r.paused ? 1 : 0.55 }}>
            <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-white/[0.05] text-purple-soft"><Clock size={15} /></span>
            <div className="flex-1">
              <div className="text-[13.5px] font-medium">{r.label}{r.paused && <span className="ml-2 text-[10px] text-warn">paused</span>}</div>
              <div className="text-[11px] text-faint">{r.detail}</div>
            </div>
            {r.enabled && <button onClick={() => reminderPause(r.id)} className="grid h-[30px] w-[30px] place-items-center rounded-full text-sub">{r.paused ? <Play size={14} /> : <Pause size={14} />}</button>}
            <Toggle on={r.enabled} onClick={() => reminderToggle(r.id)} />
          </div>
        ))}
      </Card>
      <div className="mt-2 text-center text-[11px] text-faint">Reminders stop on their own once a goal's met.</div>

      <div className="glass mt-4 flex items-center gap-2.5 rounded-full p-[13px] px-4" style={{ background: "rgba(139,92,246,0.1)" }}>
        <MessageCircle size={16} className="text-purple-soft" />
        <span className="flex-1 text-[12.5px] text-sub">Tell Toto “I drank 300ml” or “remind me every 30 min.”</span>
      </div>
    </div>
  );
}

function Ov({ icon, tone, val, label }: { icon: React.ReactNode; tone: string; val: string; label: string }) {
  return (
    <div className="glass rounded-2xl px-1.5 py-3 text-center">
      <span className="inline-flex" style={{ color: tone }}>{icon}</span>
      <div className="mt-1 font-display text-[15px] font-semibold">{val}</div>
      <div className="mt-px truncate text-[9.5px] text-faint">{label}</div>
    </div>
  );
}
function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative h-[23px] w-10 shrink-0 rounded-full transition-colors" style={{ background: on ? "linear-gradient(135deg,#8B5CF6,#7C3AED)" : "rgba(255,255,255,0.12)" }}>
      <span className="absolute top-[3px] h-[17px] w-[17px] rounded-full bg-white transition-all" style={{ left: on ? 20 : 3 }} />
    </button>
  );
}
