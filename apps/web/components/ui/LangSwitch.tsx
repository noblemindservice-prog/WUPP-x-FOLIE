'use client';

import { useTransition } from 'react';
import { LOCALES, type Locale } from '@/lib/i18n/locale';
import { useLocale } from '@/lib/i18n/context';
import { setLocale } from '@/lib/i18n/actions';

/** DE / EN toggle — one cookie for the whole site, client area, admin and kiosk. */
export function LangSwitch({
  className = '',
  tone = 'auto',
}: {
  className?: string;
  tone?: 'auto' | 'ink' | 'paper';
}) {
  const locale = useLocale();
  const [pending, start] = useTransition();

  const choose = (next: Locale) => {
    if (next === locale || pending) return;
    start(async () => {
      await setLocale(next);
      // full reload: every server and client component re-renders in the new language
      window.location.reload();
    });
  };

  return (
    <div
      className={`lang-switch ${className}`}
      data-tone={tone}
      role="group"
      aria-label={locale === 'de' ? 'Sprache' : 'Language'}
      aria-busy={pending}
      data-testid="lang-switch"
    >
      {LOCALES.map((l, i) => (
        <span key={l} className="lang-switch-item">
          {i > 0 ? <span className="lang-switch-sep" aria-hidden="true" /> : null}
          <button
            type="button"
            className="lang-switch-btn"
            aria-pressed={l === locale}
            lang={l}
            onClick={() => choose(l)}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
