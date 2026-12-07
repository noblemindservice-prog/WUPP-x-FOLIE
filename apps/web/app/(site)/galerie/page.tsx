import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { Gallery } from '@/components/site/Gallery';
import { getContent, getDict } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDict();
  return {
    title: d.pages.gallery.title,
    description: d.pages.gallery.lede,
    alternates: { canonical: '/galerie' },
  };
}

export default async function GaleriePage() {
  const [d, content] = await Promise.all([getDict(), getContent()]);
  return (
    <>
      <PageHeader
        marker={content.gallery.marker.text}
        label={content.gallery.marker.label}
        title={d.pages.gallery.title}
        sub={d.pages.gallery.lede}
        surface="ink"
      />
      <Gallery standalone />
    </>
  );
}
