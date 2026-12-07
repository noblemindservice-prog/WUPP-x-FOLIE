'use client';

import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { onIntroDone } from '@/lib/motion/intro-state';
import { isTouchDevice, prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { site } from '@/lib/content';
import { useContent, useLocale } from '@/lib/i18n/context';
import { Button } from '@/components/ui/Button';
import { Marquee } from '@/components/motion/Marquee';
import { ScrambleText, type ScrambleHandle } from '@/components/motion/ScrambleText';

/**
 * S1 — Hero.
 *
 * A muted clip runs behind the wordmark, under the same pointer parallax and the same scroll
 * exit as everything else in this section. The entrance is CSS-driven from first paint — see
 * styles/reveal.css.
 *
 * The clip never carries `autoPlay`: it is started from an effect instead, so a visitor who
 * asks for reduced motion is left with the poster — a still frame, not a blank box — and so the
 * markup the server sends is the same either way.
 */
export function Hero({ reviews }: { reviews: { rating: number; count: number } | null }) {
  const { hero } = useContent();
  const locale = useLocale();
  const root = useRef<HTMLElement>(null);
  const photoWrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const scramble = useRef<ScrambleHandle>(null);

  // Scroll-bound motion: parallax exit + scroll-hint fade.
  useGSAP(
    () => {
      const el = root.current!;
      if (prefersReducedMotion()) return;

      gsap.to('.hero-content', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-content', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: '70% top', end: 'bottom top', scrub: true },
      });
      gsap.to(photoWrap.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });

      const hint = el.querySelector('.hero-scroll-hint');
      // A plain flag, not `once: true`: a trigger created past its own start kills itself from
      // inside its first refresh, and GSAP 3.15's trigger list does not survive that.
      let hintHidden = false;
      const st = ScrollTrigger.create({
        start: 20,
        onEnter: () => {
          if (hintHidden) return;
          hintHidden = true;
          gsap.to(hint, { opacity: 0, duration: 0.4 });
        },
      });
      return () => st.kill();
    },
    { scope: root },
  );

  // Scramble once right after the intro settles, then every ~6 s while in view and idle.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const seen = document.documentElement.dataset.intro === 'seen';
    let first = 0;
    const off = onIntroDone(() => {
      first = window.setTimeout(() => scramble.current?.play(), seen ? 1100 : 150);
    });

    let inView = true;
    let last = performance.now();
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current!);
    const bump = () => (last = performance.now());
    window.addEventListener('pointermove', bump, { passive: true });
    window.addEventListener('scroll', bump, { passive: true });
    window.addEventListener('keydown', bump);
    const id = window.setInterval(() => {
      if (inView && document.visibilityState === 'visible' && performance.now() - last > 5500) {
        scramble.current?.play();
        last = performance.now();
      }
    }, 1000);
    return () => {
      off();
      window.clearTimeout(first);
      io.disconnect();
      window.clearInterval(id);
      window.removeEventListener('pointermove', bump);
      window.removeEventListener('scroll', bump);
      window.removeEventListener('keydown', bump);
    };
  }, []);

  // Play only while the section is on screen, and only when motion is welcome. A clip that keeps
  // decoding behind five screens of scrolled page costs battery for nothing.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointer parallax ±12 px, lerped at 0.05.
  useEffect(() => {
    const wrap = photoWrap.current;
    if (!wrap || isTouchDevice() || prefersReducedMotion()) return;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 24;
      target.y = (e.clientY / window.innerHeight - 0.5) * 24;
    };
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.05;
      pos.y += (target.y - pos.y) * 0.05;
      wrap.style.translate = `${pos.x}px ${pos.y}px`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <section ref={root} className="hero surface-ink vignette grain" aria-label="Intro">
      <div ref={photoWrap} className="hero-video-wrap" aria-hidden="true">
        <video
          ref={video}
          data-hero-video
          src={hero.video}
          poster={hero.poster}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
        />
      </div>

      <div className="hero-content container-grid">
        <div className="hero-top grid-12 label" data-intro-reveal>
          {hero.topLabels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>

        <div className="hero-wordmark-wrap" data-intro-reveal>
          <h1 className="hero-wordmark">
            <span className="hero-wordmark-text">
              <ScrambleText ref={scramble} text={site.wordmark} />
              <span className="hero-wordmark-sub" aria-hidden="true">
                {site.wordmarkSub}
              </span>
            </span>
            <span className="sr-only"> {site.wordmarkSub}</span>
          </h1>
          <p className="hero-script" data-intro-reveal>
            {site.tagline}
          </p>
        </div>

        <div className="hero-body grid-12">
          {/* data-hero-sub is the test's hook: the reduced-motion run checks that the line
              has settled on its final state rather than staying mid-animation. */}
          <p className="hero-sub" data-hero-sub data-intro-reveal>
            {hero.sub}
          </p>
        </div>

        <div className="hero-cta grid-12">
          <div className="hero-cta-group" data-intro-reveal>
            <Button href="/termin" label={hero.cta} icon="plus" pill />
            <Button
              href="/leistungen"
              label={hero.secondary}
              icon="arrow"
              pill
              data-testid="hero-services"
            />
          </div>
          {reviews ? (
            <div className="hero-reviews" data-intro-reveal>
              <div className="hero-avatars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span className="is-count">{reviews.count}</span>
              </div>
              <p className="hero-rating">
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                {reviews.rating.toLocaleString(locale === 'en' ? 'en-GB' : 'de-DE', {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
                /5
                <small>{hero.reviewsLabel}</small>
              </p>
            </div>
          ) : null}
        </div>

        <div className="hero-bottom" data-intro-reveal>
          <div className="hero-social">
            <div className="hero-social-icons">
              <a
                href={`https://instagram.com/${site.instagram}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
            <span className="hero-stay">
              {site.city}
              <br />
              {site.instagram ? `@${site.instagram}` : null}
            </span>
          </div>
          <Marquee className="hero-marquee label" speed={40} pauseOnHover copies={3}>
            {hero.marquee.map((item) => (
              <span key={item} className="marquee-item">
                {item}
              </span>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true" />
    </section>
  );
}
