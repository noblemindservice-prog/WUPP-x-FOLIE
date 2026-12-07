// WUPP × FOLIE — Ablauf (three numbered steps)
const Process = ({ lang }) => {
  const t = {
    eyebrow: 'Ablauf',
    title: 'Drei Schritte zur neuen Optik.',
    steps: [
      { n: '01', title: 'Beratung & Farbwahl', body: 'Wir besprechen Wunschoptik, Folie und Farbton — mit echten Mustern zum Anfassen im Studio.' },
      { n: '02', title: 'Vorbereitung & Reinigung', body: 'Das Fahrzeug wird gründlich gereinigt, entfettet und Bauteil für Bauteil vorbereitet.' },
      { n: '03', title: 'Folierung & Übergabe', body: 'Präzise verlegt, versiegelt und final geprüft — Sie holen Ihr Fahrzeug frisch foliert ab.' },
    ],
  };

  const Illus = ({ kind }) => {
    if (kind === '01') return (
      <div className="proc-illu">
        <svg viewBox="0 0 300 220" width="80%">
          <g stroke="#0a0a0a" strokeWidth="1.4" fill="none">
            <path d="M150 110 L40 40 M150 110 L260 40 M150 110 L40 180 M150 110 L260 180" strokeDasharray="4 5"/>
          </g>
          <g fill="#fff" stroke="#0a0a0a" strokeWidth="1.4">
            <rect x="22" y="22" width="36" height="36" rx="6"/>
            <rect x="242" y="22" width="36" height="36" rx="6"/>
            <rect x="22" y="162" width="36" height="36" rx="6"/>
            <rect x="242" y="162" width="36" height="36" rx="6"/>
          </g>
          <g fill="#0a0a0a">
            <circle cx="40" cy="40" r="3"/><circle cx="260" cy="40" r="3"/>
            <circle cx="40" cy="180" r="3"/><circle cx="260" cy="180" r="3"/>
          </g>
          <rect x="120" y="80" width="60" height="60" rx="14" fill="#0a0a0a"/>
          <path d="M138 100 L146 132 L150 116 L154 132 L162 100" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      </div>
    );
    if (kind === '02') return (
      <div className="proc-illu">
        <div className="proc-radar">
          <div className="blip ok" style={{ top: '30%', left: '60%' }} />
          <div className="blip ok" style={{ top: '55%', left: '38%' }} />
          <div className="blip warn" style={{ top: '70%', left: '70%' }} />
          <div className="blip fault" style={{ top: '20%', left: '40%' }} />
        </div>
      </div>
    );
    if (kind === '03') return (
      <div className="proc-illu proc-predict">
        <svg viewBox="0 0 300 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="procFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#0a0a0a" stopOpacity="0.10"/>
              <stop offset="1" stopColor="#0a0a0a" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <line x1="0" y1="50" x2="300" y2="50" stroke="#e6e6e6" strokeDasharray="3 4"/>
          <line x1="0" y1="120" x2="300" y2="120" stroke="#e6e6e6" strokeDasharray="3 4"/>
          <path d="M0 150 C60 130, 100 120, 140 110 S 220 80, 260 50" stroke="#0a0a0a" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M0 150 C60 130, 100 120, 140 110 S 220 80, 260 50 L260 200 L0 200 Z" fill="url(#procFill)"/>
          <circle cx="260" cy="50" r="5" fill="#0a0a0a"/>
          <g transform="translate(224 14)">
            <rect width="74" height="22" rx="5" fill="#0a0a0a"/>
            <text x="37" y="15" fontSize="10" textAnchor="middle" fill="#fff" fontFamily="DM Mono, monospace" letterSpacing="1.4">FERTIG</text>
          </g>
        </svg>
      </div>
    );
    return null;
  };

  return (
    <section className="block" id="process">
      <div className="container">
        <div className="section-head">
          <Reveal><span className="tag-pill"><span className="dot"></span><span className="tag">{t.eyebrow}</span></span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
        </div>
        <div className="process">
          {t.steps.map((s, i) => (
            <Reveal key={i} delay={i * 100} className="process-step">
              <div className="num">{s.n}</div>
              <div className="img"><Illus kind={s.n} /></div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
window.Process = Process;
