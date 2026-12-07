'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import { GridLines } from '@/components/ui/GridLines';
import { Button } from '@/components/ui/Button';

/**
 * S3b — Pakete: three cards on the grid.
 *
 * The source build counted a euro figure up on hover. No card here carries a price: every
 * wrap is quoted after the inspection, so the note under the cards says so once.
 */
export function Packages() {
  const { packages } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = gsap.utils.toArray<HTMLElement>('.pkg');
      const tl = gsap.timeline({
        defaults: { ease: EASE.outExpo },
        scrollTrigger: { trigger: '.pkg-cards', start: 'top 80%', once: true },
      });
      cards.forEach((card, i) => {
        const at = i * 0.12 - (card.dataset.style === 'popular' ? 0.05 : 0);
        tl.fromTo(
          card,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          Math.max(at, 0),
        );
      });
      tl.fromTo(
        '.pkg[data-style="popular"] .pkg-label',
        { scale: 1 },
        { scale: 1.08, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.inOut' },
        0.7,
      );
      gsap.fromTo(
        '.pkg-head > *',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.pkg-head', start: 'top 85%', once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="packages surface-paper container-grid"
      id="pakete"
      aria-labelledby="packages-heading"
    >
      <GridLines />
      <div className="pkg-head grid-12">
        <h2 id="packages-heading" className="display display-lg pkg-title">
          {packages.headline}
        </h2>
        <p className="pkg-sub body-2">{packages.sub}</p>
      </div>

      <div className="pkg-cards grid-12">
        {packages.cards.map((card) => (
          <article key={card.slug} className="pkg" data-style={card.style}>
            <p className="pkg-label label">
              <span>{card.label}</span>
            </p>
            <h3 className="pkg-name">{card.name}</h3>
            <p className="pkg-price pkg-price-ask label">{packages.note}</p>
            <ul className="pkg-includes">
              {card.includes.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">+</span>
                  {item}
                </li>
              ))}
            </ul>
            <Button
              href={`/termin?leistung=${card.slug}`}
              label={packages.cta}
              variant="paper"
              className="pkg-btn"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
