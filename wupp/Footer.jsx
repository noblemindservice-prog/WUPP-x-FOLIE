// WUPP × FOLIE — CTA banner + footer
const CTABanner = ({ lang }) => (
  <section className="block" id="contact" style={{ paddingTop: 0 }}>
    <div className="container">
      <Reveal>
        <div className="cta-banner">
          <img className="cta-photo" src="assets/car-rs5.png" alt="Foliertes Fahrzeug" aria-hidden="true" />
          <span className="hero-tag" style={{ position:'relative', zIndex:1 }}>
            <span className="pulse"></span>
            Bereit für den neuen Look
          </span>
          <h2 className="display-section" style={{ position: 'relative' }}>Sehen Sie Ihr Auto in neuer Folie.</h2>
          <p className="section-lede" style={{ margin: '0 auto 36px', position: 'relative' }}>
            Kostenlose Beratung im Studio. Wir zeigen Ihnen Farbmuster und machen Ihnen ein Festpreis-Angebot.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
            <Button kind="primary">Termin buchen</Button>
            <Button kind="on-dark-secondary" icon={false}>Anfrage senden</Button>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Footer = ({ lang, setLang }) => {
  const t = {
    tagline: 'Ihr Folierer im Tal. Fahrzeugfolierung in Handarbeit — aus Wuppertal.',
    cols: [
      ['Leistungen', [['Vollfolierung', '#features'], ['Farbwechsel', '#pricing'], ['Lackschutz (PPF)', '#features'], ['Scheibentönung', '#features']]],
      ['Studio', [['Über uns', '#'], ['Kontakt', '#contact'], ['Anfahrt', '#'], ['Galerie', '#']]],
      ['Service', [['Farbmuster', '#'], ['Garantie', '#'], ['Pflegehinweise', '#'], ['FAQ', '#faq']]],
      ['Rechtliches', [['Impressum', '#'], ['Datenschutz', '#'], ['AGB', '#'], ['Widerruf', '#']]],
    ],
    copy: '© 2026 WUPP × FOLIE. Alle Rechte vorbehalten.',
    legal: ['Impressum', 'Datenschutz', 'AGB', 'Cookie-Einstellungen'],
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <div className="logo">
              <span className="mark"><WerkLogoMark size={20} color="#fff" /></span>
              <span className="word">WUPP × FOLIE</span>
            </div>
            <p>{t.tagline}</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
              <a href="#" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8c0-.6.4-1 1-1z"/></svg></a>
              <a href="#" aria-label="TikTok"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.1 1.7 3.7 3.8 4v3c-1.4 0-2.7-.4-3.8-1.1V15a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.1a3 3 0 1 0 2 2.8V3h3z"/></svg></a>
              <a href="#" aria-label="WhatsApp"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0 1 12 4zm-2.8 4c-.2 0-.5 0-.7.4-.2.4-.9 1-.9 2.3s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4 .7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3-.3-.2-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.6.9-.8 1-.1.2-.3.2-.5.1-.3-.2-1.1-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5z"/></svg></a>
            </div>
          </div>
          {t.cols.map(([title, links], i) => (
            <div className="footer-col" key={i}>
              <h5>{title}</h5>
              <ul>{links.map(([l, h], j) => <li key={j}><a href={h}>{l}</a></li>)}</ul>
            </div>
          ))}
        </div>

        <img className="footer-logo" src="assets/wupp-logo.png" alt="WUPP × FOLIE — Ihr Folierer im Tal" />

        <div className="footer-bottom">
          <span>{t.copy}</span>
          <div className="footer-legal">{t.legal.map((l, i) => <a href="#" key={i}>{l}</a>)}</div>
          <div className="lang-toggle">
            <button className={lang==='de' ? 'active' : ''} onClick={() => setLang('de')}>DE</button>
            <button className={lang==='en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

window.CTABanner = CTABanner;
window.Footer = Footer;
