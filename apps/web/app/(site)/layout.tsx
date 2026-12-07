import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { PageTransition } from '@/components/motion/PageTransition';
import { Cursor } from '@/components/motion/Cursor';
import { Intro } from '@/components/motion/Intro';
import { Nav } from '@/components/site/Nav';
import { StickyPill } from '@/components/site/StickyPill';
import { Footer } from '@/components/site/Footer';
import { JsonLd } from '@/components/site/JsonLd';
import { CookieBanner } from '@/components/site/CookieBanner';
import { getSettings } from '@/lib/settings';
import { getContent, getLocale } from '@/lib/i18n/server';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, content, locale] = await Promise.all([getSettings(), getContent(), getLocale()]);

  return (
    <SmoothScroll>
      <PageTransition>
        <JsonLd settings={settings} content={content} locale={locale} />
        <Intro />
        <Nav />
        <main id="main">{children}</main>
        <Footer settings={settings} content={content} />
        <StickyPill />
        <CookieBanner />
        <Cursor />
      </PageTransition>
    </SmoothScroll>
  );
}
