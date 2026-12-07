/**
 * UI strings: the words the interface says, as opposed to lib/content.ts, which holds what the
 * studio says about itself.
 *
 * The source build's dictionary ran to two thousand lines, most of it serving features phase one
 * does not have. This one starts small and grows with the screens that need it.
 */
export const de = {
  common: {
    close: 'Schließen',
    back: 'Zurück',
    next: 'Weiter',
    save: 'Speichern',
    saved: 'Gespeichert',
    cancel: 'Abbrechen',
    loading: 'Lädt …',
    required: 'Pflichtfeld',
    optional: 'optional',
    more: 'Mehr',
    menu: 'Menü',
  },
  nav: {
    skip: 'Zum Inhalt springen',
    open: 'Menü öffnen',
    close: 'Menü schließen',
    home: 'Zur Startseite',
    menu: 'Hauptmenü',
    language: 'Sprache',
  },
  cookie: {
    title: 'Cookies',
    body: 'Diese Seite nutzt nur technisch notwendige Cookies. Keine Werbung, kein Tracking.',
    accept: 'Verstanden',
  },
  pages: {
    services: { title: 'Leistungen', lede: 'Was wir im Studio machen.' },
    gallery: { title: 'Galerie', lede: 'Ausgewählte Arbeiten.' },
    about: { title: 'Über uns', lede: 'Das Studio im Tal.' },
    booking: { title: 'Termin', lede: 'Besichtigung vereinbaren — kostenlos und unverbindlich.' },
    notFound: {
      title: 'Seite nicht gefunden',
      body: 'Diese Seite gibt es nicht — oder nicht mehr.',
      cta: 'Zur Startseite',
    },
  },
};

export type Dict = typeof de;
