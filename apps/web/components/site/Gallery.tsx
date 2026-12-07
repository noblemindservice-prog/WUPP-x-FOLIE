'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import type { Content } from '@/lib/content';
import { Sheet } from '@/components/motion/Sheet';
import { Marquee } from '@/components/motion/Marquee';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';
import { ArtFill } from '@/components/ui/ArtFill';
import { TransitionLink } from '@/components/motion/PageTransition';

type Card = Content['gallery']['cards'][number];

/**
 * S4 — the work, on black: a velocity marquee over full-bleed cards.
 *
 * The source build stacked a "before" layer over each card. No before-shots exist for this
 * studio, and a faked one would be a lie about work it did, so each card shows the finished
 * car and names the film.
 */
export function Gallery({
  cards,
  standalone = false,
}: {
  cards?: readonly Card[];
  standalone?: boolean;
}) {
  const { gallery } = useContent();
  const list = cards ?? gallery.cards;
  return (
    <Sheet
      z={3}
      className="gallery surface-ink"
      id="arbeiten"
      ariaLabel={gallery.marquee}
      overlap={!standalone}
    >
      <div className="gallery-band container-grid">
        <GridLines />
        {standalone ? null : (
          <div className="gallery-band-grid grid-12">
            <div className="gallery-intro">
              <Marker text={gallery.marker.text} label={gallery.marker.label} />
              <p className="body-2 gallery-copy">{gallery.copy}</p>
            </div>
          </div>
        )}
        {/* full-bleed: repeated 6×, starts a quarter copy in, so it is cut at BOTH viewport edges */}
        <div className="gallery-marquee-wrap">
          <Marquee
            className="gallery-marquee"
            speed={60}
            velocityFactor={0.12}
            copies={6}
            startOffset={0.25}
          >
            <h2 className="gallery-marquee-text display display-xl">{gallery.marquee}</h2>
          </Marquee>
        </div>
      </div>

      <div className="gallery-cards">
        {list.map((card, i) => (
          <GalleryCard key={card.n} card={card} index={i} />
        ))}
      </div>
    </Sheet>
  );
}

function GalleryCard({ card, index }: { card: Card; index: number }) {
  const { gallery } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = root.current!;

      // the first card is already on black; the rest fade their backdrop in as they arrive
      if (index > 0) {
        gsap.fromTo(
          '.gcard-backdrop',
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: true },
          },
        );
      }
      gsap.fromTo(
        '.gcard-img',
        { yPercent: -6, scale: 1.06 },
        {
          yPercent: 6,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
      gsap.fromTo(
        '.gcard-clip',
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1,
          ease: EASE.inOutQuart,
          scrollTrigger: { trigger: '.gcard-frame', start: 'top 85%', once: true },
        },
      );
      gsap.fromTo(
        ['.gcard-info > *', '.gcard-meta > *'],
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.gcard-frame', start: 'top 80%', once: true },
        },
      );
    },
    { dependencies: [index], scope: root },
  );

  return (
    <article ref={root} className="gcard" id={`arbeit-${card.n}`} style={{ zIndex: index + 1 }}>
      <div className="gcard-backdrop" aria-hidden="true">
        <ArtFill art={card.art} sizes="160px" quality={40} />
      </div>

      <div className="gcard-body container-grid">
        <GridLines />
        <div className="gcard-info grid-12 label">
          <span className="gcard-i">{card.n}</span>
          <span className="gcard-y">
            <span className="body-2">{gallery.yearLabel}</span> {card.year}
          </span>
          <span className="gcard-s">
            <span className="body-2">{gallery.filmLabel}</span> {card.film}
          </span>
        </div>

        <div className="grid-12">
          <TransitionLink
            href={`/galerie#arbeit-${card.n}`}
            className="gcard-frame"
            data-cursor="image"
            data-cursor-label={gallery.hoverLabel}
            aria-label={`${card.title} – ${gallery.hoverLabel}`}
          >
            <div className="gcard-clip">
              <div className="gcard-img">
                <ArtFill art={card.art} sizes="(max-width: 767px) 100vw, 60vw" quality={82} />
              </div>
            </div>
          </TransitionLink>
        </div>

        <div className="gcard-meta grid-12">
          <h3 className="gcard-title">{card.title}</h3>
          <ul className="gcard-tags label">
            {card.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
