// WUPP × FOLIE — Studio showcase
const VideoShowcase = ({ lang }) => {
  const videoRef = React.useRef(null);
  const sectionRef = React.useRef(null);
  React.useEffect(() => {
    const v = videoRef.current, s = sectionRef.current;
    if (!v || !s) return;
    let duration = 0;
    const onMeta = () => { duration = v.duration || 0; };
    v.addEventListener('loadedmetadata', onMeta);
    if (v.readyState >= 1) onMeta();
    let raf = 0, target = 0, current = 0;
    const tick = () => {
      current += (target - current) * 0.18;
      if (duration && Math.abs(current - v.currentTime) > 0.03) { try { v.currentTime = current; } catch(_){} }
      raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!duration) return;
      const r = s.getBoundingClientRect();
      const total = s.offsetHeight - window.innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
      target = p * (duration - 0.05);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); v.removeEventListener('loadedmetadata', onMeta); };
  }, []);

  const t = {
    eyebrow: 'Im Studio',
    title: 'Vom Rohling zum Unikat',
    body: 'Wir folieren jedes Fahrzeug in Handarbeit — vom Kleinwagen bis zum SUV. Präzise verlegt, sauber verarbeitet und langlebig versiegelt.',
    meters: [['500+', 'folierte Fahrzeuge'], ['5 J', 'Garantie'], ['3M', 'Premium-Folien']],
  };

  return (
    <section ref={sectionRef} className="showcase">
      <div className="showcase-sticky">
        <img className="showcase-photo" src="assets/wrap-detail.png" alt="Handarbeit: Folie wird verlegt" />
        <div className="container showcase-content">
          <Reveal><span className="eyebrow">{t.eyebrow}</span></Reveal>
          <Reveal delay={80}><h2 className="display-section">{t.title}</h2></Reveal>
          <Reveal delay={160}><p>{t.body}</p></Reveal>
          <Reveal delay={240}>
            <div className="showcase-meters">
              {t.meters.map(([v, l], i) => (
                <div className="showcase-meter" key={i}>
                  <div className="v">{v}</div>
                  <div className="l">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
window.VideoShowcase = VideoShowcase;
