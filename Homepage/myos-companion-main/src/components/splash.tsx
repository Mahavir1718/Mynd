import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { Jaggu } from "./jaggu";

const QUOTES = [
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Small disciplines repeated daily lead to extraordinary results.", author: "John Maxwell" },
  { text: "Discipline equals freedom.", author: "Jocko Willink" },
  { text: "What you do every day matters more than what you do once in a while.", author: "Gretchen Rubin" },
];

export function Splash({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<"particles" | "mascot" | "exit">("particles");
  const quote = useMemo(() => QUOTES[Math.floor(Math.random() * QUOTES.length)], []);

  useEffect(() => {
    const t1 = setTimeout(() => setStage("mascot"), 900);
    const t2 = setTimeout(() => setStage("exit"), 3200);
    const t3 = setTimeout(() => onDone(), 3900);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 3 + Math.random() * 6,
        delay: Math.random() * 2,
        duration: 6 + Math.random() * 5,
        hue: Math.random() > 0.5 ? "#A78BFA" : "#8B5CF6",
      })),
    [],
  );

  return (
    <AnimatePresence>
      {stage !== "exit" || true ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === "exit" ? 0 : 1 }}
          transition={{ duration: 0.7 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background"
        >
          {/* ambient gradient */}
          <div
            className="absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(139,92,246,0.25) 0%, transparent 60%)",
            }}
          />
          {/* particles */}
          {particles.map((p) => (
            <span
              key={p.id}
              className="absolute rounded-full blur-[1px]"
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size,
                background: p.hue,
                boxShadow: `0 0 12px ${p.hue}`,
                animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          ))}

          <AnimatePresence>
            {stage === "mascot" && (
              <motion.div
                key="mascot"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
                className="relative z-10 flex flex-col items-center text-center px-8"
              >
                <Jaggu size={160} />
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 font-display text-3xl font-semibold tracking-tight text-white"
                >
                  Good Morning, Mahavir <span className="ml-1">☀️</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-4 max-w-xs font-assistant text-sm leading-relaxed text-muted-foreground"
                >
                  "{quote.text}"
                  <span className="mt-1 block text-xs text-primary/80">— {quote.author}</span>
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {stage === "particles" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative z-10 font-display text-2xl tracking-[0.3em] text-white/70"
            >
              MyOS
            </motion.div>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
