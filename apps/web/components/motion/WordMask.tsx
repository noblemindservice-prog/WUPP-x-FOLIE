import { createElement, type CSSProperties, type ElementType } from 'react';

/**
 * Server-renderable word-mask markup: every word sits in an `overflow:hidden` span so a
 * timeline (GSAP) or a CSS animation can slide `.mask-line > span` from y:110% → 0
 * (MOTION-SPEC §4.2 step 3). With `indexVar`, each word gets `--i` for CSS staggering.
 */
export function WordMask({
  text,
  as = 'span',
  className = '',
  id,
  indexVar = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  indexVar?: boolean;
}) {
  const words = text.split(' ');
  return createElement(
    as,
    { className, id },
    words.flatMap((w, i) => [
      <span key={i} className="mask-line">
        <span style={indexVar ? ({ '--i': i } as CSSProperties) : undefined}>{w}</span>
      </span>,
      // the space must live outside the inline-block mask, or it collapses
      i < words.length - 1 ? ' ' : null,
    ]),
  );
}
