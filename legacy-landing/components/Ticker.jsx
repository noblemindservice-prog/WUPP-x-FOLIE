// WERK — Infinite pill ticker
// Items can be strings or [iconKey, label] tuples. Renders each as a white rounded pill
// with an icon at the start, scrolling continuously.
const TickerIcon = ({ name, size = 18 }) => {
  const stroke = "#0a0a0a";
  const sw = 1.8;
  const ic = {
    bolt:    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" fill="none"/>,
    pulse:   <path d="M3 12h4l2-7 4 14 2-7h6" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    spark:   <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" stroke={stroke} strokeWidth={sw} strokeLinecap="round" fill="none"/></>,
    phone:   <><rect x="7" y="3" width="10" height="18" rx="2" stroke={stroke} strokeWidth={sw} fill="none"/><circle cx="12" cy="18" r="0.9" fill={stroke}/></>,
    shield:  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" fill="none"/>,
    flag:    <><path d="M5 21V4" stroke={stroke} strokeWidth={sw} strokeLinecap="round"/><path d="M5 4h12l-2 4 2 4H5" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" fill="none"/></>,
    chart:   <path d="M3 3v18h18M7 14l4-4 4 3 5-7" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none"/>,
    plus:    <path d="M12 5v14M5 12h14" stroke={stroke} strokeWidth={sw} strokeLinecap="round"/>,
    cog:     <><circle cx="12" cy="12" r="3" stroke={stroke} strokeWidth={sw} fill="none"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.3 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" stroke={stroke} strokeWidth={sw} strokeLinejoin="round" fill="none"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {ic[name] || ic.plus}
    </svg>
  );
};

const Ticker = ({ items }) => {
  // Normalise each item into { icon, label }
  const norm = items.map((it) =>
    Array.isArray(it) ? { icon: it[0], label: it[1] } : { icon: 'plus', label: it }
  );
  const render = [...norm, ...norm]; // double for seamless -50% loop
  return (
    <div className="pill-ticker" aria-hidden="true">
      <div className="pill-ticker-track">
        {render.map((it, i) => (
          <span className="pill-ticker-item" key={i}>
            <TickerIcon name={it.icon} size={18} />
            <span>{it.label}</span>
          </span>
        ))}
      </div>
    </div>
  );
};
window.Ticker = Ticker;
