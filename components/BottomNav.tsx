import { useLocation, useNavigate } from "react-router-dom";
import { Home, Wallet, HeartPulse, FolderLock } from "lucide-react";
import { motion } from "framer-motion";
import { useMynd } from "../store/useMynd";
import { TotoFace } from "./Toto/TotoPanda";
import type { ModuleName } from "../store/types";

const items = [
  { k: "home", path: "/", icon: Home, label: "Home" },
  { k: "finance", path: "/finance", icon: Wallet, label: "Finance" },
  { k: "toto", path: "/toto", label: "Toto" },
  { k: "health", path: "/health", icon: HeartPulse, label: "Health" },
  { k: "vault", path: "/vault", icon: FolderLock, label: "Vault" },
] as const;

export function BottomNav() {
  const nav = useNavigate();
  const loc = useLocation();
  const pulse = useMynd((s) => s.pulse);
  const active = (path: string) => (path === "/" ? loc.pathname === "/" : loc.pathname.startsWith(path));
  const pulsing = (k: string) => pulse.modules.includes(k as ModuleName);

  return (
    <div className="glass absolute inset-x-3 bottom-3 flex h-[66px] items-center justify-around rounded-3xl bg-[#140e1e]/70">
      {items.map((it) => {
        if (it.k === "toto") {
          return (
            <button key="toto" onClick={() => nav(it.path)} className="-mt-[30px]">
              <div className="grid h-14 w-14 place-items-center rounded-[20px] bg-grad-purple shadow-[0_8px_24px_rgba(139,92,246,0.5)] animate-glowp">
                <TotoFace size={34} />
              </div>
            </button>
          );
        }
        const Icon = it.icon!;
        const on = active(it.path);
        return (
          <button key={it.k} onClick={() => nav(it.path)} className="relative flex flex-col items-center gap-[3px]" style={{ color: on ? "#A78BFA" : "rgba(244,242,248,0.34)" }}>
            {pulsing(it.k) && (
              <motion.span
                key={pulse.key}
                initial={{ scale: 0.6, opacity: 1 }}
                animate={{ scale: 1.4, opacity: 0 }}
                transition={{ duration: 1.4 }}
                className="absolute -top-1.5 right-1.5 h-[7px] w-[7px] rounded-full bg-purple"
              />
            )}
            <Icon size={21} />
            <span className="text-[9.5px]" style={{ fontWeight: on ? 600 : 400 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
