import React, { useEffect, useRef, useState } from 'react';

/**
 * React Bits inspired SplitText: crisp staggered word-by-word reveal.
 */
interface SplitTextProps {
  text: string;
  className?: string;
  delayMs?: number;
  staggerMs?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({
  text,
  className = '',
  delayMs = 40,
  staggerMs = 55,
}) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="split-word mr-[0.26em] last:mr-0"
          style={{ animationDelay: `${delayMs + idx * staggerMs}ms` }}
        >
          {word}
        </span>
      ))}
    </span>
  );
};

/**
 * React Bits inspired ShinyText: subtle diagonal sheen across accent copy.
 */
export const ShinyText: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => <span className={`shiny-text ${className}`}>{children}</span>;

/**
 * React Bits inspired SpotlightCard: pointer-following radial glow on hover.
 */
interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
    onMouseMove?.(e);
  };

  return (
    <div onMouseMove={handleMove} className={`spotlight-card ${className}`} {...rest}>
      {children}
    </div>
  );
};

/**
 * React Bits inspired CountUp: smooth ease-out counter for tabular numerals.
 */
interface CountUpProps {
  to: number;
  durationMs?: number;
  suffix?: string;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  durationMs = 700,
  suffix = '',
  className = '',
}) => {
  const [val, setVal] = useState(to);
  const prevRef = useRef(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVal(to);
      return;
    }

    const startVal = prevRef.current;
    const delta = to - startVal;
    if (delta === 0) return;

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - startTime) / durationMs));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(startVal + delta * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = to;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [to, durationMs]);

  return (
    <span className={`tabular-nums ${className}`}>
      {val}
      {suffix}
    </span>
  );
};

/**
 * React Bits inspired MagneticButton: subtle compositor-only pointer pull.
 */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  children: React.ReactNode;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  strength = 6,
  children,
  className = '',
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
    onMouseMove?.(e);
  };

  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };

  return (
    <button
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        ...style,
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 80ms ease-out',
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
};

/**
 * Playful celebratory confetti burst (pure CSS compositor transforms, auto-clears).
 */
interface ConfettiBurstProps {
  triggerKey: number | string;
  count?: number;
  spread?: 'compact' | 'wide';
  className?: string;
}

const CONFETTI_COLORS = [
  '#f59e0b', // amber
  '#10b981', // emerald
  '#0d9488', // teal
  '#fb7185', // coral rose
  '#38bdf8', // sky
  '#fde047', // warm yellow
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  triggerKey,
  count = 18,
  spread = 'compact',
  className = '',
}) => {
  const [activeKey, setActiveKey] = useState<number | string | null>(null);

  useEffect(() => {
    if (!triggerKey) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setActiveKey(triggerKey);
    const id = window.setTimeout(() => setActiveKey(null), 1150);
    return () => window.clearTimeout(id);
  }, [triggerKey]);

  if (!activeKey) return null;

  const pieces = Array.from({ length: count }, (_, i) => {
    const seed = (i * 137.508) % 360;
    const rad = (seed * Math.PI) / 180;
    const maxDist = spread === 'wide' ? 220 : 120;
    const minDist = spread === 'wide' ? 70 : 42;
    const dist = minDist + ((i * 29) % Math.max(20, maxDist - minDist));
    const tx = Math.cos(rad) * dist;
    const ty = Math.sin(rad) * dist - (spread === 'wide' ? 40 : 30);
    const rot = (i % 2 === 0 ? 1 : -1) * (180 + (i * 47) % 260);
    const isStar = i % 4 === 0;
    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const dur = 760 + (i % 5) * 90;
    const delay = (i % 4) * 28;
    return { tx, ty, rot, isStar, color, dur, delay, idx: i };
  });

  return (
    <div
      key={activeKey}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      {pieces.map((p) => (
        <span
          key={p.idx}
          className="animate-confetti-shoot absolute left-1/2 top-1/2"
          style={
            {
              '--tx': `${p.tx.toFixed(0)}px`,
              '--ty': `${p.ty.toFixed(0)}px`,
              '--rot': `${p.rot}deg`,
              '--dur': `${p.dur}ms`,
              animationDelay: `${p.delay}ms`,
              color: p.color,
            } as React.CSSProperties
          }
        >
          {p.isStar ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
          ) : (
            <span
              className="block rounded-xs"
              style={{
                width: p.idx % 3 === 0 ? 10 : 7,
                height: p.idx % 3 === 0 ? 5 : 7,
                backgroundColor: p.color,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
};

/**
 * Playful floating praise badge (+1 Bintang / Hebat!) popping above an answered item.
 */
interface FloatingRewardBadgeProps {
  triggerKey: number | string;
  label: string;
}

export const FloatingRewardBadge: React.FC<FloatingRewardBadgeProps> = ({
  triggerKey,
  label,
}) => {
  const [visibleKey, setVisibleKey] = useState<number | string | null>(null);

  useEffect(() => {
    if (!triggerKey) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    setVisibleKey(triggerKey);
    const id = window.setTimeout(() => setVisibleKey(null), 1000);
    return () => window.clearTimeout(id);
  }, [triggerKey]);

  if (!visibleKey) return null;

  return (
    <span
      key={visibleKey}
      aria-hidden="true"
      className="animate-floating-badge pointer-events-none select-none absolute -top-2 left-1/2 z-30 whitespace-nowrap font-display font-extrabold text-xs sm:text-sm px-3 py-1 rounded-full bg-amber-300 text-slate-900 shadow-md border border-amber-400"
    >
      {label}
    </span>
  );
};

/**
 * Interactive click-to-jump wrapper for Bimo mascot (delightful Easter egg for kids).
 */
interface InteractiveMascotProps {
  children: React.ReactNode;
  className?: string;
}

export const InteractiveMascot: React.FC<InteractiveMascotProps> = ({
  children,
  className = '',
}) => {
  const [jumpCount, setJumpCount] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setJumpCount((c) => c + 1)}
      aria-label="Ajak Bimo melompat"
      className={`group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full transition-transform hover:scale-105 ${className}`}
    >
      <div
        key={jumpCount}
        className={jumpCount > 0 ? 'animate-mascot-jump' : 'animate-float-gentle'}
      >
        {children}
      </div>
    </button>
  );
};

