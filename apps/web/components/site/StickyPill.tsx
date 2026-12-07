'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from '@/lib/motion/gsap';
import { getScrollVelocity } from '@/lib/motion/scroll';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import { TransitionLink } from '@/components/motion/PageTransition';

/** Sticky "TERMIN BUCHEN →" pill: hides while scrolling down fast (velocity > 800), returns on scroll up / stop. */
export function StickyPill() {
  const { sticky } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // On the booking page itself the pill would only point at the page you are reading.
  const onTarget = pathname === sticky.href;

  useEffect(() => {
    if (onTarget || prefersReducedMotion()) return;
    const el = ref.current!;
    let hidden = false;
    let stillFrames = 0;

    const tick = () => {
      const v = getScrollVelocity();
      if (v > 800 && !hidden) {
        hidden = true;
        gsap.to(el, { yPercent: 160, duration: 0.4, ease: 'power3.in', overwrite: true });
      } else if (hidden && (v < -20 || Math.abs(v) < 40)) {
        if (v < -20 || ++stillFrames > 20) {
          hidden = false;
          stillFrames = 0;
          gsap.to(el, { yPercent: 0, duration: 0.6, ease: 'expo.out', overwrite: true });
        }
      } else {
        stillFrames = 0;
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [onTarget]);

  if (onTarget) return null;

  // data-intro-reveal sits on the link, not the wrapper: GSAP moves the wrapper and a CSS
  // animation's final transform would otherwise override it.
  return (
    <div ref={ref} className="sticky-pill">
      <TransitionLink href={sticky.href} className="btn btn-pill sticky-pill-btn" data-intro-reveal>
        <span className="btn-label">
          <span>{sticky.label}</span>
          <span aria-hidden="true">{sticky.label}</span>
        </span>
        <span className="btn-icon" aria-hidden="true">
          <svg
            width="14"
            height="12"
            viewBox="0 0 14 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M0 6h12M7.5 1 12.5 6l-5 5" />
          </svg>
        </span>
      </TransitionLink>
    </div>
  );
}
