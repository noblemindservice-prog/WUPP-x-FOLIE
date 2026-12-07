'use client';

import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

const LenisContext = createContext<Lenis | null>(null);

/** The site-wide Lenis instance (null under reduced motion or before mount). */
export const useLenis = () => useContext(LenisContext);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smooth scroll (MOTION-SPEC §0): Lenis lerp 0.08 / duration 1.2 / wheelMultiplier 1,
 * driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      wheelMultiplier: 1,
      smoothWheel: true,
      autoRaf: false,
    });

    instance.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.__lenis = instance;
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      window.__lenis = undefined;
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
