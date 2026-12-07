'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import type { Content } from '@/lib/content';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';
import { Button } from '@/components/ui/Button';
import { ArtFill } from '@/components/ui/ArtFill';
import { WordMask } from '@/components/motion/WordMask';
import { TransitionLink } from '@/components/motion/PageTransition';

type Block = Content['services']['blocks'][number];

/**
 * S3 — "Was wir machen": a pinned left column, four service blocks revealing on the right.
 *
 * No euro figure appears here. A wrap is quoted after the car has been seen, so each block
 * lists what is included and links to the free inspection instead.
 */
export function Services({ withHeader = true }: { withHeader?: boolean }) {
  const { services } = useContent();
  return (
    <section
      className="services surface-paper container-grid"
      id="leistungen"
      aria-labelledby="services-heading"
    >
      <GridLines />
      <div className="services-grid grid-12">
        <div className="services-left">
          <div className="services-sticky">
            {withHeader ? (
              <Marker text={services.marker.text} label={services.marker.label} />
            ) : null}
            <h2 id="services-heading" className="display display-lg services-title">
              {services.headline[0]}
              <br />
              {services.headline[1]}
            </h2>
            <p className="services-sub body-2">{services.sub}</p>
            <div className="services-micro">
              <p className="label">{services.micro[0]}</p>
              <p className="body-2">{services.micro[1]}</p>
            </div>
            {withHeader ? (
              <Button
                href="/termin"
                label={services.cta}
                variant="paper"
                className="services-btn"
              />
            ) : null}
          </div>
        </div>

        <div className="services-right">
          {services.blocks.map((block) => (
            <ServiceBlock key={block.n} block={block} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceBlock({ block }: { block: Block }) {
  const { services } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: EASE.outExpo },
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
      tl.fromTo(
        '.svc-line',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, stagger: 0.05, transformOrigin: 'left center' },
        0,
      );
      tl.fromTo('.svc-n', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.1);
      tl.fromTo(
        '.svc-title .mask-line > span',
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, stagger: 0.05 },
        0.1,
      );
      tl.fromTo(
        '.svc-img',
        { filter: 'blur(18px)', opacity: 0, scale: 1.08 },
        {
          filter: 'blur(0px)',
          opacity: 1,
          scale: 1,
          duration: 1.0,
          clearProps: 'filter',
        },
        0.2,
      );
      tl.fromTo(
        ['.svc-desc', '.svc-row', '.svc-cta'],
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.04 },
        0.4,
      );
    },
    { scope: root },
  );

  return (
    <article ref={root} className="svc" id={`leistung-${block.slug}`}>
      <span className="svc-line svc-line-top" aria-hidden="true" />
      <header className="svc-head">
        <p className="svc-n label">
          <span className="marker-label">{block.marker}</span>
        </p>
        <WordMask as="h3" text={block.title} className="svc-title display display-md" />
      </header>

      <div className="svc-images">
        <figure className="svc-figure" data-side="left">
          <div className="svc-img">
            <ArtFill art={block.art} sizes="(max-width: 767px) 100vw, 45vw" />
          </div>
        </figure>
      </div>

      <div className="svc-body">
        <p className="svc-desc body-2">{block.description}</p>
        <div className="svc-prices">
          <ul className="svc-list">
            {block.features.map((feature) => (
              <li key={feature} className="svc-row">
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <TransitionLink href={`/termin?leistung=${block.slug}`} className="svc-cta label-md">
            {services.detailCta} →
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}
