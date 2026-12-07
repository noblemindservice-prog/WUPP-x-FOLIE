// WERK — Global fixed-position 3D video background. Single shared video for the entire page.
// Scroll-linked currentTime maps to the WHOLE document scroll, so the timeline advances
// (and rewinds) as the user scrolls down the page.
const GlobalVideoBg = () => {
  const videoRef = React.useRef(null);

  React.useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    let duration = 0;
    const onMeta = () => { duration = v.duration || 0; };
    v.addEventListener('loadedmetadata', onMeta);
    if (v.readyState >= 1) onMeta();

    let raf = 0; let target = 0; let current = 0;
    const tick = () => {
      // Lerp toward the target time so scrubbing feels smooth, not chattery
      current += (target - current) * 0.18;
      if (duration && Math.abs(current - v.currentTime) > 0.03) {
        try { v.currentTime = current; } catch (_) {}
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!duration) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      target = p * (duration - 0.05);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      v.removeEventListener('loadedmetadata', onMeta);
    };
  }, []);

  return (
    <div className="global-bg" aria-hidden="true">
      <video ref={videoRef} src="assets/hero-3d-v3.mp4" muted playsInline autoPlay loop preload="auto" />
    </div>
  );
};
window.GlobalVideoBg = GlobalVideoBg;
