// WUPP × FOLIE — Hero
const Hero = ({ lang }) => {
  const videoRef = React.useRef(null);
  const sectionRef = React.useRef(null);
  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let duration = 0;
    const onMeta = () => { duration = v.duration || 0; };
    v.addEventListener('loadedmetadata', onMeta);
    if (v.readyState >= 1) onMeta();
    let raf = 0, target = 0, current = 0;
    const tick = () => {
      current += (target - current) * 0.18;
      if (duration && Math.abs(current - v.currentTime) > 0.03) { try { v.currentTime = current; } catch (_) {} }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!duration) return;
      const p = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 1.8)));
      target = p * (duration - 0.05);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); v.removeEventListener('loadedmetadata', onMeta); };
  }, []);

  const [pos, setPos] = React.useState({ x: 50, y: 50 });

  return (
    <section ref={sectionRef} className="hero" id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
      }}
    >
      <div className="hero-photo">
        <img src="assets/car-rs7.png" alt="Foliertes Fahrzeug im Studio" />
      </div>

      <div className="hero-content">
        <Reveal delay={0}>
          <span className="hero-tag"><span className="pulse"></span>Fahrzeugfolierung</span>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="display-hero hero-title">WUPP <span className="x">×</span> FOLIE</h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="hero-tagline">
            Ihr Folierer im Tal. Vollfolierung, Lackschutz und Scheibentönung — Handarbeit vom Studio in Wuppertal.
          </p>
        </Reveal>
        <Reveal delay={360}>
          <div className="hero-ctas">
            <Button kind="primary" href="#contact">Termin buchen</Button>
            <Button kind="on-dark-secondary" href="#features" icon={false}>Leistungen ansehen</Button>
          </div>
        </Reveal>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span>Scrollen</span>
        <span className="line"></span>
      </div>
    </section>
  );
};
window.Hero = Hero;
