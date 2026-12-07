'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { getScrollVelocity } from '@/lib/motion/scroll';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';

interface MarqueeProps {
  children: ReactNode;
  /** base speed in px/s, positive = right → left */
  speed?: number;
  /** scroll-velocity coupling (px/s of marquee per px/s of scroll); 0 = off */
  velocityFactor?: number;
  pauseOnHover?: boolean;
  copies?: number;
  /** initial shift as a fraction of one copy's width (0.25 = start a quarter copy in) */
  startOffset?: number;
  className?: string;
}

/**
 * Seamless horizontal marquee driven by GSAP's ticker (MOTION-SPEC §2.5, §6.1).
 * With `velocityFactor`, scroll velocity is added to the base speed and the
 * direction flips when the user scrolls up. Static (but still offset) under reduced motion.
 */
export function Marquee({
  children,
  speed = 40,
  velocityFactor = 0,
  pauseOnHover = false,
  copies = 2,
  startOffset = 0,
  className = '',
}: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current!;
    const host = root.current!;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return;

    let width = first.offsetWidth;
    let x = -startOffset * width;
    el.style.transform = `translate3d(${x}px, 0, 0)`;
    if (prefersReducedMotion()) return;

    let current = speed;
    let paused = false;
    let inView = true;

    const ro = new ResizeObserver(() => {
      width = first.offsetWidth;
    });
    ro.observe(first);

    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), {
      rootMargin: '10%',
    });
    io.observe(host);

    const tick = (_t: number, dt: number) => {
      if (paused || !inView || width === 0) return;
      let target = speed;
      if (velocityFactor) target += getScrollVelocity() * velocityFactor;
      current += (target - current) * 0.08;
      x -= (current * dt) / 1000;
      if (x <= -width) x += width;
      if (x > 0) x -= width;
      el.style.transform = `translate3d(${x}px, 0, 0)`;
    };
    gsap.ticker.add(tick);

    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    if (pauseOnHover) {
      host.addEventListener('pointerenter', onEnter);
      host.addEventListener('pointerleave', onLeave);
    }

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [speed, velocityFactor, pauseOnHover, startOffset]);

  return (
    <div ref={root} className={`marquee ${className}`}>
      <div ref={track} className="marquee-track">
        {Array.from({ length: copies }, (_, i) => (
          <div
            key={i}
            className="marquee-copy flex flex-none items-center"
            aria-hidden={i > 0 || undefined}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
