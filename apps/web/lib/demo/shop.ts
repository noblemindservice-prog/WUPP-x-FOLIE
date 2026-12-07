import type { HoursMap, ShopInfo } from '@/lib/settings';

/**
 * ───────────────────────────────────────────────────────────────────────────
 *  THE ONE PLACE THE STUDIO'S CONTACT DETAILS GO.
 *
 *  The address below is confirmed. The phone, WhatsApp, mail address and
 *  opening hours are not known yet, so they are empty rather than invented —
 *  a wrong number on a live shop site is worse than no number.
 *
 *  Fill them here, or from the board at /admin → Einstellungen, which writes
 *  the same shape into the demo store.
 * ───────────────────────────────────────────────────────────────────────────
 */
export const SHOP: ShopInfo = {
  name: 'WUPP × FOLIE',
  legalName: '',
  street: 'Vor d. Beule 9',
  zip: '42277',
  city: 'Wuppertal',
  country: 'DE',
  phone: '',
  whatsapp: '',
  email: '',
  instagram: 'wuppxfolie',
  tiktok: '',
  googleReviewUrl: '',
  mapsUrl: 'https://maps.app.goo.gl/hnCkwoiuWKZc6VmHA',
  reviewRating: '',
  reviewCount: '',
};

/** Empty until the studio states them: every day reads "geschlossen" rather than a guess. */
export const HOURS: HoursMap = {
  mon: [],
  tue: [],
  wed: [],
  thu: [],
  fri: [],
  sat: [],
  sun: [],
};

/** How long an inspection takes, and how far ahead the booking calendar runs. */
export const INSPECTION_MINUTES = 30;
export const BOOKING_HORIZON_DAYS = 28;
