'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { site } from '@/lib/content';

/**
 * The board's door.
 *
 * It is a demo gate, not authentication: the code is in the bundle and anyone who reads it is
 * in. What it does guarantee is the thing that matters while the studio is deciding whether to
 * take the site — that a stranger who lands on /admin is served no workshop data at all. The
 * children are not hidden with CSS and not rendered off-screen; they are not in the tree, and
 * the server never renders them either, because this is a client component that starts closed.
 *
 * Phase two replaces it with a Supabase session and a real role check.
 */
const CODE = 'demo';
const KEY = 'wf_admin_code';

function remembered(): boolean {
  try {
    return sessionStorage.getItem(KEY) === CODE;
  } catch {
    return false;
  }
}

function remember(): void {
  try {
    sessionStorage.setItem(KEY, CODE);
  } catch {
    /* private mode: the code holds for this page only */
  }
}

export function Gate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [wrong, setWrong] = useState(false);
  const id = useId();

  useEffect(() => {
    // `window.location`, not useSearchParams: this reads once, on the client, and keeps the
    // route out of Next's search-param suspense machinery.
    const fromUrl = new URLSearchParams(window.location.search).get('code');
    if (fromUrl ? fromUrl.trim().toLowerCase() === CODE : remembered()) {
      if (fromUrl) remember();
      setOpen(true);
    }
  }, []);

  if (open) return <>{children}</>;

  return (
    <div className="gate">
      <form
        className="gate-card"
        onSubmit={(e) => {
          e.preventDefault();
          if (typed.trim().toLowerCase() === CODE) {
            remember();
            setOpen(true);
          } else {
            setWrong(true);
          }
        }}
      >
        <span className="gate-mark" aria-hidden="true">
          <Image src="/media/wupp-logo.png" alt="" width={28} height={28} priority />
        </span>
        <p className="gate-brand">{site.wordmark}</p>
        <h1 className="gate-title">Studio-Ansicht</h1>

        <label htmlFor={`${id}-code`} className="gate-label">
          Zugangscode
        </label>
        <input
          id={`${id}-code`}
          type="password"
          className="gate-input"
          autoComplete="off"
          autoFocus
          value={typed}
          onChange={(e) => {
            setTyped(e.target.value);
            setWrong(false);
          }}
          aria-invalid={wrong || undefined}
          aria-describedby={wrong ? `${id}-err` : undefined}
        />
        {wrong ? (
          <p id={`${id}-err`} className="gate-error" role="alert">
            Code stimmt nicht.
          </p>
        ) : null}

        <button type="submit" className="gate-submit">
          Öffnen
        </button>
      </form>
    </div>
  );
}
