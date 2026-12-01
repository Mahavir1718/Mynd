import { motion } from "framer-motion";

interface JagguProps {
  size?: number;
  glow?: boolean;
  className?: string;
}

/** Cute panda AI companion — pure SVG so it stays crisp & themable */
export function Jaggu({ size = 120, glow = true, className = "" }: JagguProps) {
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(167,139,250,0.7) 0%, rgba(139,92,246,0.3) 50%, transparent 75%)",
          }}
        />
      )}
      <svg viewBox="0 0 200 200" width={size} height={size} className="relative">
        <defs>
          <radialGradient id="bodyG" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FAFAFA" />
            <stop offset="100%" stopColor="#D4D4D8" />
          </radialGradient>
          <radialGradient id="cheekG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="eyeShine" cx="35%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#1a0f2e" />
          </radialGradient>
        </defs>

        {/* Ears */}
        <ellipse cx="55" cy="55" rx="22" ry="24" fill="#18181B" />
        <ellipse cx="145" cy="55" rx="22" ry="24" fill="#18181B" />
        <ellipse cx="55" cy="58" rx="10" ry="12" fill="#3F3F46" />
        <ellipse cx="145" cy="58" rx="10" ry="12" fill="#3F3F46" />

        {/* Head */}
        <ellipse cx="100" cy="110" rx="68" ry="62" fill="url(#bodyG)" />

        {/* Eye patches */}
        <ellipse cx="74" cy="105" rx="18" ry="24" fill="#18181B" transform="rotate(-15 74 105)" />
        <ellipse cx="126" cy="105" rx="18" ry="24" fill="#18181B" transform="rotate(15 126 105)" />

        {/* Cheeks */}
        <ellipse cx="58" cy="135" rx="14" ry="9" fill="url(#cheekG)" />
        <ellipse cx="142" cy="135" rx="14" ry="9" fill="url(#cheekG)" />

        {/* Eyes */}
        <g className="animate-blink">
          <circle cx="76" cy="108" r="7" fill="url(#eyeShine)" />
          <circle cx="124" cy="108" r="7" fill="url(#eyeShine)" />
          <circle cx="78" cy="106" r="2.2" fill="#FFFFFF" />
          <circle cx="126" cy="106" r="2.2" fill="#FFFFFF" />
        </g>

        {/* Nose */}
        <ellipse cx="100" cy="128" rx="6" ry="4.5" fill="#18181B" />
        {/* Mouth */}
        <path
          d="M100 134 Q100 142 92 142 M100 134 Q100 142 108 142"
          stroke="#18181B"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Tech halo dot */}
        <circle cx="100" cy="38" r="3" fill="#A78BFA">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </motion.div>
  );
}
