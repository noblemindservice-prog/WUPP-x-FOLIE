'use client';

import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { DEFAULT_LOCALE, type Locale } from './locale';
import { dict, type Dict } from './dict';
import { contentFor, type Content } from '@/lib/content';

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Provides the request locale to client components and keeps <html lang> in sync. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** UI strings for the current locale (client components). */
export function useDict(): Dict {
  return dict[useContext(LocaleContext)];
}

/** Marketing copy for the current locale (client components). */
export function useContent(): Content {
  return contentFor(useContext(LocaleContext));
}
