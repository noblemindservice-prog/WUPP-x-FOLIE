'use client';

/**
 * Intro plays once per session (MOTION-SPEC §1). State lives on <html data-intro>:
 *   (none)  → intro overlay is playing / about to play
 *   'seen'  → already played this session (set by the inline head script before paint)
 *   'done'  → just finished playing in this page load
 */
export const INTRO_STORAGE_KEY = 'yb:intro';
export const INTRO_DONE_EVENT = 'yb:intro-done';

export function introAlreadySeen(): boolean {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    /* private mode */
  }
}

export function introFinished(): boolean {
  const s = document.documentElement.dataset.intro;
  return s === 'seen' || s === 'done';
}

export function dispatchIntroDone() {
  document.documentElement.dataset.intro = 'done';
  window.dispatchEvent(new CustomEvent(INTRO_DONE_EVENT));
}

/** Calls `cb` when the intro is out of the way — immediately if it already is. Returns an unsubscribe. */
export function onIntroDone(cb: () => void): () => void {
  if (introFinished()) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(INTRO_DONE_EVENT, handler, { once: true });
  return () => window.removeEventListener(INTRO_DONE_EVENT, handler);
}

/** Inline script for <head>: marks the intro as seen before first paint so nothing flashes. */
export const INTRO_HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')==='1'||matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','seen');}}catch(e){d.setAttribute('data-intro','seen');}if(matchMedia('(hover: hover) and (pointer: fine)').matches){d.classList.add('has-cursor');}})();`;
