import type { HoursMap, ShopInfo } from '@/lib/settings';

/**
 * The shapes the demo board works with.
 *
 * Phase one has no database: these live in the browser (lib/demo/store.ts). The field names are
 * the ones a Supabase table would carry, so phase two replaces the store's body and leaves every
 * screen untouched.
 *
 * Dates are plain `YYYY-MM-DD` strings and times `HH:MM`, in the studio's own local reckoning —
 * no time zones, because a wrapping job is booked in days and a look at a car in half hours.
 */

/** A job is planned, on the bench, or finished. One direction only; the board never walks it back. */
export type JobStatus = 'geplant' | 'in_arbeit' | 'fertig';

/** An enquiry walks: arrived → the car was seen → a quote went out → the work was ordered. */
export type InquiryStatus = 'neu' | 'besichtigt' | 'angebot' | 'beauftragt';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  /** when they first came, `YYYY-MM-DD` */
  since: string;
}

export interface Vehicle {
  id: string;
  customerId: string;
  make: string;
  model: string;
  /** as typed, e.g. "2019" — a free-text field on the booking form, never arithmetic */
  year: string;
  /** German plate, e.g. "W-AB 1234" */
  plate: string;
  /** the film laid on it, or the film asked for */
  film: string;
  /** the finish in plain words, e.g. "Satin Dunkelgrün" */
  colour: string;
}

export interface Job {
  id: string;
  vehicleId: string;
  /** a service slug from lib/demo/services.ts */
  kind: string;
  status: JobStatus;
  /** first day on the bench, `YYYY-MM-DD` */
  from: string;
  /** last day on the bench, `YYYY-MM-DD`, inclusive */
  to: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicle: Pick<Vehicle, 'make' | 'model' | 'year' | 'plate'>;
  /** what they want done, in their own words */
  wish: string;
  /** the inspection slot they picked, `YYYY-MM-DDTHH:MM`, or null when they asked to be called */
  slot: string | null;
  status: InquiryStatus;
  /** `YYYY-MM-DDTHH:MM` */
  createdAt: string;
}

export interface DemoStore {
  customers: Customer[];
  vehicles: Vehicle[];
  jobs: Job[];
  inquiries: Inquiry[];
  /** the studio's own facts, editable from the board — see lib/demo/shop.ts for the defaults */
  shop: ShopInfo;
  hours: HoursMap;
}
