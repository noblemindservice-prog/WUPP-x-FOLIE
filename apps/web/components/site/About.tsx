'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import { Sheet } from '@/components/motion/Sheet';
import { DevelopText } from '@/components/motion/DevelopText';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';
import { ArtFill } from '@/components/ui/ArtFill';

/**
 * S2 — the studio's own statement, on paper: a developing headline, two blur-in artworks with
 * parallax, corner labels, and the numbers band.
 *
 * The source build closed this section with the owner's name and portrait. Nothing here is
 * invented about a person, so that block is the counted figures instead.
 */
export function About({ withMarker = true }: { withMarker?: boolean }) {
  const { about, stats } = useContent();
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = root.current!;
      const left = el.querySelector('.about-left');
      const right = el.querySelector('.about-right');

      [left, right].forEach((art) =>
        gsap.fromTo(
          art,
          { filter: 'blur(14px)', opacity: 0, scale: 1.06 },
          {
            filter: 'blur(0px)',
            opacity: 1,
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 20%', scrub: 0.6 },
          },
        ),
      );
      gsap.fromTo(
        left,
        { y: 40 },
        {
          y: -40,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
      gsap.fromTo(
        right,
        { y: 60 },
        {
          y: -60,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );

      gsap.fromTo(
        ['.about-copy', '.about-stats'],
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: { trigger: '.about-copy', start: 'top 85%', once: true },
        },
      );
      gsap.fromTo(
        '.about-corner',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 70%', once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <Sheet z={2} className="about surface-paper" id="ueber-uns" ariaLabel={about.marker.text}>
      <div ref={root} className="about-inner container-grid">
        <GridLines />

        <span className="about-corner label about-corner-tr">{about.corners.tr}</span>
        <span className="about-corner label about-corner-bl">{about.corners.bl}</span>

        <div className="about-grid grid-12">
          {withMarker ? (
            <Marker text={about.marker.text} label={about.marker.label} className="about-marker" />
          ) : null}

          <figure className="about-left">
            <ArtFill art={about.art[0]} sizes="(max-width: 767px) 45vw, 22vw" />
          </figure>

          <figure className="about-right clip-corner">
            <ArtFill art={about.art[1]} sizes="(max-width: 767px) 45vw, 24vw" />
          </figure>

          {/* painted after both artworks (DOM order, no z-index) so the blend words can see them */}
          <DevelopText
            text={about.headline}
            blendWords={about.blendWords}
            className="about-headline"
          />

          <p className="about-copy body-2">{about.paragraph}</p>

          <dl className="about-stats">
            {stats.map((s) => (
              <div key={s.label} className="about-stat">
                <dt className="label body-2">{s.label}</dt>
                <dd>
                  <span className="about-stat-n">{s.value}</span>
                  <span className="about-stat-u label">{s.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Sheet>
  );
}
