'use client';

import { gsap } from './gsap';

let tracking = false;
let lastY = 0;
let velocity = 0; // px/s, smoothed

function tick(_time: number, deltaTime: number) {
  const y = window.scrollY;
  const dt = Math.max(deltaTime, 1) / 1000;
  const instant = (y - lastY) / dt;
  velocity += (instant - velocity) * 0.35;
  if (Math.abs(velocity) < 0.5) velocity = 0;
  lastY = y;
}

/** Smoothed vertical scroll velocity in px/s (positive = scrolling down). Starts tracking lazily. */
export function getScrollVelocity(): number {
  if (!tracking && typeof window !== 'undefined') {
    tracking = true;
    lastY = window.scrollY;
    gsap.ticker.add(tick);
  }
  return velocity;
}
