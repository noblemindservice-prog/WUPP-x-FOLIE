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
        <pattern id="weave" width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill="#161616" />
          <rect width="13" height="13" fill="#232323" />
          <rect x="14" y="14" width="13" height="13" fill="#232323" />
          <rect x="14" width="13" height="13" fill="#1b1b1b" />
          <rect y="14" width="13" height="13" fill="#1b1b1b" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#weave)" />
      <rect width="400" height="300" fill="var(--lime)" opacity="0.07" />
    </svg>
  );
}

/** Tinted glass, stepping from clear to dark the way a film's VLT does. */
export function TintPanel({ className }: PanelProps) {
  return (
    <svg
      className={className}
      style={base}
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="300" fill="#2a2d2b" />
      {[0.08, 0.26, 0.48, 0.72, 0.9].map((o, i) => (
        <rect key={i} x={i * 80} width="80" height="300" fill="#060606" opacity={o} />
      ))}
      <rect x="0" y="148" width="400" height="2" fill="var(--lime)" opacity="0.55" />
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
