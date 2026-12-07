'use client';

import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

/**
 * House rule: never pass `once: true` to a scrollTrigger here.
 *
 * ScrollTrigger's default toggleActions ("play") already fires a reveal exactly once, on enter.
 * `once` adds a self-kill: a trigger created when the page is *already* scrolled past its start
 * splices itself out of GSAP 3.15's internal trigger list from inside its own first refresh, and
 * the trigger built immediately after it then walks a list that has shrunk under it and throws
 * `Cannot read properties of undefined (reading 'end')`. On a deep link (/#faq) every reveal
 * above the landing point is in exactly that state, so the first one took the page down with it.
 * For a one-shot callback, guard it with a flag instead — see Hero's scroll hint.
 */

/** Global easing vocabulary from MOTION-SPEC (exact cubic-beziers). */
export const EASE = {
  outExpo: CustomEase.create('yb-out-expo', '0.16, 1, 0.3, 1'),
  inOutQuart: CustomEase.create('yb-in-out-quart', '0.76, 0, 0.24, 1'),
  outQuint: CustomEase.create('yb-out-quint', '0.22, 1, 0.36, 1'),
} as const;

gsap.defaults({ ease: EASE.outExpo, overwrite: 'auto' });

export { gsap, ScrollTrigger, SplitText };
