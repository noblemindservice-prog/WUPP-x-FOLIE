// WUPP × FOLIE — Leistungen grid (2x2 with tilt)
const useTilt = (max = 5) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-2px)`;
    };
    const onLeave = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, [max]);
  return ref;
};

const FeatureCard = ({ id, title, body, viz }) => {
  const ref = useTilt(4);
  return (
    <div ref={ref} className="feature-card">
      <div>
        <div className="feature-meta">
          <span className="feature-id">{id}</span>
          <span className="feature-icon-box">{viz.icon}</span>
        </div>
        <div className="feature-visual">{viz.body}</div>
      </div>
      <div>
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </div>
  );
};

const Features = ({ lang }) => {
  const t = {
    eyebrow: 'Leistungen',
    title: 'Alles rund um die Folie',
    lede: 'Vier Kernleistungen aus dem Studio — sauber, präzise, aus einer Hand.',
    cards: [
      { id: '01 — Voll', title: 'Vollfolierung', body: 'Komplette Neugestaltung Ihres Fahrzeugs — Matt, Glanz oder Satin, millimetergenau verlegt.' },
      { id: '02 — Farbe', title: 'Farbwechsel', body: 'Neue Optik ohne Lackieren. Reversibel, lackschonend und in hunderten Farbtönen.' },
      { id: '03 — Schutz', title: 'Lackschutzfolie (PPF)', body: 'Transparente Schutzfolie gegen Steinschlag und Kratzer — unsichtbarer Schutz für den Lack.' },
      { id: '04 — Glas', title: 'Scheibentönung', body: 'Fachgerechte Tönung nach StVZO — mehr Privatsphäre und weniger Hitze im Innenraum.' },
    ],
  };

  const Icon = ({ d }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d={d} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const MachineGrid = () => {
    const cells = Array.from({ length: 56 });
    const onMap = { 3:1, 5:1, 8:1, 12:1, 17:1, 22:1, 24:1, 29:1, 33:1, 38:1, 42:1, 47:1, 51:1, 55:1 };
    const warnMap = { 14:1, 26:1, 41:1 };
    return (
      <div className="viz-machine-grid">
        {cells.map((_, i) => (<div key={i} className={`cell ${onMap[i] ? 'on' : ''} ${warnMap[i] ? 'warn' : ''}`} />))}
      </div>
    );
  };
  const PredictChart = () => (
    <div className="viz-predict">
      <svg viewBox="0 0 320 180" preserveAspectRatio="none">
        <defs>
          <linearGradient id="predfill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0a0a0a" stopOpacity="0.12"/>
            <stop offset="1" stopColor="#0a0a0a" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <line x1="0" y1="60" x2="320" y2="60" stroke="#e6e6e6" strokeDasharray="3 4"/>
        <line x1="0" y1="120" x2="320" y2="120" stroke="#e6e6e6" strokeDasharray="3 4"/>
        <path d="M0 130 L40 120 L80 110 L120 95 L160 90 L200 70 L240 65" stroke="#0a0a0a" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <path d="M240 65 L280 38 L320 12" stroke="#0a0a0a" strokeWidth="2" strokeDasharray="4 4" fill="none" strokeLinecap="round"/>
        <path d="M0 130 L40 120 L80 110 L120 95 L160 90 L200 70 L240 65 L240 180 L0 180 Z" fill="url(#predfill)"/>
        <circle cx="240" cy="65" r="4" fill="#0a0a0a"/>
        <circle cx="240" cy="65" r="9" fill="none" stroke="#0a0a0a" strokeWidth="1.4" opacity="0.4"/>
      </svg>
      <div className="marker" style={{ top: 18, right: 22 }}>Steinschlag-Schutz</div>
    </div>
  );
  const PhoneMock = () => (
    <div className="viz-phone">
      <div className="device">
        <div className="screen">
          <div className="row"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
          <div className="row warn"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
          <div className="row"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
          <div className="row fault"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
          <div className="row"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
          <div className="row"><span className="led"></span><span className="barTxt"></span><span className="pillTxt"></span></div>
        </div>
      </div>
    </div>
  );
  const Analytics = () => (
    <div className="viz-analytics">
      {[['Sicht', 92, 92], ['Hitze −', 78, 78], ['UV −', 84, 84], ['Optik', 96, 96]].map(([lbl, w, pct], i) => (
        <div className="row" key={i}>
          <span className="lbl">{lbl}</span>
          <span className="track"><span className="fill" style={{ width: w + '%', animationDelay: (i*120)+'ms' }} /></span>
          <span className="pct">{pct}%</span>
        </div>
      ))}
    </div>
  );

  const vizs = [
    { icon: <Icon d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>, body: <MachineGrid /> },
    { icon: <Icon d="M3 17l6-6 4 4 8-8M14 7h7v7"/>, body: <PredictChart /> },
    { icon: <Icon d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M11 18h2"/>, body: <PhoneMock /> },
    { icon: <Icon d="M3 3v18h18M7 14l4-4 4 3 5-7"/>, body: <Analytics /> },
  ];

  return (
    <section className="block bg-soft" id="features">
      <div className="container">
        <div className="section-head">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
          <Reveal delay={160}><p className="section-lede">{t.lede}</p></Reveal>
        </div>
        <div className="features-grid">
          {t.cards.map((c, i) => (
            <Reveal key={i} delay={i * 80}>
              <FeatureCard id={c.id} title={c.title} body={c.body} viz={vizs[i]} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
window.Features = Features;
