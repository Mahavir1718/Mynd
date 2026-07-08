import { motion } from "framer-motion";
import type { ReactNode, CSSProperties } from "react";
import { cn } from "../../lib/cn";

/* Small shared primitives so every module speaks the same visual language.
   These replace the per-file style objects from the standalone artifacts. */

export function Card({ children, className, delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn("glass rounded-[22px] p-[18px]", className)}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("eyebrow mb-[11px]", className)}>{children}</div>;
}

export function Bar({ pct, color = "#8B5CF6" }: { pct: number; color?: string }) {
  return (
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, pct)}%` }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className="h-full rounded-full"
        style={{ background: color }}
      />
    </div>
  );
}

export function Row({ icon, title, sub, right, last }: { icon: ReactNode; title: string; sub?: string; right?: ReactNode; last?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3 py-[11px]", !last && "border-b border-line")}>
      <span className="grid h-[34px] w-[34px] place-items-center rounded-[11px] bg-white/[0.05] text-purple-soft">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13.5px] font-medium">{title}</div>
        {sub && <div className="text-[11px] text-faint">{sub}</div>}
      </div>
      {right}
    </div>
  );
}
