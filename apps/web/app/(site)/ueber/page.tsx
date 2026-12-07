import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { About } from '@/components/site/About';
import { getContent, getDict } from '@/lib/i18n/server';

/**
 * The source build gave this page the owner's portrait, name and signature. Nothing is known
 * about the people in this studio, and a fabricated bio is exactly the kind of detail a shop
 * owner would catch, so the page is the studio's own statement and nothing more.
 */
export async function generateMetadata(): Promise<Metadata> {
  const d = await getDict();
  return {
    title: d.pages.about.title,
    description: d.pages.about.lede,
    alternates: { canonical: '/ueber' },
  };
}

export default async function UeberPage() {
  const [d, content] = await Promise.all([getDict(), getContent()]);
  return (
    <>
      <PageHeader
        marker={content.about.marker.text}
        label={content.about.marker.label}
        title={d.pages.about.title}
        sub={d.pages.about.lede}
      />
      <About withMarker={false} />
    </>
  );
}
