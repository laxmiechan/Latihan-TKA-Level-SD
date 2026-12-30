import React from 'react';

interface BimoMascotProps {
  mood?: 'happy' | 'wave' | 'thinking' | 'celebrate';
  size?: number;
  hat?: 'none' | 'detective' | 'helmet';
  className?: string;
}

export const BimoMascot: React.FC<BimoMascotProps> = ({
  mood = 'happy',
  size = 200,
  hat = 'none',
  className = '',
}) => {
  const waveRotate = mood === 'wave' || mood === 'celebrate' ? -44 : -10;
  const leftArmRotate = mood === 'celebrate' ? 40 : 12;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Maskot Bimo"
    >
      <defs>
        <linearGradient id="bimoTealHead" x1="60" y1="40" x2="180" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="55%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#115E59" />
        </linearGradient>
        <linearGradient id="bimoScreen" x1="80" y1="62" x2="160" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1F2937" />
          <stop offset="100%" stopColor="#0B1310" />
        </linearGradient>
        <linearGradient id="bimoCreamTorso" x1="85" y1="130" x2="155" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F1F5F2" />
          <stop offset="100%" stopColor="#D7E2DC" />
        </linearGradient>
        <linearGradient id="bimoGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="65%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <radialGradient id="bimoShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="120" cy="222" rx="46" ry="9" fill="url(#bimoShadow)" />

      {/* Animated whole body group */}
      <g className={mood === 'celebrate' ? 'bimo-celebrate-body' : undefined}>
        {/* Feet */}
        <ellipse cx="101" cy="210" rx="18" ry="10.5" fill="#134E4A" />
        <ellipse cx="98" cy="206.5" rx="9" ry="3.5" fill="#5EEAD4" opacity="0.4" />
        <ellipse cx="139" cy="210" rx="18" ry="10.5" fill="#134E4A" />
        <ellipse cx="136" cy="206.5" rx="9" ry="3.5" fill="#5EEAD4" opacity="0.4" />

        {/* Legs */}
        <rect x="94" y="190" width="14" height="16" rx="6" fill="#94A3B8" />
        <rect x="132" y="190" width="14" height="16" rx="6" fill="#94A3B8" />

        {/* Left arm */}
        <g
          className={mood === 'celebrate' ? 'bimo-celebrate-left' : undefined}
          transform={mood === 'celebrate' ? undefined : `translate(76 150) rotate(${leftArmRotate})`}
        >
          <rect x="-26" y="-8" width="30" height="14" rx="7" fill="#0D9488" />
          <circle cx="-28" cy="-1" r="10.5" fill="url(#bimoGold)" />
          <circle cx="-31" cy="-4" r="3" fill="#FEF9C3" opacity="0.7" />
        </g>

        {/* Right arm (waving / celebrating) */}
        <g
          className={
            mood === 'celebrate'
              ? 'bimo-celebrate-right'
              : mood === 'wave'
                ? 'bimo-wave-arm'
                : undefined
          }
          transform={
            mood === 'celebrate' || mood === 'wave'
              ? undefined
              : `translate(164 150) rotate(${waveRotate})`
          }
        >
          <rect x="-4" y="-8" width="31" height="14" rx="7" fill="#0D9488" />
          <circle cx="29" cy="-1" r="11" fill="url(#bimoGold)" />
          <circle cx="26" cy="-5" r="3" fill="#FEF9C3" opacity="0.75" />
        </g>

        {/* Torso */}
        <rect
          x="78"
          y="132"
          width="84"
          height="66"
          rx="28"
          fill="url(#bimoCreamTorso)"
          stroke="#99F6E4"
          strokeWidth="2"
        />
        {/* Chest badge BT */}
        <rect x="103" y="148" width="34" height="28" rx="9" fill="url(#bimoGold)" stroke="#FFFFFF" strokeWidth="2" />
        <text
          x="120"
          y="167"
          textAnchor="middle"
          fill="#16221E"
          fontSize="14"
          fontWeight="800"
          fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
        >
          BT
        </text>
        <path d="M90 185 Q120 196 150 185" stroke="#0F766E" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.85" />

        {/* Neck */}
        <rect x="107" y="122" width="26" height="14" rx="6" fill="#64748B" />

        {/* Head group (subtle curious tilt when thinking) */}
        <g className={mood === 'thinking' ? 'bimo-thinking-tilt' : undefined}>
          {/* Leafy sprout antenna (fresh Botanical Studio signature!) */}
          <g className="bimo-antenna-bob">
            <rect x="117" y="26" width="6" height="19" rx="3" fill="#0F766E" />
            <circle cx="120" cy="22" r="9" fill="url(#bimoGold)" />
            <circle cx="117" cy="19" r="3" fill="#FEF9C3" />
          </g>

          {/* Ear cups */}
          <rect x="47" y="76" width="14" height="28" rx="7" fill="url(#bimoGold)" />
          <rect x="179" y="76" width="14" height="28" rx="7" fill="url(#bimoGold)" />
          <circle cx="52" cy="90" r="3" fill="#0F766E" />
          <circle cx="188" cy="90" r="3" fill="#0F766E" />

          {/* Head outer */}
          <rect
            x="57"
            y="42"
            width="126"
            height="88"
            rx="32"
            fill="url(#bimoTealHead)"
            stroke="#5EEAD4"
            strokeWidth="2"
          />
          <path d="M84 52 C105 46, 135 46, 156 52" stroke="#99F6E4" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />

          {/* Screen bezel */}
          <rect x="70" y="57" width="100" height="60" rx="20" fill="url(#bimoScreen)" stroke="#334155" strokeWidth="2" />

          {/* Eyes based on mood */}
          {mood === 'happy' || mood === 'celebrate' ? (
            <>
              <path d="M88 85 C91 75, 103 75, 106 85" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <path d="M134 85 C137 75, 149 75, 152 85" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <g className="bimo-eyes-blink">
                <circle cx="97" cy="82" r="9" fill="#FFFFFF" />
                <circle cx="99" cy="79" r="4.5" fill="#0F172A" />
                <circle cx="101" cy="77" r="1.8" fill="#FFFFFF" />
                <circle cx="143" cy="82" r="9" fill="#FFFFFF" />
                <circle cx="145" cy="79" r="4.5" fill="#0F172A" />
                <circle cx="147" cy="77" r="1.8" fill="#FFFFFF" />
              </g>
              <path d="M136 69 L151 72" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <g className="bimo-eyes-blink">
              <circle cx="97" cy="82" r="9" fill="#FFFFFF" />
              <circle cx="97" cy="83" r="4.8" fill="#0F172A" />
              <circle cx="99.5" cy="80.5" r="2" fill="#FFFFFF" />
              <circle cx="143" cy="82" r="9" fill="#FFFFFF" />
              <circle cx="143" cy="83" r="4.8" fill="#0F172A" />
              <circle cx="145.5" cy="80.5" r="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Warm coral cheeks */}
          <ellipse cx="86" cy="96" rx="7" ry="4" fill="#FB7185" opacity="0.65" />
          <ellipse cx="154" cy="96" rx="7" ry="4" fill="#FB7185" opacity="0.65" />

          {/* Mouth */}
          {mood === 'celebrate' || mood === 'happy' ? (
            <path d="M109 94 C112 107, 128 107, 131 94 Z" fill="#FDE047" />
          ) : mood === 'thinking' ? (
            <path d="M111 98 Q120 94 129 99" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M109 95 Q120 105 131 95" stroke="#FDE047" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          )}

          {/* Optional Detective Hat */}
          {hat === 'detective' && (
            <g transform="translate(0 -12)">
              <ellipse cx="120" cy="57" rx="64" ry="12" fill="#78350F" stroke="#451A03" strokeWidth="2" />
              <path d="M74 56 C78 24, 162 24, 166 56 Z" fill="#92400E" stroke="#451A03" strokeWidth="2" />
              <rect x="75" y="45" width="90" height="8" rx="3" fill="#451A03" />
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};
