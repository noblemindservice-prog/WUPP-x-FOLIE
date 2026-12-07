import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { GridLines } from '@/components/ui/GridLines';
import { BookingFlow } from '@/components/booking/BookingFlow';
import { getServices, getSettings } from '@/lib/settings';
import { getContent, getDict, getLocale } from '@/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDict();
  return {
    title: d.pages.booking.title,
    description: d.pages.booking.lede,
    alternates: { canonical: '/termin' },
  };
}

export default async function TerminPage() {
  const locale = await getLocale();
  const [settings, services, content] = await Promise.all([
    getSettings(),
    getServices(locale),
    getContent(),
  ]);

  return (
    <>
      <PageHeader
        marker={content.booking.marker.text}
        label={content.booking.marker.label}
        title={content.booking.title}
        sub={content.booking.lede}
      />
      <section className="book surface-paper container-grid" aria-label={content.booking.title}>
        <GridLines />
        <div className="book-grid grid-12">
          <p className="book-note body-2">{content.booking.priceNote}</p>
          <BookingFlow services={services} settings={settings} />
        </div>
      </section>
    </>
  );
}
