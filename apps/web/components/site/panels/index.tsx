/**
 * The source build filled fourteen image slots with photographs — clippers, combs, a razor, hair.
 * Three of this studio's own photos survived truncation (Task 3); the rest are drawn here, in the
 * brand palette, rather than borrowed from a trade this site has nothing to do with.
 *
 * Each panel fills its container and is decorative: aria-hidden, no text.
 */
type PanelProps = { className?: string };

const base = {
  width: '100%',
  height: '100%',
  display: 'block',
} as const;

/** Vinyl stretched over a curve: the film's own subject. */
export function FilmPanel({ className }: PanelProps) {
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="film-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset="0.45" stopColor="#2e2e2e" />
          <stop offset="0.55" stopColor="#3a3a3a" />
          <stop offset="1" stopColor="#141414" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#film-sheen)" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${-40 + i * 52} 300 C ${20 + i * 52} 210, ${60 + i * 52} 110, ${140 + i * 52} 0`}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1.5"
          fill="none"
        />
      ))}
      <path
        d="M0 196 C 110 160, 240 150, 400 104"
        stroke="var(--lime)"
        strokeWidth="2"
        fill="none"
        opacity="0.75"
      />
    </svg>
  );
}

/** The squeegee pass: the single gesture the whole craft rests on. */
export function SqueegeePanel({ className }: PanelProps) {
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="300" fill="#121212" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x="0" y={i * 19} width="400" height="9" fill="rgba(255,255,255,0.035)" />
      ))}
      <g transform="rotate(-18 200 150)">
        <rect x="52" y="140" width="296" height="13" rx="6" fill="var(--lime)" opacity="0.9" />
        <rect x="52" y="153" width="296" height="30" rx="4" fill="rgba(255,255,255,0.1)" />
      </g>
    </svg>
  );
}

/** Carbon weave, for the protection slots. */
export function WeavePanel({ className }: PanelProps) {
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* 2×2 twill: each tile is a bundle of fibres, so the weave reads at a distance */}
        <pattern id="weave" width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" fill="#111111" />
          <g fill="#2f2f2f">
            <rect width="23" height="23" />
            <rect x="25" y="25" width="23" height="23" />
          </g>
          <g stroke="#3f3f3f" strokeWidth="1.2" opacity="0.9">
            {[3, 8, 13, 18].map((o) => (
              <line key={`a${o}`} x1={o} y1="0" x2={o} y2="23" />
            ))}
            {[28, 33, 38, 43].map((o) => (
              <line key={`b${o}`} x1={o} y1="25" x2={o} y2="48" />
            ))}
            {[28, 33, 38, 43].map((o) => (
              <line key={`c${o}`} x1="0" y1={o} x2="23" y2={o} />
            ))}
            {[3, 8, 13, 18].map((o) => (
              <line key={`d${o}`} x1="25" y1={o} x2="48" y2={o} />
            ))}
          </g>
        </pattern>
        <linearGradient id="weave-sheen" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.42" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.52" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="0.62" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#weave)" />
      <rect width="400" height="300" fill="url(#weave-sheen)" />
      {/* the film's cut edge, lifted off the panel */}
      <path
        d="M0 236 C 118 214, 236 250, 400 196"
        stroke="var(--lime)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M0 246 C 118 224, 236 260, 400 206"
        stroke="#000000"
        strokeWidth="10"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

/** Tinted glass, stepping from clear to dark the way a film's VLT does. */
export function TintPanel({ className }: PanelProps) {
  const steps = [
    { vlt: '70', o: 0.16 },
    { vlt: '50', o: 0.38 },
    { vlt: '35', o: 0.58 },
    { vlt: '20', o: 0.76 },
    { vlt: '05', o: 0.92 },
  ];
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tint-sky" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#9aa3a8" />
          <stop offset="0.55" stopColor="#5d6468" />
          <stop offset="1" stopColor="#2b2f31" />
        </linearGradient>
        <linearGradient id="tint-flare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* the view through the glass, then the film laid over it one grade at a time */}
      <rect width="400" height="300" fill="url(#tint-sky)" />
      {steps.map((s, i) => (
        <rect key={s.vlt} x={i * 80} width="80" height="300" fill="#05070a" opacity={s.o} />
      ))}
      <rect width="400" height="300" fill="url(#tint-flare)" />
      {steps.map((s, i) => (
        <g key={`m${s.vlt}`}>
          <rect x={i * 80 + 0.5} y="212" width="79" height="1" fill="var(--lime)" opacity="0.8" />
          <text
            x={i * 80 + 10}
            y="236"
            fill="var(--lime)"
            fontSize="13"
            fontFamily="ui-monospace, monospace"
            letterSpacing="1"
          >
            {s.vlt}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Chrome, for the headline slots that used to hold a portrait. */
export function ChromePanel({ className }: PanelProps) {
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chrome-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.2" stopColor="#e2e5ea" />
          <stop offset="0.46" stopColor="#a9afb9" />
          <stop offset="0.56" stopColor="#f4f5f7" />
          <stop offset="0.74" stopColor="#8f95a1" />
          <stop offset="1" stopColor="#d4d7dd" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#chrome-panel)" />
      <rect width="400" height="300" fill="#0a0a0a" opacity="0.52" />
      <path
        d="M0 220 C 120 190, 260 206, 400 160"
        stroke="var(--lime)"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}
