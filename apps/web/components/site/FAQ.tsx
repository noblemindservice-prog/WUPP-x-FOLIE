'use client';

import { useId, useRef, useState } from 'react';
import { useContent } from '@/lib/i18n/context';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';

/**
 * S6b — the questions a wrap customer actually asks, as an accordion.
 *
 * Built from buttons and regions rather than <details>, because only one answer is open at a
 * time and <details> has no way to say that. The closed answers are not in the accessibility
 * tree at all — `hidden`, not merely height: 0 — so a screen reader hears the open one only.
 */
export function FAQ() {
  const { faq } = useContent();
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Up/Down walk the questions, Home/End jump to the ends — the usual accordion keys.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = faq.items.length - 1;
    const to =
      e.key === 'ArrowDown'
        ? i === last
          ? 0
          : i + 1
        : e.key === 'ArrowUp'
          ? i === 0
            ? last
            : i - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null;
    if (to === null) return;
    e.preventDefault();
    buttons.current[to]?.focus();
  };

  return (
    <section className="faq surface-paper container-grid" id="faq" aria-labelledby="faq-heading">
      <GridLines />
      <div className="faq-head grid-12">
        <Marker text={faq.eyebrow} label="FAQ" className="faq-marker" />
        <h2 id="faq-heading" className="display display-lg faq-title">
          {faq.headline}
        </h2>
      </div>

      <div className="faq-list grid-12">
        {faq.items.map((item, i) => {
          const isOpen = open === i;
          const btnId = `${baseId}-q${i}`;
          const panelId = `${baseId}-a${i}`;
          return (
            <div key={item.q} className="faq-item" data-faq data-open={isOpen}>
              <h3 className="faq-q">
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  id={btnId}
                  className="faq-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span>{item.q}</span>
                  <span className="faq-sign" aria-hidden="true" />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                <p className="faq-a body-2">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
