'use client';

import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

/** Global easing vocabulary from MOTION-SPEC (exact cubic-beziers). */
export const EASE = {
  outExpo: CustomEase.create('yb-out-expo', '0.16, 1, 0.3, 1'),
  inOutQuart: CustomEase.create('yb-in-out-quart', '0.76, 0, 0.24, 1'),
  outQuint: CustomEase.create('yb-out-quint', '0.22, 1, 0.36, 1'),
} as const;

gsap.defaults({ ease: EASE.outExpo, overwrite: 'auto' });

export { gsap, ScrollTrigger, SplitText };
