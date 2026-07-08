import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav";
import { useMynd } from "../store/useMynd";

/* The app shell every module renders inside. Owns the phone frame, the ambient
   glow, the scroll region, and the persistent bottom nav (Toto included). */
export function AppShell() {
  const pulseKey = useMynd((s) => s.pulse.key);
  const clearPulse = useMynd((s) => s.clearPulse);

  // the cross-module ripple plays, then clears
  useEffect(() => {
    if (!pulseKey) return;
    const t = setTimeout(clearPulse, 1700);
    return () => clearTimeout(t);
  }, [pulseKey, clearPulse]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050308] p-4">
      <div className="relative h-[800px] max-h-[94vh] w-[390px] overflow-hidden rounded-[40px] border border-line bg-bg shadow-[0_40px_120px_rgba(88,40,180,0.28)]">
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 animate-glowp rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.3),transparent_70%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-[86px] top-0 overflow-y-auto">
          <Outlet />
        </div>
        <BottomNav />
      </div>
    </div>
  );
}
