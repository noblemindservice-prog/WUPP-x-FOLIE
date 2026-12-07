import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { fontClassName } from '@/lib/fonts';
import { INTRO_HEAD_SCRIPT } from '@/lib/motion/intro-state';
import { site } from '@/lib/content';
import { getContent, getLocale } from '@/lib/i18n/server';
import { LocaleProvider } from '@/lib/i18n/context';
import './globals.css';

/**
 * Phase one ships with no environment variables, so there is no NEXT_PUBLIC_SITE_URL and no
 * metadataBase: every canonical and sitemap URL is resolved from the request's own host. Set
 * a domain in Vercel and the links follow it with no code change.
 */
export async function generateMetadata(): Promise<Metadata> {
  const [content, locale] = await Promise.all([getContent(), getLocale()]);
  const suffix = locale === 'en' ? `Car wrapping in ${site.city}` : `Folierung in ${site.city}`;
  return {
    title: { default: `${site.name} — ${suffix}`, template: `%s — ${site.name}` },
    description: content.description,
    applicationName: site.name,
    keywords: [
      'Folierung Wuppertal',
      'Autofolierung',
      'Vollfolierung',
      'Farbwechsel',
      'Lackschutzfolie',
      'Scheibentönung',
      site.name,
    ],
    openGraph: {
      type: 'website',
      locale: locale === 'en' ? 'en_GB' : 'de_DE',
      siteName: site.name,
      title: `${site.name} — ${site.tagline}`,
      description: content.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${site.name} — ${site.tagline}`,
      description: content.description,
    },
    robots: { index: true, follow: true },
    alternates: { canonical: '/' },
  };
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={fontClassName} suppressHydrationWarning>
      <body>
        <Script id="wf-intro-state" strategy="beforeInteractive">
          {INTRO_HEAD_SCRIPT}
        </Script>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
