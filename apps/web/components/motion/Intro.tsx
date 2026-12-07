'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { dispatchIntroDone, introAlreadySeen, markIntroSeen } from '@/lib/motion/intro-state';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { site } from '@/lib/content';
import { useLenis } from './SmoothScroll';

const CHARS = site.tagline.split('');

/**
 * Intro overlay (MOTION-SPEC §1). Plays once per session.
 *
 * Every step is a CSS animation keyed off first paint (styles/reveal.css), so the intro starts
 * immediately — not after hydration — and the hero is released at 2.05 s (1.1 s mobile) even
 * on slow devices. This component only (1) skips the intro when already seen, (2) pauses Lenis
 * while the curtain is up and (3) hooks the end of the curtain wipe to mark the session.
 */
export function Intro() {
  const [mounted, setMounted] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  useEffect(() => {
    if (introAlreadySeen() || prefersReducedMotion()) {
      document.documentElement.dataset.intro = 'seen';
      setMounted(false);
      return;
    }
    const el = root.current;
    if (!el) return;

    let finished = false;
    let doneTimer = 0;
    const finish = () => {
      if (finished) return;
      finished = true;
      markIntroSeen();
      lenisRef.current?.start();
      setMounted(false);
      // flip to "done" only after the hero entrance has settled, so its CSS delays don't change mid-animation
      doneTimer = window.setTimeout(dispatchIntroDone, 1200);
    };

    const wipe = el
      .getAnimations()
      .find((a) => a instanceof CSSAnimation && a.animationName === 'intro-wipe');

    if (!wipe || wipe.playState === 'finished') {
      finish();
      return () => window.clearTimeout(doneTimer);
    }

    lenisRef.current?.stop();
    wipe.addEventListener('finish', finish);
    const fallback = window.setTimeout(finish, 4500);

    return () => {
      wipe.removeEventListener('finish', finish);
      window.clearTimeout(fallback);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div ref={root} className="intro-overlay" aria-hidden="true" data-testid="intro">
      <div className="intro-hint">
        <span className="intro-hint-ring" />
        <span className="intro-hint-dot" />
      </div>

      <p className="intro-tagline font-script">
        {CHARS.map((ch, i) => (
          <span key={i} className="intro-char" style={{ '--i': i } as CSSProperties}>
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </p>

      <div className="intro-logo">
        <span className="intro-logo-mark" aria-hidden="true">
          <Image src="/media/wupp-logo.png" alt="" width={18} height={18} priority />
        </span>
        <span className="intro-logo-text">{site.name}</span>
      </div>
      <div className="intro-dash">
        <span className="intro-dash-fill" />
      </div>
    </div>
  );
}
