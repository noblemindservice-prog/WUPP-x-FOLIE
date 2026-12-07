import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { Services } from '@/components/site/Services';
import { Packages } from '@/components/site/Packages';
import { getContent, getDict } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDict();
  return {
    title: d.pages.services.title,
    description: d.pages.services.lede,
    alternates: { canonical: '/leistungen' },
  };
}

export default async function LeistungenPage() {
  const [d, content] = await Promise.all([getDict(), getContent()]);
  return (
    <>
      <PageHeader
        marker={content.services.marker.text}
        label={content.services.marker.label}
        title={d.pages.services.title}
        sub={d.pages.services.lede}
      />
      <Services withHeader={false} />
      <Packages />
    </>
  );
}
