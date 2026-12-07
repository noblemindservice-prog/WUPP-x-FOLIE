/**
 * Every word of the public site, in German and English.
 *
 * The German is the studio's own, lifted from the landing page this repo started as
 * (legacy-landing/wupp/). Pick a language with `contentFor(locale)`; on the server use
 * `getContent()`, in a client component `useContent()`.
 *
 * Shop facts — address, hours, phone — are deliberately NOT here. They live in
 * lib/demo/shop.ts and reach the page through getSettings(), so there is one place to
 * correct them and no chance of a second, stale copy in the copy deck.
 */
import type { Locale } from '@/lib/i18n/locale';

/** Locale-independent brand facts. */
export const site = {
  name: 'WUPP × FOLIE',
  wordmark: 'WUPP × FOLIE',
  wordmarkSub: 'IHR FOLIERER IM TAL',
  tagline: 'Folierung. Lackschutz. Tönung.',
  city: 'Wuppertal',
  instagram: 'wuppxfolie',
} as const;

export type PanelName = 'film' | 'squeegee' | 'weave' | 'tint' | 'chrome';

/** A section's artwork: one of the studio's own photos, or a drawn panel. */
export type Art = { kind: 'photo'; src: string; alt: string } | { kind: 'panel'; name: PanelName };

export interface Content {
  description: string;
  nav: { label: string; href: string }[];
  hero: {
    topLabels: string[];
    sub: string;
    cta: string;
    secondary: string;
    reviewsLabel: string;
    marquee: string[];
    photo: string;
    photoAlt: string;
  };
  stats: { value: string; unit: string; label: string }[];
  about: {
    marker: { text: string; label: string };
    headline: string;
    blendWords: string[];
    paragraph: string;
    corners: { bl: string; tr: string };
    art: [Art, Art];
  };
  services: {
    marker: { text: string; label: string };
    headline: [string, string];
    sub: string;
    micro: [string, string];
    cta: string;
    detailCta: string;
    blocks: {
      n: string;
      /** technical index in place of the source build's kanji, e.g. "01 / VOLL" */
      marker: string;
      slug: string;
      title: string;
      description: string;
      features: string[];
      art: Art;
    }[];
  };
  process: {
    eyebrow: string;
    headline: string;
    steps: { n: string; title: string; body: string }[];
  };
  packages: {
    headline: string;
    sub: string;
    cta: string;
    note: string;
    cards: {
      slug: string;
      name: string;
      /** always null: a wrap is quoted after the car has been seen */
      price: null;
      label: string;
      style: 'default' | 'popular';
      includes: string[];
    }[];
  };
  gallery: {
    marker: { text: string; label: string };
    copy: string;
    marquee: string;
    hoverLabel: string;
    filmLabel: string;
    yearLabel: string;
    cards: { n: string; year: string; film: string; title: string; tags: string[]; art: Art }[];
  };
  faq: {
    eyebrow: string;
    headline: string;
    items: { q: string; a: string }[];
  };
  highlights: {
    marker: { text: string; label: string };
    copy: string;
    headline: string;
    years: string;
    art: Art;
  };
  footer: {
    navigation: { label: string; href: string }[];
    copyright: string;
    headings: { nav: string; contact: string; hours: string; social: string };
    closed: string;
  };
  sticky: { label: string; href: string };
}

const media = {
  heroPhoto: '/media/wrap-rs7.png',
  wrapRs5: '/media/wrap-rs5.png',
  wrapDetail: '/media/wrap-detail.png',
};

const de: Content = {
  description:
    'Vollfolierung, Farbwechsel, Lackschutz und Scheibentönung — Handarbeit aus dem Studio in Wuppertal. Kostenlose Besichtigung online buchen.',
  nav: [
    { label: 'Leistungen', href: '/leistungen' },
    { label: 'Galerie', href: '/galerie' },
    { label: 'Über uns', href: '/ueber' },
    { label: 'Termin', href: '/termin' },
  ],
  hero: {
    topLabels: ['01. Vollfolierung', '02. Farbwechsel', '03. Lackschutz', '04. Scheibentönung'],
    sub: 'Folierung, Lackschutz und Scheibentönung — millimetergenau verlegt, mitten im Tal.',
    cta: 'Kostenlose Besichtigung',
    secondary: 'Leistungen ansehen',
    reviewsLabel: 'Google-Bewertungen',
    marquee: [
      'Festpreis nach Besichtigung',
      '5 Jahre Garantie',
      '3M · Avery · KPMF',
      'Farbmuster im Studio',
      'Wuppertal',
    ],
    photo: media.heroPhoto,
    photoAlt: 'Foliertes Fahrzeug im Studio',
  },
  stats: [
    { value: '500', unit: '+', label: 'folierte Fahrzeuge im Tal' },
    { value: '5', unit: 'J', label: 'Garantie auf die Verarbeitung' },
    { value: '48', unit: 'h', label: 'für die meisten Teilfolierungen' },
    { value: '3M', unit: '·', label: 'Premium-Folien · Avery · KPMF' },
  ],
  about: {
    marker: { text: 'Studio', label: 'WER' },
    headline: 'Handarbeit vom Fachbetrieb.',
    blendWords: ['Kanten', 'Griffe', 'Sicken'],
    paragraph:
      'Jede Folie sitzt millimetergenau — an Kanten, Griffen und Sicken. Wir verarbeiten ausschließlich Markenfolien von 3M, Avery und KPMF, und Beratung, Folierung, Scheibentönung und Lackschutz laufen komplett bei uns im Studio. Präzision, die man sieht und die bleibt.',
    corners: { bl: 'Wuppertal', tr: 'Seit Tag eins im Tal' },
    art: [
      { kind: 'photo', src: media.wrapDetail, alt: 'Folie wird von Hand verlegt' },
      { kind: 'panel', name: 'squeegee' },
    ],
  },
  services: {
    marker: { text: 'Leistungen', label: 'WAS' },
    headline: ['Alles rund', 'um die Folie'],
    sub: 'Vier Kernleistungen aus dem Studio — sauber, präzise, aus einer Hand.',
    micro: ['Festpreis', 'Nach kostenloser Besichtigung, ohne Überraschungen.'],
    cta: 'Termin buchen',
    detailCta: 'Preis anfragen',
    blocks: [
      {
        n: '01',
        marker: '01 / VOLL',
        slug: 'vollfolierung',
        title: 'Vollfolierung',
        description:
          'Komplette Neugestaltung Ihres Fahrzeugs — matt, glänzend oder satiniert, millimetergenau verlegt.',
        features: [
          'Griffe, Spiegel & Kanten inklusive',
          'Versiegelung der Nähte',
          '5 Jahre Garantie',
        ],
        art: { kind: 'photo', src: media.wrapRs5, alt: 'Vollfoliertes Fahrzeug in Mattgrau' },
      },
      {
        n: '02',
        marker: '02 / FARBE',
        slug: 'farbwechsel',
        title: 'Farbwechsel',
        description:
          'Neue Optik ohne Lackieren. Reversibel, lackschonend und in hunderten Farbtönen.',
        features: ['3M, Avery und KPMF', 'Matt, Glanz, Satin, Struktur', 'Muster im Studio'],
        art: { kind: 'panel', name: 'film' },
      },
      {
        n: '03',
        marker: '03 / SCHUTZ',
        slug: 'lackschutzfolie',
        title: 'Lackschutzfolie',
        description:
          'Transparente Schutzfolie gegen Steinschlag und Kratzer — unsichtbarer Schutz für den Lack.',
        features: [
          'Front, Kanten und Schweller',
          'Selbstheilende Oberfläche',
          'Keramikversiegelung',
        ],
        art: { kind: 'panel', name: 'weave' },
      },
      {
        n: '04',
        marker: '04 / GLAS',
        slug: 'scheibentoenung',
        title: 'Scheibentönung',
        description:
          'Fachgerechte Tönung nach StVZO — mehr Privatsphäre und weniger Hitze im Innenraum.',
        features: [
          'Nach StVZO eingetragen',
          'Passgenau zugeschnitten',
          'Weniger Hitze im Innenraum',
        ],
        art: { kind: 'panel', name: 'tint' },
      },
    ],
  },
  process: {
    eyebrow: 'Ablauf',
    headline: 'Drei Schritte zur neuen Optik.',
    steps: [
      {
        n: '01',
        title: 'Beratung & Farbwahl',
        body: 'Wir besprechen Wunschoptik, Folie und Farbton — mit echten Mustern zum Anfassen im Studio.',
      },
      {
        n: '02',
        title: 'Vorbereitung & Reinigung',
        body: 'Das Fahrzeug wird gründlich gereinigt, entfettet und Bauteil für Bauteil vorbereitet.',
      },
      {
        n: '03',
        title: 'Folierung & Übergabe',
        body: 'Präzise verlegt, versiegelt und final geprüft — Sie holen Ihr Fahrzeug frisch foliert ab.',
      },
    ],
  },
  packages: {
    headline: 'Faire Preise. Keine Überraschungen.',
    sub: 'Jedes Fahrzeug ist anders. Sie bekommen ein individuelles Festpreis-Angebot nach kostenloser Besichtigung.',
    cta: 'Anfrage senden',
    note: 'Preis auf Anfrage',
    cards: [
      {
        slug: 'teilfolierung',
        name: 'Teilfolierung',
        price: null,
        label: 'Der schnelle Look',
        style: 'default',
        includes: [
          'Chrome Delete',
          'Dach- & Spiegelfolierung',
          'Akzent- & Teilfolierung',
          'Termin online',
        ],
      },
      {
        slug: 'vollpaket',
        name: 'Vollfolierung',
        price: null,
        label: 'BELIEBT',
        style: 'popular',
        includes: [
          'Komplette Vollfolierung',
          'Farbe nach Wahl (3M / Avery)',
          'Griffe, Spiegel & Kanten inklusive',
          'Versiegelung der Nähte',
          '5 Jahre Garantie',
        ],
      },
      {
        slug: 'rundum-schutz',
        name: 'Rundum-Schutz',
        price: null,
        label: 'Das Komplettpaket',
        style: 'default',
        includes: [
          'Vollfolierung + PPF',
          'Lackschutz Front & Kanten',
          'Scheibentönung nach StVZO',
          'Keramikversiegelung',
          'Beratung vor Ort',
        ],
      },
    ],
  },
  gallery: {
    marker: { text: 'Galerie', label: 'WERK' },
    copy: 'Ausgewählte Arbeiten aus dem Studio.',
    marquee: 'WUPP × FOLIE',
    hoverLabel: 'Ansehen',
    filmLabel: 'Folie',
    yearLabel: 'Jahr',
    cards: [
      {
        n: '01',
        year: '2026',
        film: 'Satin Dark Grey',
        title: 'Sportlimousine, komplett',
        tags: ['Vollfolierung', 'Satin'],
        art: { kind: 'photo', src: media.wrapRs5, alt: 'Fahrzeug in Satin Dunkelgrau' },
      },
      {
        n: '02',
        year: '2026',
        film: 'Matte Charcoal',
        title: 'Kombi im Studiolicht',
        tags: ['Farbwechsel', 'Matt'],
        art: { kind: 'photo', src: media.heroPhoto, alt: 'Foliertes Fahrzeug im Studio' },
      },
      {
        n: '03',
        year: '2026',
        film: 'PPF klar',
        title: 'Lackschutz an der Kante',
        tags: ['Lackschutz', 'Detail'],
        art: { kind: 'photo', src: media.wrapDetail, alt: 'Folie wird von Hand verlegt' },
      },
      {
        n: '04',
        year: '2026',
        film: 'Struktur',
        title: 'Dach und Spiegel',
        tags: ['Teilfolierung'],
        art: { kind: 'panel', name: 'chrome' },
      },
    ],
  },
  faq: {
    eyebrow: 'Fragen',
    headline: 'Häufige Fragen',
    items: [
      {
        q: 'Wie lange hält eine Folierung?',
        a: 'Bei guter Pflege hält eine hochwertige Folierung fünf bis sieben Jahre. Auf unsere Verarbeitung geben wir fünf Jahre Garantie.',
      },
      {
        q: 'Schädigt die Folie den Lack?',
        a: 'Nein — im Gegenteil. Die Folie schützt den Originallack vor Steinschlag und UV. Sie lässt sich später rückstandsfrei und lackschonend wieder entfernen.',
      },
      {
        q: 'Wie lange dauert eine Vollfolierung?',
        a: 'Eine komplette Vollfolierung dauert je nach Fahrzeug und Aufwand zwei bis fünf Werktage. Teilfolierungen oft an einem einzigen Tag.',
      },
      {
        q: 'Kann ich jede Wunschfarbe bekommen?',
        a: 'Ja. Wir arbeiten mit 3M, Avery und KPMF und haben hunderte Farbtöne in Matt, Glanz, Satin und Struktur. Muster gibt es im Studio zum Anfassen.',
      },
      {
        q: 'Muss ich die Folierung anmelden?',
        a: 'Ein reiner Farbwechsel per Folie muss in Deutschland in die Fahrzeugpapiere eingetragen werden. Wir beraten Sie dazu und stellen die nötigen Unterlagen bereit.',
      },
    ],
  },
  highlights: {
    marker: { text: 'Warum wir', label: 'WARUM' },
    copy: 'Drei Gründe, warum Ihr Fahrzeug bei uns in den besten Händen ist.',
    headline: 'Premium-Folien. Alles aus einer Hand.',
    years: 'Im Tal zu Hause',
    art: { kind: 'panel', name: 'chrome' },
  },
  footer: {
    navigation: [
      { label: 'Leistungen', href: '/leistungen' },
      { label: 'Galerie', href: '/galerie' },
      { label: 'Über uns', href: '/ueber' },
      { label: 'Termin', href: '/termin' },
    ],
    copyright: 'Alle Rechte vorbehalten.',
    headings: { nav: 'Navigation', contact: 'Kontakt', hours: 'Öffnungszeiten', social: 'Social' },
    closed: 'geschlossen',
  },
  sticky: { label: 'Besichtigung buchen', href: '/termin' },
};

const en: Content = {
  description:
    'Full wraps, colour changes, paint protection and window tinting — hand-laid in the Wuppertal studio. Book a free inspection online.',
  nav: [
    { label: 'Services', href: '/leistungen' },
    { label: 'Gallery', href: '/galerie' },
    { label: 'About', href: '/ueber' },
    { label: 'Booking', href: '/termin' },
  ],
  hero: {
    topLabels: ['01. Full wrap', '02. Colour change', '03. Paint protection', '04. Tinting'],
    sub: 'Wrapping, paint protection and tinting — laid to the millimetre, here in the valley.',
    cta: 'Free inspection',
    secondary: 'See the services',
    reviewsLabel: 'Google reviews',
    marquee: [
      'Fixed price after the inspection',
      '5-year guarantee',
      '3M · Avery · KPMF',
      'Samples in the studio',
      'Wuppertal',
    ],
    photo: media.heroPhoto,
    photoAlt: 'A wrapped car in the studio',
  },
  stats: [
    { value: '500', unit: '+', label: 'cars wrapped in the valley' },
    { value: '5', unit: 'y', label: 'guarantee on our work' },
    { value: '48', unit: 'h', label: 'for most partial wraps' },
    { value: '3M', unit: '·', label: 'premium films · Avery · KPMF' },
  ],
  about: {
    marker: { text: 'Studio', label: 'WHO' },
    headline: 'Hand-laid, by a trade shop.',
    blendWords: ['edges', 'handles', 'creases'],
    paragraph:
      'Every film sits to the millimetre — around edges, handles and creases. We work only with brand films from 3M, Avery and KPMF, and advice, wrapping, tinting and paint protection all happen here in the studio. Precision you can see, and that stays.',
    corners: { bl: 'Wuppertal', tr: 'In the valley since day one' },
    art: [
      { kind: 'photo', src: media.wrapDetail, alt: 'Film being laid by hand' },
      { kind: 'panel', name: 'squeegee' },
    ],
  },
  services: {
    marker: { text: 'Services', label: 'WHAT' },
    headline: ['Everything', 'about film'],
    sub: 'Four things we do, cleanly and precisely, all under one roof.',
    micro: ['Fixed price', 'After a free inspection, with no surprises.'],
    cta: 'Book a slot',
    detailCta: 'Ask for a price',
    blocks: [
      {
        n: '01',
        marker: '01 / VOLL',
        slug: 'vollfolierung',
        title: 'Full wrap',
        description:
          'Your car made new from end to end — matte, gloss or satin, laid to the millimetre.',
        features: ['Handles, mirrors and edges included', 'Seams sealed', '5-year guarantee'],
        art: { kind: 'photo', src: media.wrapRs5, alt: 'A car wrapped in satin dark grey' },
      },
      {
        n: '02',
        marker: '02 / FARBE',
        slug: 'farbwechsel',
        title: 'Colour change',
        description:
          'A new colour without paint. Reversible, kind to the lacquer, in hundreds of shades.',
        features: ['3M, Avery and KPMF', 'Matte, gloss, satin, textured', 'Samples in the studio'],
        art: { kind: 'panel', name: 'film' },
      },
      {
        n: '03',
        marker: '03 / SCHUTZ',
        slug: 'lackschutzfolie',
        title: 'Paint protection',
        description: 'Clear film against stone chips and scratches — protection you cannot see.',
        features: ['Front, edges and sills', 'Self-healing surface', 'Ceramic sealant'],
        art: { kind: 'panel', name: 'weave' },
      },
      {
        n: '04',
        marker: '04 / GLAS',
        slug: 'scheibentoenung',
        title: 'Window tinting',
        description: 'Tinting to German road rules — more privacy, less heat inside.',
        features: ['Registered to StVZO', 'Cut to fit', 'Less heat inside'],
        art: { kind: 'panel', name: 'tint' },
      },
    ],
  },
  process: {
    eyebrow: 'How it works',
    headline: 'Three steps to the new look.',
    steps: [
      {
        n: '01',
        title: 'Advice and colour',
        body: 'We talk through the look, the film and the shade — with real samples to handle in the studio.',
      },
      {
        n: '02',
        title: 'Prep and cleaning',
        body: 'The car is cleaned, degreased and prepared panel by panel.',
      },
      {
        n: '03',
        title: 'Wrap and handover',
        body: 'Laid precisely, sealed, checked over — and you collect it freshly wrapped.',
      },
    ],
  },
  packages: {
    headline: 'Fair prices. No surprises.',
    sub: 'Every car is different. You get an individual fixed-price quote after a free inspection.',
    cta: 'Send a request',
    note: 'Price on request',
    cards: [
      {
        slug: 'teilfolierung',
        name: 'Partial wrap',
        price: null,
        label: 'The quick look',
        style: 'default',
        includes: ['Chrome delete', 'Roof and mirrors', 'Accents and panels', 'Book online'],
      },
      {
        slug: 'vollpaket',
        name: 'Full wrap',
        price: null,
        label: 'POPULAR',
        style: 'popular',
        includes: [
          'The whole car wrapped',
          'Your choice of colour (3M / Avery)',
          'Handles, mirrors and edges included',
          'Seams sealed',
          '5-year guarantee',
        ],
      },
      {
        slug: 'rundum-schutz',
        name: 'All-round protection',
        price: null,
        label: 'Everything at once',
        style: 'default',
        includes: [
          'Full wrap + PPF',
          'Paint protection, front and edges',
          'Tinting to StVZO',
          'Ceramic sealant',
          'Advice on site',
        ],
      },
    ],
  },
  gallery: {
    marker: { text: 'Gallery', label: 'WORK' },
    copy: 'Selected work from the studio.',
    marquee: 'WUPP × FOLIE',
    hoverLabel: 'View',
    filmLabel: 'Film',
    yearLabel: 'Year',
    cards: [
      {
        n: '01',
        year: '2026',
        film: 'Satin Dark Grey',
        title: 'Sports saloon, complete',
        tags: ['Full wrap', 'Satin'],
        art: { kind: 'photo', src: media.wrapRs5, alt: 'A car in satin dark grey' },
      },
      {
        n: '02',
        year: '2026',
        film: 'Matte Charcoal',
        title: 'Estate under studio light',
        tags: ['Colour change', 'Matte'],
        art: { kind: 'photo', src: media.heroPhoto, alt: 'A wrapped car in the studio' },
      },
      {
        n: '03',
        year: '2026',
        film: 'PPF clear',
        title: 'Paint protection on an edge',
        tags: ['Protection', 'Detail'],
        art: { kind: 'photo', src: media.wrapDetail, alt: 'Film being laid by hand' },
      },
      {
        n: '04',
        year: '2026',
        film: 'Textured',
        title: 'Roof and mirrors',
        tags: ['Partial wrap'],
        art: { kind: 'panel', name: 'chrome' },
      },
    ],
  },
  faq: {
    eyebrow: 'Questions',
    headline: 'Common questions',
    items: [
      {
        q: 'How long does a wrap last?',
        a: 'Looked after well, a quality wrap lasts five to seven years. We guarantee our workmanship for five.',
      },
      {
        q: 'Does the film damage the paint?',
        a: 'No — the opposite. The film protects the original paint from stone chips and UV, and it comes off later cleanly, without residue.',
      },
      {
        q: 'How long does a full wrap take?',
        a: 'Two to five working days, depending on the car and the work involved. Partial wraps are often done in a single day.',
      },
      {
        q: 'Can I have any colour I want?',
        a: 'Yes. We work with 3M, Avery and KPMF, with hundreds of shades in matte, gloss, satin and texture. There are samples in the studio to handle.',
      },
      {
        q: 'Do I have to register the wrap?',
        a: 'In Germany a pure colour change by film has to go into the vehicle papers. We advise you on that and prepare the paperwork.',
      },
    ],
  },
  highlights: {
    marker: { text: 'Why us', label: 'WHY' },
    copy: 'Three reasons your car is in good hands here.',
    headline: 'Premium films. Everything under one roof.',
    years: 'At home in the valley',
    art: { kind: 'panel', name: 'chrome' },
  },
  footer: {
    navigation: [
      { label: 'Services', href: '/leistungen' },
      { label: 'Gallery', href: '/galerie' },
      { label: 'About', href: '/ueber' },
      { label: 'Booking', href: '/termin' },
    ],
    copyright: 'All rights reserved.',
    headings: { nav: 'Navigation', contact: 'Contact', hours: 'Opening hours', social: 'Social' },
    closed: 'closed',
  },
  sticky: { label: 'Book an inspection', href: '/termin' },
};

const dict: Record<Locale, Content> = { de, en };

export function contentFor(locale: Locale): Content {
  return dict[locale] ?? de;
}
