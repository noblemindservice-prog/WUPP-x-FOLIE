// WUPP × FOLIE — Navbar
const Navbar = ({ lang, setLang }) => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['Leistungen', '#features'], ['Preise', '#pricing'], ['Warum wir', '#why'], ['Kontakt', '#contact']];
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-logo" aria-label="WUPP × FOLIE Startseite">
          <span className="mark"><WerkLogoMark size={18} color="#fff" /></span>
          <span className="word">WUPP × FOLIE</span>
        </a>
        <div className="nav-links">
          {links.map(([label, href]) => (<a key={href} href={href}>{label}</a>))}
        </div>
        <div className="nav-right">
          <div className="lang-toggle" role="tablist" aria-label="Sprache">
            <button className={lang==='de' ? 'active' : ''} onClick={() => setLang('de')}>DE</button>
            <button className={lang==='en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <Button kind="primary" size="sm" href="#contact">Termin buchen</Button>
        </div>
      </div>
    </nav>
  );
};
window.Navbar = Navbar;
