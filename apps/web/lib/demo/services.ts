import type { Service } from '@/lib/settings';
import type { Locale } from '@/lib/i18n/locale';
import { INSPECTION_MINUTES } from '@/lib/demo/shop';

/**
 * Seven entries: four services and three packages. Copy lifted from the studio's own landing
 * page (legacy-landing/wupp/Features.jsx and Pricing.jsx).
 *
 * Every one is priced at zero and runs for the length of an inspection, not of the job. A wrap
 * is quoted after the car has been seen; what a visitor books here is the free look at it.
 */
type Row = Omit<Service, 'name' | 'description'> & {
  name: Record<Locale, string>;
  description: Record<Locale, string>;
};

const rows: Row[] = [
  {
    id: 'vollfolierung',
    slug: 'vollfolierung',
    category: 'wrap',
    name: { de: 'Vollfolierung', en: 'Full wrap' },
    description: {
      de: 'Komplette Neugestaltung Ihres Fahrzeugs — matt, glänzend oder satiniert, millimetergenau verlegt.',
      en: 'Your car made new from end to end — matte, gloss or satin, laid to the millimetre.',
    },
    isPackage: false,
    includes: [],
    label: null,
    sort: 10,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'farbwechsel',
    slug: 'farbwechsel',
    category: 'wrap',
    name: { de: 'Farbwechsel', en: 'Colour change' },
    description: {
      de: 'Neue Optik ohne Lackieren. Reversibel, lackschonend und in hunderten Farbtönen.',
      en: 'A new colour without paint. Reversible, kind to the lacquer, in hundreds of shades.',
    },
    isPackage: false,
    includes: [],
    label: null,
    sort: 20,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'lackschutzfolie',
    slug: 'lackschutzfolie',
    category: 'protection',
    name: { de: 'Lackschutzfolie (PPF)', en: 'Paint protection film (PPF)' },
    description: {
      de: 'Transparente Schutzfolie gegen Steinschlag und Kratzer — unsichtbarer Schutz für den Lack.',
      en: 'Clear film against stone chips and scratches — protection you cannot see.',
    },
    isPackage: false,
    includes: [],
    label: null,
    sort: 30,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'scheibentoenung',
    slug: 'scheibentoenung',
    category: 'glass',
    name: { de: 'Scheibentönung', en: 'Window tinting' },
    description: {
      de: 'Fachgerechte Tönung nach StVZO — mehr Privatsphäre und weniger Hitze im Innenraum.',
      en: 'Tinting to German road rules — more privacy, less heat inside.',
    },
    isPackage: false,
    includes: [],
    label: null,
    sort: 40,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'teilfolierung',
    slug: 'teilfolierung',
    category: 'package',
    name: { de: 'Teilfolierung', en: 'Partial wrap' },
    description: {
      de: 'Dach, Spiegel, Akzente oder Chrome Delete — der schnelle neue Look.',
      en: 'Roof, mirrors, accents or a chrome delete — the quick new look.',
    },
    isPackage: true,
    includes: ['Chrome Delete', 'Dach- & Spiegelfolierung', 'Akzent- & Teilfolierung'],
    label: null,
    sort: 50,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'vollpaket',
    slug: 'vollpaket',
    category: 'package',
    name: { de: 'Vollfolierung komplett', en: 'Full wrap, complete' },
    description: {
      de: 'Komplette Farbfolierung in Wunschfarbe — matt, glänzend oder satiniert.',
      en: 'The whole car in the colour you choose — matte, gloss or satin.',
    },
    isPackage: true,
    includes: [
      'Komplette Vollfolierung',
      'Farbe nach Wahl (3M / Avery)',
      'Griffe, Spiegel & Kanten inklusive',
      'Versiegelung der Nähte',
      '5 Jahre Garantie',
    ],
    label: 'BELIEBT',
    sort: 60,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
  {
    id: 'rundum-schutz',
    slug: 'rundum-schutz',
    category: 'package',
    name: { de: 'Rundum-Schutz', en: 'All-round protection' },
    description: {
      de: 'Vollfolierung plus Lackschutz und Scheibentönung — das Komplettpaket.',
      en: 'The full wrap plus paint protection and tinting — everything at once.',
    },
    isPackage: true,
    includes: [
      'Vollfolierung + PPF',
      'Lackschutz Front & Kanten',
      'Scheibentönung nach StVZO',
      'Keramikversiegelung',
      'Premium-Materialien',
    ],
    label: null,
    sort: 70,
    priceCents: 0,
    durationMin: INSPECTION_MINUTES,
    bufferMin: 0,
  },
];

export function servicesFor(locale: Locale): Service[] {
  return rows.map(({ name, description, ...rest }) => ({
    ...rest,
    name: name[locale],
    description: description[locale],
  }));
}
