// WUPP × FOLIE — "Warum Kunden uns wählen" three cards
const WhyWerk = ({ lang }) => {
  const t = {
    eyebrow: 'Vorteile',
    title: 'Warum Kunden uns wählen',
    lede: 'Drei Gründe, warum Ihr Fahrzeug bei uns in den besten Händen ist.',
    cards: [
      { title: 'Handarbeit vom Fachbetrieb', body: 'Jede Folie sitzt millimetergenau — an Kanten, Griffen und Sicken. Präzision, die man sieht und die bleibt.', viz: 'counter' },
      { title: 'Premium-Folien', body: 'Wir verarbeiten ausschließlich Markenfolien von 3M, Avery und KPMF — für Farbe, die hält.', viz: 'bars' },
      { title: 'Alles aus einer Hand', body: 'Beratung, Folierung, Scheibentönung und Lackschutz — komplett bei uns im Studio in Wuppertal.', viz: 'sync' },
    ],
    chips: ['3M & Avery', 'KPMF', 'Fachbetrieb', 'Made in Wuppertal', '5 Jahre Garantie', 'Termin online'],
  };

  const Viz = ({ kind }) => {
    if (kind === 'counter') {
      return (
        <div className="visual">
          <span className="viz-arrow-down">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M7 7L17 17 M17 9V17H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Zufrieden
          </span>
          <div className="viz-counter"><Counter to={98} duration={1600} /><span className="pct">%</span></div>
        </div>
      );
    }
    if (kind === 'bars') {
      const heights = [40, 64, 88, 76, 92, 100];
      return (
        <div className="visual">
          <div className="viz-bars">
            {heights.map((h, i) => (
              <div key={i} className={`bar ${i < 2 ? 'muted' : ''}`} style={{ height: h + '%', animationDelay: (i * 90) + 'ms' }} />
            ))}
          </div>
        </div>
      );
    }
    if (kind === 'sync') {
      return (
        <div className="visual">
          <div className="viz-sync">
            <div className="ring" />
            <div className="node n1"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="12" rx="2" stroke="#0a0a0a" strokeWidth="1.6"/><path d="M8 18v2h8v-2" stroke="#0a0a0a" strokeWidth="1.6"/></svg></div>
            <div className="node n2"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="7" y="3" width="10" height="18" rx="2" stroke="#0a0a0a" strokeWidth="1.6"/><circle cx="12" cy="18" r="0.8" fill="#0a0a0a"/></svg></div>
            <div className="node n3"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="11" rx="2" stroke="#0a0a0a" strokeWidth="1.6"/></svg></div>
            <div className="center"><WerkLogoMark size={22} color="#fff" /></div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="block" id="why">
      <div className="container">
        <div className="section-head">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
          <Reveal delay={160}><p className="section-lede">{t.lede}</p></Reveal>
        </div>
        <div className="why-grid">
          {t.cards.map((c, i) => (
            <Reveal key={i} delay={i * 80} className="why-card">
              <Viz kind={c.viz} />
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={240}>
          <div className="pill-row">
            {t.chips.map((c, i) => (
              <span className="chip" key={i}>
                <svg viewBox="0 0 24 24" fill="none"><path d="M5 12l4 4 10-10" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
window.WhyWerk = WhyWerk;
