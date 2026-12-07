'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

interface SheetProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** stacking order — incoming sheets need a higher z-index than the one they slide over */
  z: number;
  overlap?: boolean;
  ariaLabel?: string;
}

/**
 * Section wrapper implementing MOTION-SPEC §7: the incoming section overlaps the outgoing
 * one by 12 vh with a higher z-index and enters with a 40 px rise + fade.
 */
export function Sheet({ children, className = '', id, z, overlap = true, ariaLabel }: SheetProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !overlap) return;
      gsap.fromTo(
        ref.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          scrollTrigger: { trigger: ref.current, start: 'top 98%', once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id={id}
      className={`${overlap ? 'sheet' : 'relative'} ${className}`}
      style={{ zIndex: z }}
      aria-label={ariaLabel}
    >
      {children}
    </section>
  );
}
