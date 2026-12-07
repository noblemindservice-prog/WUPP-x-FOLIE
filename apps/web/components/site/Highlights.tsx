'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';
import { ArtFill } from '@/components/ui/ArtFill';
import { WordMask } from '@/components/motion/WordMask';

/**
 * S6 — the closing band: header, then one artwork held across the viewport.
 *
 * The source build pinned a showreel here. No clip was delivered, so the slot holds the
 * section's artwork at the same size.
 */
export function Highlights() {
  const { highlights } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.reel-head-title .mask-line > span',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.reel-head', start: 'top 80%', once: true },
        },
      );
      gsap.fromTo(
        ['.reel-head-left > *', '.reel-head-years'],
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.reel-head', start: 'top 75%', once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="reel surface-ink" id="highlights" aria-labelledby="reel-heading">
      <div className="reel-head container-grid">
        <GridLines />
        <div className="grid-12 reel-head-grid">
          <div className="reel-head-left">
            <Marker text={highlights.marker.text} label={highlights.marker.label} />
            <p className="body-2 reel-copy">{highlights.copy}</p>
          </div>
          <div className="reel-head-right">
            <WordMask
              as="h2"
              id="reel-heading"
              text={highlights.headline}
              className="reel-head-title display display-xl"
            />
            <p className="reel-head-years label body-2">{highlights.years}</p>
          </div>
        </div>
      </div>

      <div className="reel-pin">
        <div className="reel-stage">
          <ArtFill art={highlights.art} sizes="100vw" quality={82} />
        </div>
      </div>
    </section>
  );
}
