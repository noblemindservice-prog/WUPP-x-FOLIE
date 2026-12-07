'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

/** Visible 12-column hairline grid. With `draw`, the lines draw in (scaleY) when the section enters. */
export function GridLines({
  draw = false,
  className = '',
}: {
  draw?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!draw || prefersReducedMotion()) return;
      const lines = ref.current!.children;
      gsap.fromTo(
        lines,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        },
      );
      return () => ScrollTrigger.getAll().forEach((t) => t.trigger === ref.current && t.kill());
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`gridlines grid-12 ${className}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
