/** Shared (server + client) locale primitives. */
export const LOCALES = ['de', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'de';
/** Cookie that carries the visitor's choice (1 year, whole site incl. admin + kiosk). */
export const LOCALE_COOKIE = 'wf_lang';

export const isLocale = (v: unknown): v is Locale =>
  typeof v === 'string' && (LOCALES as readonly string[]).includes(v);

/** BCP-47 tag for Intl formatting. */
export const intlTag = (locale: Locale) => (locale === 'en' ? 'en-GB' : 'de-DE');

/** Picks the first supported language from an Accept-Language header. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale | null {
  if (!header) return null;
  for (const part of header.split(',')) {
    const tag = part.trim().split(';')[0].toLowerCase();
    if (tag.startsWith('de')) return 'de';
    if (tag.startsWith('en')) return 'en';
  }
  return null;
}
