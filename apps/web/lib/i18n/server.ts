import 'server-only';

import { cache } from 'react';
import { cookies } from 'next/headers';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from './locale';
import { dict, type Dict } from './dict';
import { contentFor, type Content } from '@/lib/content';

/** The request's locale: the wf_lang cookie, else German (the site's primary language). Cached per request. */
export const getLocale = cache(async (): Promise<Locale> => {
  const jar = await cookies();
  const fromCookie = jar.get(LOCALE_COOKIE)?.value;
  return isLocale(fromCookie) ? fromCookie : DEFAULT_LOCALE;
});

/** UI strings for the request's locale (server components / actions). */
export async function getDict(): Promise<Dict> {
  return dict[await getLocale()];
}

/** Marketing copy for the request's locale. */
export async function getContent(): Promise<Content> {
  return contentFor(await getLocale());
}
