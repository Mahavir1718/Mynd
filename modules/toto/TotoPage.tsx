import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Brain, Check, Sparkles } from "lucide-react";
import { useMynd } from "../../store/useMynd";
import { parseIntent } from "../../store/engine/intent";
import { TotoPanda } from "../../components/Toto/TotoPanda";

const suggestions = ["I paid ₹320 at Swiggy", "I want to drink 4L water", "Increase my SIP by 2000", "Store resume in Career"];

export function TotoPage() {
  const messages = useMynd((s) => s.toto.messages);
  const memory = useMynd((s) => s.toto.memory);
  const merchants = useMynd((s) => s.merchants);
  const pushMessage = useMynd((s) => s.pushMessage);
  const applyLifeEvent = useMynd((s) => s.applyLifeEvent);
  const [val, setVal] = useState("");
  const [showMem, setShowMem] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages.length]);

  const send = (text?: string) => {
    const t = (text ?? val).trim();
    if (!t) return;
    pushMessage({ role: "user", text: t });
    setVal("");
    const event = parseIntent(t, { merchants });      // ← the spine
    setTimeout(() => {
      if (event.kind !== "unknown") applyLifeEvent(event); // ← fans out to every module
      pushMessage({
        role: "toto",
        text: event.speak,
        module: event.module ?? undefined,
        memory: "memory" in event ? event.memory?.label : undefined,
      });
    }, 380);
  };

  return (
    <div className="flex h-full flex-col px-[18px] pb-3 pt-12">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <TotoPanda size={40} mode="day" />
          <div>
            <div className="font-display text-[15px] font-semibold">Toto</div>
            <div className="text-[11px] text-ok">● understands your whole life</div>
          </div>
        </div>
        <button onClick={() => setShowMem((v) => !v)} className="grid h-[38px] w-[38px] place-items-center rounded-xl glass text-purple-soft">
          <Brain size={17} />
        </button>
      </div>

      {/* memory peek */}
      <AnimatePresence>
        {showMem && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="glass mt-3 rounded-2xl p-3">
              <div className="eyebrow mb-2">What Toto remembers</div>
              <div className="flex flex-wrap gap-2">
                {memory.slice(0, 8).map((m, i) => (
                  <span key={i} className="rounded-full bg-white/[0.05] px-3 py-1 text-[11.5px] text-sub">{m.icon} {m.label}: {m.value}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* conversation */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto py-4">
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[84%] ${m.role === "user" ? "self-end" : "self-start"}`}>
            <div
              className="px-4 py-3 text-[14.5px] leading-relaxed"
              style={{
                borderRadius: 22,
                borderBottomRightRadius: m.role === "user" ? 6 : 22,
                borderBottomLeftRadius: m.role === "user" ? 22 : 6,
                background: m.role === "user" ? "linear-gradient(135deg,#8B5CF6,#7C3AED)" : "rgba(255,255,255,0.06)",
                border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,0.09)",
              }}
            >
              {m.text}
            </div>
            {(m.module || m.memory) && (
              <div className="mt-1.5 flex flex-wrap gap-2">
                {m.module && <Chip icon={<Check size={11} />} text={`${m.module} updated`} tone="#4ADE80" />}
                {m.memory && <Chip icon={<Brain size={11} />} text={`Remembered: ${m.memory}`} tone="#A78BFA" />}
              </div>
            )}
          </motion.div>
        ))}
        <div ref={endRef} />
      </div>

      {/* suggestions */}
      <div className="mb-2.5 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button key={s} onClick={() => send(s)} className="whitespace-nowrap rounded-full glass px-3 py-1.5 text-[11.5px] text-sub">{s}</button>
        ))}
      </div>

      {/* input */}
      <div className="glass flex items-center rounded-full py-1.5 pl-4 pr-1.5">
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Tell Toto anything…"
          className="flex-1 bg-transparent text-[14.5px] outline-none"
        />
        <button onClick={() => send()} className="grid h-10 w-10 place-items-center rounded-full bg-grad-purple">
          <Send size={17} color="#fff" />
        </button>
      </div>
    </div>
  );
}

function Chip({ icon, text, tone }: { icon: React.ReactNode; text: string; tone: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.05] px-2.5 py-1 text-[11px]" style={{ color: tone }}>
      {icon}
      {text}
    </span>
  );
}
