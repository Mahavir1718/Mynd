type TotoVariant = 'morning' | 'afternoon' | 'evening' | 'night' | 'small' | 'head';

interface TotoProps {
  variant?: TotoVariant;
  size?: number;
  className?: string;
}

/**
 * Toto — the animated panda mascot.
 * Pure SVG with CSS-driven animations (breathing, blinking, eye movement).
 */
export default function Toto({ variant = 'morning', size = 220, className = '' }: TotoProps) {
  const isSmall = variant === 'small';
  const isHead = variant === 'head';
  const s = isSmall ? 56 : size;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: s, height: s }}>
      <svg
        viewBox="0 0 200 220"
        width={s}
        height={(s * 220) / 200}
        className="animate-breathe"
        style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.3))' }}
      >
        {!isHead && (
          <>
            {/* Body */}
            <ellipse cx="100" cy="170" rx="55" ry="38" fill="#1a1a1f" />
            <ellipse cx="100" cy="172" rx="42" ry="28" fill="#FAFAFA" />

            {/* Legs */}
            <ellipse cx="72" cy="195" rx="14" ry="10" fill="#1a1a1f" />
            <ellipse cx="128" cy="195" rx="14" ry="10" fill="#1a1a1f" />

            {/* Arms */}
            <g>
              <ellipse cx="55" cy="155" rx="14" ry="20" fill="#1a1a1f" transform="rotate(-15 55 155)" />
              <ellipse cx="145" cy="155" rx="14" ry="20" fill="#1a1a1f" transform="rotate(15 145 155)" />
            </g>
          </>
        )}

        {/* Head */}
        <ellipse cx="100" cy="90" rx="62" ry="56" fill="#FAFAFA" />

        {/* Ears */}
        <circle cx="52" cy="52" r="18" fill="#1a1a1f" />
        <circle cx="148" cy="52" r="18" fill="#1a1a1f" />
        <circle cx="52" cy="52" r="9" fill="#3f3f46" />
        <circle cx="148" cy="52" r="9" fill="#3f3f46" />

        {/* Eye patches (black with premium gradient/purple eyes like in photo) */}
        <ellipse cx="78" cy="92" rx="16" ry="20" fill="#1a1a1f" transform="rotate(-15 78 92)" />
        <ellipse cx="122" cy="92" rx="16" ry="20" fill="#1a1a1f" transform="rotate(15 122 92)" />

        {/* Eyes */}
        <g className="animate-eye-look">
          <g className="animate-blink" style={{ transformOrigin: '78px 92px' }}>
            <circle cx="78" cy="92" r="7" fill="#FAFAFA" />
            <circle cx="79" cy="93" r="4.5" fill="#8B5CF6" /> {/* Sparkly purple iris */}
            <circle cx="79" cy="93" r="2" fill="#09090B" />
            <circle cx="81" cy="90.5" r="1.5" fill="#FAFAFA" />
          </g>
          <g className="animate-blink" style={{ transformOrigin: '122px 92px' }}>
            <circle cx="122" cy="92" r="7" fill="#FAFAFA" />
            <circle cx="123" cy="93" r="4.5" fill="#8B5CF6" /> {/* Sparkly purple iris */}
            <circle cx="123" cy="93" r="2" fill="#09090B" />
            <circle cx="125" cy="90.5" r="1.5" fill="#FAFAFA" />
          </g>
        </g>

        {/* Cheeks (blush) */}
        <ellipse cx="68" cy="115" rx="8" ry="5" fill="#FCA5A5" opacity="0.6" />
        <ellipse cx="132" cy="115" rx="8" ry="5" fill="#FCA5A5" opacity="0.6" />

        {/* Nose */}
        <ellipse cx="100" cy="108" rx="4" ry="3" fill="#1a1a1f" />

        {/* Mouth - varies by variant */}
        {variant === 'afternoon' ? (
          // Big smile - active
          <path d="M 88 120 Q 100 132 112 120" stroke="#1a1a1f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : variant === 'night' ? (
          // Tiny calm smile - sleepy
          <path d="M 94 122 Q 100 126 106 122" stroke="#1a1a1f" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : variant === 'evening' ? (
          // Reading - focused tiny smile
          <path d="M 94 122 Q 100 128 106 122" stroke="#1a1a1f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ) : (
          // Morning smile
          <path d="M 90 120 Q 100 130 110 120" stroke="#1a1a1f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        )}

        {/* Variant props */}
        {variant === 'morning' && (
          <g className="animate-slow-float">
            {/* Coffee mug in hand */}
            <rect x="150" y="145" width="22" height="24" rx="3" fill="#FAFAFA" stroke="#1a1a1f" strokeWidth="2" />
            <path d="M 172 152 Q 180 152 180 160 Q 180 168 172 168" stroke="#1a1a1f" strokeWidth="2" fill="none" />
            <rect x="152" y="147" width="18" height="5" rx="1" fill="#7C2D12" />
            {/* Steam */}
            <path d="M 158 140 Q 155 135 158 130 Q 161 125 158 120" stroke="#FAFAFA" strokeWidth="1.5" fill="none" opacity="0.7" />
            <path d="M 165 140 Q 168 135 165 130 Q 162 125 165 120" stroke="#FAFAFA" strokeWidth="1.5" fill="none" opacity="0.5" />
          </g>
        )}

        {variant === 'evening' && (
          <g>
            {/* Open book */}
            <g transform="translate(100 175)">
              <path d="M -30 -5 L 0 2 L 30 -5 L 30 15 L 0 22 L -30 15 Z" fill="#8B5CF6" />
              <path d="M -28 -3 L 0 3 L 28 -3 L 28 14 L 0 20 L -28 14 Z" fill="#F5F5F4" />
              <line x1="0" y1="3" x2="0" y2="20" stroke="#D4D4D8" strokeWidth="1" />
              <line x1="-22" y1="3" x2="-4" y2="6" stroke="#D4D4D8" strokeWidth="0.8" />
              <line x1="-22" y1="7" x2="-4" y2="10" stroke="#D4D4D8" strokeWidth="0.8" />
              <line x1="4" y1="6" x2="22" y2="3" stroke="#D4D4D8" strokeWidth="0.8" />
              <line x1="4" y1="10" x2="22" y2="7" stroke="#D4D4D8" strokeWidth="0.8" />
            </g>
          </g>
        )}

        {variant === 'afternoon' && (
          <g>
            {/* Sparkles around */}
            <g className="animate-slow-float">
              <path d="M 30 70 L 32 75 L 37 77 L 32 79 L 30 84 L 28 79 L 23 77 L 28 75 Z" fill="#FCD34D" opacity="0.9" />
              <path d="M 170 60 L 171 63 L 174 64 L 171 65 L 170 68 L 169 65 L 166 64 L 169 63 Z" fill="#FDE047" opacity="0.8" />
              <path d="M 160 130 L 161.5 133 L 164.5 134.5 L 161.5 136 L 160 139 L 158.5 136 L 155.5 134.5 L 158.5 133 Z" fill="#FCD34D" opacity="0.7" />
            </g>
          </g>
        )}

        {variant === 'night' && (
          <g>
            {/* Sleepy Z */}
            <g className="animate-slow-float">
              <text x="140" y="70" fontFamily="Sora" fontSize="18" fontWeight="700" fill="#A78BFA" opacity="0.8">z</text>
              <text x="155" y="55" fontFamily="Sora" fontSize="14" fontWeight="700" fill="#A78BFA" opacity="0.6">z</text>
              <text x="165" y="42" fontFamily="Sora" fontSize="10" fontWeight="700" fill="#A78BFA" opacity="0.4">z</text>
            </g>
            {/* Half-closed eyelids */}
            <path d="M 70 88 Q 78 85 86 88" stroke="#1a1a1f" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 114 88 Q 122 85 130 88" stroke="#1a1a1f" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
