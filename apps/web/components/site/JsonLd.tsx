import { site, type Content } from '@/lib/content';
import { openingHoursSpecification, type Settings } from '@/lib/settings';
import type { Locale } from '@/lib/i18n/locale';

/**
 * AutoBodyShop structured data.
 *
 * `metadataBase` is not available to a component, and phase one ships with no environment
 * variables, so every URL here is relative to the deployment Next.js resolves at render.
 * Fields the studio has not given — telephone, e-mail, a rating — are left out rather than
 * guessed: a wrong phone number in search results is worse than none.
 */
export function JsonLd({
  settings,
  content,
  locale,
}: {
  settings: Settings;
  content: Content;
  locale: Locale;
}) {
  const { shop } = settings;
  const data = {
    '@context': 'https://schema.org',
    '@type': ['AutoBodyShop', 'LocalBusiness'],
    '@id': '/#business',
    name: shop.name,
    description: content.description,
    slogan: site.tagline,
    email: shop.email || undefined,
    telephone: shop.phone || undefined,
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: shop.street || undefined,
      postalCode: shop.zip || undefined,
      addressLocality: shop.city,
      addressCountry: shop.country,
    },
    hasMap: shop.mapsUrl || undefined,
    openingHoursSpecification: openingHoursSpecification(settings.hours),
    sameAs: [
      shop.instagram ? `https://instagram.com/${shop.instagram}` : null,
      shop.tiktok ? `https://www.tiktok.com/@${shop.tiktok}` : null,
    ].filter(Boolean),
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: '/termin', inLanguage: locale },
      result: {
        '@type': 'Reservation',
        name: locale === 'en' ? 'Free inspection' : 'Kostenlose Besichtigung',
      },
    },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
