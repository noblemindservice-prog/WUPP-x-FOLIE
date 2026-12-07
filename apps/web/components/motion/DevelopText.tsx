'use client';

import { createElement, useRef, type ElementType } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, SplitText } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

interface DevelopTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** words rendered white + mix-blend-mode:difference (where they overlap photos) */
  blendWords?: readonly string[];
  id?: string;
}

const strip = (s: string | null) => (s ?? '').replace(/[.,;:!?„“"()]/g, '').trim();

/**
 * "Text gets darker" effect (MOTION-SPEC §3.1): every word starts light grey, blurred and
 * 12 px low, and develops to sharp black in reading order, scrubbed to scroll (reversible).
 */
export function DevelopText({
  text,
  as = 'h2',
  className = '',
  blendWords = [],
  id,
}: DevelopTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const split = new SplitText(el, { type: 'words', wordsClass: 'dev-word' });
      split.words.forEach((w) => {
        if (blendWords.includes(strip(w.textContent))) w.classList.add('dev-blend');
      });
      const isBlend = (t: Element) => t.classList.contains('dev-blend');

      if (prefersReducedMotion()) {
        el.classList.add('is-ready');
        return () => split.revert();
      }

      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
      });
      tl.fromTo(
        split.words,
        {
          y: 12,
          filter: 'blur(6px)',
          color: (_i: number, t: Element) =>
            isBlend(t) ? 'rgba(255,255,255,0.18)' : 'rgba(10,10,10,0.18)',
        },
        {
          y: 0,
          filter: 'blur(0px)',
          color: (_i: number, t: Element) => (isBlend(t) ? '#ffffff' : '#0a0a0a'),
          duration: 1,
          ease: 'none',
          stagger: { each: 0.06 },
          immediateRender: true,
        },
      );
      el.classList.add('is-ready');

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        split.revert();
      };
    },
    { scope: ref, dependencies: [text] },
  );

  return createElement(as, { ref, id, className: `develop ${className}` }, text);
}
