'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface ScrambleHandle {
  play: () => void;
}

interface ScrambleTextProps {
  text: string;
  className?: string;
  /** play on pointerenter (default true) */
  hover?: boolean;
}

/**
 * Wordmark "scramble" (MOTION-SPEC §2.2): each letter gets two ghost copies that are thrown
 * ±40 px with a horizontal blur (mix-blend difference, 0.6 opacity) and snap back left → right
 * (stagger 0.06 s), while the real letters cycle through the alphabet for 0.4 s.
 */
export const ScrambleText = forwardRef<ScrambleHandle, ScrambleTextProps>(function ScrambleText(
  { text, className = '', hover = true },
  ref,
) {
  const root = useRef<HTMLSpanElement>(null);
  const playing = useRef(false);

  const play = useCallback(() => {
    if (playing.current || prefersReducedMotion()) return;
    const el = root.current;
    if (!el) return;
    playing.current = true;

    const letters = Array.from(el.querySelectorAll<HTMLElement>('.sc-letter'));
    const tl = gsap.timeline({ onComplete: () => (playing.current = false) });

    letters.forEach((letter, i) => {
      const main = letter.querySelector<HTMLElement>('.sc-main')!;
      const ghosts = letter.querySelectorAll<HTMLElement>('.sc-ghost');
      const real = main.dataset.char ?? main.textContent ?? '';
      const at = i * 0.06;

      // ghost copies: thrown out, then snap back
      ghosts.forEach((g, gi) => {
        const dir = gi === 0 ? -1 : 1;
        tl.fromTo(
          g,
          { x: dir * gsap.utils.random(22, 40), opacity: 0.6, filter: 'blur(6px)' },
          { x: 0, opacity: 0, filter: 'blur(0px)', duration: 0.5, ease: EASE.outExpo },
          at,
        );
      });

      // classic text scramble: 3–4 swaps in the first 0.4 s, ending on the real letter
      const swaps = 3 + Math.round(Math.random());
      for (let s = 0; s < swaps; s++) {
        tl.call(
          () => {
            main.textContent = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
          },
          undefined,
          at + (s * 0.4) / swaps,
        );
      }
      tl.call(() => (main.textContent = real), undefined, at + 0.4);
    });
  }, []);

  useImperativeHandle(ref, () => ({ play }), [play]);

  useEffect(() => {
    if (!hover) return;
    const el = root.current!;
    el.addEventListener('pointerenter', play);
    return () => el.removeEventListener('pointerenter', play);
  }, [hover, play]);

  return (
    <span ref={root} className={className} aria-label={text} role="text">
      {text.split('').map((ch, i) => (
        <span key={i} className="sc-letter" aria-hidden="true">
          <span className="sc-main" data-char={ch}>
            {ch}
          </span>
          <span className="sc-ghost">{ch}</span>
          <span className="sc-ghost">{ch}</span>
        </span>
      ))}
    </span>
  );
});
