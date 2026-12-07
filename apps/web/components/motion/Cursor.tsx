'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/motion/gsap';
import { isTouchDevice } from '@/lib/motion/useReducedMotion';

type CursorMode = 'default' | 'link' | 'image' | 'hidden';

/**
 * Custom cursor (MOTION-SPEC §2.3):
 *  - 16 px white ring, lags the pointer (lerp 0.15)
 *  - over links/buttons: 40 px ring, white fill at 15 %
 *  - over [data-cursor="image"]: 56 px red disc + arrow + label
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isTouchDevice()) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current!;
    const label = labelRef.current!;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let visible = false;
    let mode: CursorMode = 'default';

    const setMode = (next: CursorMode, text = '') => {
      if (next === mode && label.textContent === text) return;
      mode = next;
      el.dataset.mode = next;
      label.textContent = text;
    };

    /**
     * The ring is white, so on a light section it has to flip to ink to stay visible. Dark cards
     * sitting inside a light section (the Unisex flacon, the Black-Label package) say so with
     * data-cursor-surface, otherwise the section's own surface class decides.
     */
    const setSurface = (t: Element | null) => {
      const marked = t?.closest<HTMLElement>('[data-cursor-surface]');
      const section = t?.closest<HTMLElement>('.surface-paper, .surface-ink');
      el.dataset.surface =
        marked?.dataset.cursorSurface ??
        (section?.classList.contains('surface-paper') ? 'paper' : 'ink');
    };

    const resolve = (t: EventTarget | null) => {
      setSurface(t instanceof Element ? t : null);
      if (!(t instanceof Element)) return setMode('default');
      const hit = t.closest<HTMLElement>(
        '[data-cursor], a, button, [role="button"], input, textarea, select, label',
      );
      if (!hit) return setMode('default');
      const explicit = hit.dataset.cursor as CursorMode | undefined;
      if (explicit === 'image') return setMode('image', hit.dataset.cursorLabel ?? '');
      if (explicit === 'hidden') return setMode('hidden');
      setMode('link');
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        pos.x = target.x;
        pos.y = target.y;
        el.style.opacity = '1';
      }
    };
    const onOver = (e: PointerEvent) => resolve(e.target);
    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };
    const onDown = () => el.classList.add('is-down');
    const onUp = () => el.classList.remove('is-down');

    let lastScroll = -1;
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.15;
      pos.y += (target.y - pos.y) * 0.15;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      // scrolling moves a new section under a stationary pointer, and that fires no pointerover
      if (visible && window.scrollY !== lastScroll) {
        lastScroll = window.scrollY;
        setSurface(document.elementFromPoint(target.x, target.y));
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      gsap.ticker.remove(tick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} className="yb-cursor" data-mode="default" aria-hidden="true">
      <span className="yb-cursor-ring" />
      <span className="yb-cursor-disc">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
        </svg>
      </span>
      <span ref={labelRef} className="yb-cursor-label label" />
    </div>
  );
}
