// WUPP × FOLIE — Vergleich
const Comparison = ({ lang }) => {
  const t = {
    eyebrow: 'Vergleich',
    title: 'Profi-Studio vs. Do-it-yourself',
    head: ['Kriterium', 'WUPP × FOLIE', 'Selbst'],
    rows: [
      'Blasenfreies, sauberes Ergebnis',
      'Präzise Kanten & Umschläge',
      'Markenfolien (3M, Avery, KPMF)',
      'Garantie auf die Verarbeitung',
      'Reversibel & lackschonend',
      'Scheibentönung nach StVZO',
      'Festpreis ohne Überraschungen',
    ],
    werk: [true, true, true, true, true, true, true],
    trad: [false, false, false, false, true, false, false],
  };
  const Yes = () => (
    <span className="icon-yes"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
  );
  const No = () => (
    <span className="icon-no"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12 M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span>
  );
  return (
    <section className="block" id="compare">
      <div className="container">
        <div className="section-head">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
        </div>
        <Reveal>
          <div className="compare-card">
            <div className="compare-row head">
              <span>{t.head[0]}</span>
              <span className="col-werk">{t.head[1]}</span>
              <span className="col-trad">{t.head[2]}</span>
            </div>
            {t.rows.map((label, i) => (
              <div className="compare-row" key={i}>
                <span>{label}</span>
                <span className="col-werk">{t.werk[i] ? <Yes /> : <No />}</span>
                <span className="col-trad">{t.trad[i] ? <Yes /> : <No />}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
window.Comparison = Comparison;
