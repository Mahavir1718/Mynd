import { motion } from "framer-motion";

/* The panda companion. One shared illustration so Toto looks identical whether
   it's in the nav, on Home, or in its own room. `mode` swaps the accessory. */
export function TotoPanda({ size = 100, mode = "day", sleeping = false }: { size?: number; mode?: "morning" | "afternoon" | "evening" | "night" | "day"; sleeping?: boolean }) {
  const drowsy = sleeping || mode === "evening" || mode === "night";
  return (
    <motion.div
      style={{ width: size, height: size }}
      animate={{ scale: [1, 1.035, 1] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="relative"
    >
      <svg viewBox="0 0 120 120" width={size} height={size}>
        <ellipse cx="60" cy="92" rx="34" ry="24" fill="#f6f5f8" />
        <ellipse cx="44" cy="110" rx="10" ry="7" fill="#1c1b22" />
        <ellipse cx="76" cy="110" rx="10" ry="7" fill="#1c1b22" />
        <ellipse cx="30" cy="88" rx="8" ry="12" fill="#1c1b22" />
        <ellipse cx="90" cy="88" rx="8" ry="12" fill="#1c1b22" />
        <g>
          <circle cx="38" cy="34" r="13" fill="#1c1b22" />
          <circle cx="82" cy="34" r="13" fill="#1c1b22" />
          <circle cx="60" cy="52" r="31" fill="#f6f5f8" />
          <ellipse cx="47" cy="52" rx="9" ry="12" fill="#1c1b22" transform="rotate(-12 47 52)" />
          <ellipse cx="73" cy="52" rx="9" ry="12" fill="#1c1b22" transform="rotate(12 73 52)" />
          {drowsy ? (
            <>
              <path d="M42 53 Q47 57 52 53" stroke="#f6f5f8" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M68 53 Q73 57 78 53" stroke="#f6f5f8" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <motion.circle cx="47" cy="52" r="4.2" fill="#fff" animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }} style={{ transformOrigin: "47px 52px" }} />
              <motion.circle cx="73" cy="52" r="4.2" fill="#fff" animate={{ scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 5, repeat: Infinity, times: [0, 0.92, 0.96, 1] }} style={{ transformOrigin: "73px 52px" }} />
              <circle cx="47.8" cy="53" r="1.9" fill="#1c1b22" />
              <circle cx="73.8" cy="53" r="1.9" fill="#1c1b22" />
            </>
          )}
          <ellipse cx="60" cy="63" rx="4" ry="2.8" fill="#1c1b22" />
          <path d="M60 66 Q60 70 55 70.5 M60 66 Q60 70 65 70.5" stroke="#1c1b22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
        {mode === "morning" && <g><rect x="86" y="80" width="16" height="14" rx="3" fill="#fff" /><rect x="88" y="82" width="12" height="10" rx="2" fill="#8B5CF6" /></g>}
        {mode === "afternoon" && <g><rect x="42" y="84" width="36" height="18" rx="2" fill="#2a2740" /><rect x="44" y="86" width="32" height="12" rx="1" fill="#8B5CF6" opacity="0.7" /></g>}
      </svg>
    </motion.div>
  );
}

/** Compact face for the nav / avatars. */
export function TotoFace({ size = 34 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <circle cx="26" cy="24" r="12" fill="#1c1b22" /><circle cx="74" cy="24" r="12" fill="#1c1b22" />
      <circle cx="50" cy="52" r="34" fill="#fff" />
      <ellipse cx="37" cy="50" rx="8" ry="10" fill="#1c1b22" /><ellipse cx="63" cy="50" rx="8" ry="10" fill="#1c1b22" />
      <circle cx="38" cy="49" r="3" fill="#fff" /><circle cx="64" cy="49" r="3" fill="#fff" />
      <ellipse cx="50" cy="63" rx="4" ry="3" fill="#1c1b22" />
    </svg>
  );
}
