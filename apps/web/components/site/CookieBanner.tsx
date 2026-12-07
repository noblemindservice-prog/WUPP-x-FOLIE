'use client';

import { useEffect, useState } from 'react';
import { useDict } from '@/lib/i18n/context';

const KEY = 'wf:consent';

/**
 * A one-button notice: this build sets no analytics and no advertising cookie, so there is
 * nothing to consent to and nothing to refuse — only something to say once and remember.
 *
 * Every localStorage call is guarded: a browser with storage switched off shows the notice
 * each visit rather than throwing on first paint.
 */
function readSeen(): boolean {
  try {
    return localStorage.getItem(KEY) === 'seen';
  } catch {
    return false;
  }
}

export function CookieBanner() {
  const d = useDict();
  const [seen, setSeen] = useState(true);
  const [ready, setReady] = useState(false);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    setSeen(readSeen());
    setReady(true);
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(KEY, 'seen');
    } catch {
      /* storage refused — the notice simply returns next visit */
    }
    setHiding(true);
    window.setTimeout(() => setSeen(true), 260);
  };

  if (!ready || seen) return null;

  return (
    <div
      className={`cookie surface-ink${hiding ? ' is-hiding' : ''}`}
      role="dialog"
      aria-live="polite"
      aria-label={d.cookie.title}
    >
      <p className="cookie-text">{d.cookie.body}</p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn cookie-btn-primary" onClick={accept}>
          {d.cookie.accept}
        </button>
      </div>
    </div>
  );
}
