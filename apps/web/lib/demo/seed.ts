import type { Customer, DemoStore, Inquiry, Job, Vehicle } from '@/lib/demo/types';
import { HOURS, SHOP } from '@/lib/demo/shop';

/**
 * What the board holds the first time it is opened.
 *
 * Every date is counted from the day the seed is read, so the demo never goes stale: the board
 * always has something finished behind it, something on the bench now and something coming.
 * The names, plates and cars are invented — this is a showroom, not the studio's book.
 */

const DAY = 86_400_000;

/** `YYYY-MM-DD`, `offset` days from today. */
function day(offset: number): string {
  return new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);
}

/** `YYYY-MM-DDTHH:MM`, `offset` days from today at the given hour and minute. */
function at(offset: number, hour: number, minute = 0): string {
  const h = String(hour).padStart(2, '0');
  const m = String(minute).padStart(2, '0');
  return `${day(offset)}T${h}:${m}`;
}

const customers: Customer[] = [
  {
    id: 'c1',
    name: 'Melek Yıldız',
    phone: '0202 1100 41',
    email: 'm.yildiz@example.de',
    since: day(-640),
  },
  {
    id: 'c2',
    name: 'Jonas Brinkmann',
    phone: '0202 1100 42',
    email: 'jonas.brinkmann@example.de',
    since: day(-410),
  },
  {
    id: 'c3',
    name: 'Sarah Lindner',
    phone: '0202 1100 43',
    email: 's.lindner@example.de',
    since: day(-260),
  },
  {
    id: 'c4',
    name: 'Dennis Kowalski',
    phone: '0202 1100 44',
    email: 'd.kowalski@example.de',
    since: day(-150),
  },
  {
    id: 'c5',
    name: 'Aylin Demir',
    phone: '0202 1100 45',
    email: 'aylin.demir@example.de',
    since: day(-70),
  },
  {
    id: 'c6',
    name: 'Markus Hoffmann',
    phone: '0202 1100 46',
    email: 'm.hoffmann@example.de',
    since: day(-20),
  },
];

const vehicles: Vehicle[] = [
  {
    id: 'v1',
    customerId: 'c1',
    make: 'BMW',
    model: 'M4 Competition',
    year: '2022',
    plate: 'W-MY 440',
    film: 'KPMF Iced Anthracite',
    colour: 'Satin Anthrazit',
  },
  {
    id: 'v2',
    customerId: 'c2',
    make: 'Audi',
    model: 'RS3 Sportback',
    year: '2021',
    plate: 'W-JB 311',
    film: 'Avery SW900 Gloss',
    colour: 'Glanz Nardograu',
  },
  {
    id: 'v3',
    customerId: 'c3',
    make: 'VW',
    model: 'Golf 8 GTI',
    year: '2020',
    plate: 'W-SL 808',
    film: 'Oracal 970RA Matt',
    colour: 'Matt Olivgrün',
  },
  {
    id: 'v4',
    customerId: 'c4',
    make: 'Mercedes-Benz',
    model: 'A 45 S',
    year: '2023',
    plate: 'W-DK 455',
    film: 'Hexis Skintac Satin',
    colour: 'Satin Dunkelblau',
  },
  {
    id: 'v5',
    customerId: 'c5',
    make: 'Tesla',
    model: 'Model 3',
    year: '2023',
    plate: 'W-AD 300',
    film: 'Lackschutz PPF',
    colour: 'Serienlack, klar geschützt',
  },
  {
    id: 'v6',
    customerId: 'c6',
    make: 'Porsche',
    model: '718 Cayman',
    year: '2019',
    plate: 'W-MH 718',
    film: 'KPMF Matt Military Green',
    colour: 'Matt Militärgrün',
  },
  {
    id: 'v7',
    customerId: 'c1',
    make: 'Mini',
    model: 'Cooper S',
    year: '2018',
    plate: 'W-MY 170',
    film: 'Scheibentönung 20 %',
    colour: 'Serienlack',
  },
];

/** Five jobs: two behind us, one on the bench today, two ahead. Each runs three to seven days. */
const jobs: Job[] = [
  {
    id: 'j1',
    vehicleId: 'v3',
    kind: 'farbwechsel',
    status: 'fertig',
    from: day(-21),
    to: day(-16),
  },
  {
    id: 'j2',
    vehicleId: 'v7',
    kind: 'scheibentoenung',
    status: 'fertig',
    from: day(-9),
    to: day(-6),
  },
  {
    id: 'j3',
    vehicleId: 'v1',
    kind: 'vollfolierung',
    status: 'in_arbeit',
    from: day(-2),
    to: day(4),
  },
  {
    id: 'j4',
    vehicleId: 'v5',
    kind: 'lackschutzfolie',
    status: 'geplant',
    from: day(6),
    to: day(9),
  },
  { id: 'j5', vehicleId: 'v4', kind: 'vollpaket', status: 'geplant', from: day(12), to: day(18) },
];

/**
 * Six enquiries over the four states, so every column of the pipeline has something in it — and
 * the two newest are booked for today, so the board's Heute screen has a morning to show.
 */
const inquiries: Inquiry[] = [
  {
    id: 'q1',
    name: 'Nils Bergmann',
    email: 'nils.bergmann@example.de',
    phone: '0176 2200 11',
    vehicle: { make: 'BMW', model: 'M2', year: '2024', plate: 'W-NB 220' },
    wish: 'Vollfolierung in Satin Schwarz, Dach in Glanz schwarz abgesetzt.',
    slot: at(0, 10, 0),
    status: 'neu',
    createdAt: at(-1, 18, 42),
  },
  {
    id: 'q2',
    name: 'Carolin Faust',
    email: 'c.faust@example.de',
    phone: '0176 2200 12',
    vehicle: { make: 'VW', model: 'T6 California', year: '2019', plate: 'W-CF 601' },
    wish: 'Teilfolierung: Front, Spiegel und Heckklappe. Zwei Farben zur Auswahl.',
    slot: at(0, 14, 30),
    status: 'neu',
    createdAt: at(-1, 9, 15),
  },
  {
    id: 'q3',
    name: 'Erkan Polat',
    email: 'erkan.polat@example.de',
    phone: '0176 2200 13',
    vehicle: { make: 'Audi', model: 'A5 Coupé', year: '2017', plate: 'W-EP 540' },
    wish: 'Scheibentönung hinten, so dunkel wie erlaubt.',
    slot: at(-2, 11, 0),
    status: 'besichtigt',
    createdAt: at(-5, 16, 5),
  },
  {
    id: 'q4',
    name: 'Lea Schumacher',
    email: 'lea.schumacher@example.de',
    phone: '0176 2200 14',
    vehicle: { make: 'Fiat', model: '500e', year: '2022', plate: 'W-LS 500' },
    wish: 'Farbwechsel auf Pastellgrün, Felgen passend lackiert wenn möglich.',
    slot: null,
    status: 'besichtigt',
    createdAt: at(-7, 12, 20),
  },
  {
    id: 'q5',
    name: 'Tobias Reinhardt',
    email: 't.reinhardt@example.de',
    phone: '0176 2200 15',
    vehicle: { make: 'Ford', model: 'Mustang GT', year: '2016', plate: 'W-TR 500' },
    wish: 'Rundum-Schutz: Lackschutzfolie vorn, Tönung, Keramikversiegelung.',
    slot: at(-9, 15, 30),
    status: 'angebot',
    createdAt: at(-12, 10, 48),
  },
  {
    id: 'q6',
    name: 'Serpil Akgün',
    email: 's.akgun@example.de',
    phone: '0176 2200 16',
    vehicle: { make: 'Mercedes-Benz', model: 'A 45 S', year: '2023', plate: 'W-DK 455' },
    wish: 'Vollpaket, Termin nach Absprache. Auto steht schon bei Ihnen.',
    slot: at(-16, 9, 0),
    status: 'beauftragt',
    createdAt: at(-20, 17, 9),
  },
];

/** A fresh copy every call — callers mutate what they get. */
export function seedStore(): DemoStore {
  return structuredClone({
    customers,
    vehicles,
    jobs,
    inquiries,
    shop: SHOP,
    hours: HOURS,
  });
}
