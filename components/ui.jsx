// WERK — UI primitives & icons
// Reusable atoms: Button, Tag, Logo, Icon. Exported to window.

const WerkLogoMark = ({ size = 18, color = '#fff' }) => (
  <svg viewBox="0 0 64 64" style={{ width: size, height: size }} aria-hidden="true">
    <path d="M12 18 L20 46 L32 28 L44 46 L52 18"
      stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const WerkLogo = ({ light = false, size = 32, showWord = true }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <div style={{
      width: size, height: size, borderRadius: size * 0.26,
      background: light ? '#ffffff' : '#0a0a0a',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <WerkLogoMark size={size * 0.56} color={light ? '#0a0a0a' : '#ffffff'} />
    </div>
    {showWord && (
      <span style={{
        fontWeight: 700, fontSize: size * 0.55,
        letterSpacing: '-0.025em',
        color: light ? '#ffffff' : '#0a0a0a',
      }}>WERK</span>
    )}
  </div>
);

// Lucide icon helper. Lucide is loaded globally via <script src="lucide">.
// We render an <i data-lucide> and call lucide.createIcons() after mount.
const LucideIcon = ({ name, size = 18, stroke = 1.75, color, style }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      window.lucide.createIcons({
        nameAttr: 'data-lucide',
        attrs: { 'stroke-width': stroke, width: size, height: size },
      });
    }
  });
  return (
    <i ref={ref} data-lucide={name}
      style={{ display: 'inline-flex', width: size, height: size, color, ...style }} />
  );
};

const Tag = ({ children, dot = true, dark = false }) => (
  <span className="tag-pill" style={dark ? {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: '#fff',
    backdropFilter: 'blur(14px)',
  } : {}}>
    {dot && <span className="dot" style={dark ? { background: '#fff' } : {}}></span>}
    <span className="tag" style={dark ? { color: '#fff' } : {}}>{children}</span>
  </span>
);

const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="arrow" aria-hidden="true">
    <path d="M7 17 L17 7 M9 7 H17 V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Button = ({ kind = 'primary', children, href, onClick, icon = true, size, style }) => {
  const cls = `btn btn-${kind}${size === 'sm' ? ' btn-sm' : ''}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight />}
    </>
  );
  if (href) return <a className={cls} href={href} style={style} onClick={onClick}>{inner}</a>;
  return <button className={cls} onClick={onClick} style={style}>{inner}</button>;
};

// Reveal-on-scroll wrapper
const Reveal = ({ children, delay = 0, as: Tag = 'div', className = '', style, ...rest }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); obs.unobserve(el); } });
    }, { rootMargin: '-10% 0px -10% 0px', threshold: 0.05 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`}
      style={{ ...style, '--reveal-delay': delay + 'ms' }} {...rest}>
      {children}
    </Tag>
  );
};

// Counter that counts from 0 → target when in view
const Counter = ({ to, suffix = '', duration = 1400, decimals = 0 }) => {
  const [val, setVal] = React.useState(0);
  const ref = React.useRef(null);
  const startedRef = React.useRef(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(to * eased);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
};

Object.assign(window, { WerkLogoMark, WerkLogo, LucideIcon, Tag, Button, ArrowUpRight, Reveal, Counter });
