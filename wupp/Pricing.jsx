// WUPP × FOLIE — Leistungspakete (Preis auf Anfrage)
const Pricing = ({ lang }) => {
  const t = {
    eyebrow: 'Pakete',
    title: 'Faire Preise. Keine Überraschungen.',
    lede: 'Jedes Fahrzeug ist anders. Sie bekommen ein individuelles Festpreis-Angebot nach kostenloser Besichtigung.',
    note: 'Preis auf Anfrage',
    tiers: [
      { name: 'Teilfolierung', desc: 'Dach, Spiegel, Akzente oder Chrome Delete — der schnelle neue Look.', features: ['Chrome Delete', 'Dach- & Spiegelfolierung', 'Akzent- & Teilfolierung', 'Termin online'], cta: 'Anfrage senden' },
      { name: 'Vollfolierung', desc: 'Komplette Farbfolierung in Wunschfarbe — Matt, Glanz oder Satin.', features: ['Komplette Vollfolierung', 'Farbe nach Wahl (3M / Avery)', 'Griffe, Spiegel & Kanten inklusive', 'Versiegelung der Nähte', '5 Jahre Garantie', 'Ersatzwagen auf Wunsch'], cta: 'Termin buchen', popular: 'Beliebt' },
      { name: 'Rundum-Schutz', desc: 'Vollfolierung plus Lackschutz und Scheibentönung — das Komplettpaket.', features: ['Vollfolierung + PPF', 'Lackschutz Front & Kanten', 'Scheibentönung nach StVZO', 'Keramikversiegelung', 'Premium-Materialien', 'Beratung vor Ort'], cta: 'Beratung anfragen' },
    ],
  };

  return (
    <section className="block bg-soft" id="pricing">
      <div className="container">
        <div className="section-head">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
          <Reveal delay={160}><p className="section-lede">{t.lede}</p></Reveal>
        </div>

        <div className="pricing-grid">
          {t.tiers.map((tier, i) => {
            const featured = i === 1;
            const checkColor = featured ? '#0a0a0a' : '#8FD400';
            return (
              <Reveal key={i} delay={i * 80} className={`tier ${featured ? 'featured' : ''}`}>
                <div className="tier-head">
                  <span className="tier-name">{tier.name}</span>
                  {tier.popular && <span className="tier-pop">{tier.popular}</span>}
                </div>
                <p className="tier-desc">{tier.desc}</p>
                <div className="price"><span>Custom</span></div>
                <div className="price-meta">{t.note}</div>
                <ul>
                  {tier.features.map((f, j) => (
                    <li key={j}>
                      <svg viewBox="0 0 24 24" fill="none">
                        <path d="M5 12l4 4 10-10" stroke={checkColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="cta-spot">
                  <Button kind={featured ? 'secondary' : 'primary'} href="#contact">{tier.cta}</Button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
window.Pricing = Pricing;
