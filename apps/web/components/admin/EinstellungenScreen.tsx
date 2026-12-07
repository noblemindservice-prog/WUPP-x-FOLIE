'use client';

import { useEffect, useState } from 'react';
import { Input, PageBar } from '@/components/app';
import { loadStore, resetStore, useStore } from '@/lib/demo/store';
import type { DayKey, HoursMap, ShopInfo } from '@/lib/settings';

/**
 * The one screen the studio fills in during the demo itself.
 *
 * The phone number, the WhatsApp line, the mail address and the opening hours ship empty — they
 * are not known, and a wrong number on a live site is worse than none. Rather than invent them,
 * this form hands the owner a keyboard: what is typed here lands in the store the whole board and
 * the booking form read, and in phase two it lands in the same columns in the database.
 *
 * One range a day is all this form offers. A studio that closes for lunch gets a second range in
 * phase two; the stored shape already allows it.
 */

const DAYS: [DayKey, string][] = [
  ['mon', 'Montag'],
  ['tue', 'Dienstag'],
  ['wed', 'Mittwoch'],
  ['thu', 'Donnerstag'],
  ['fri', 'Freitag'],
  ['sat', 'Samstag'],
  ['sun', 'Sonntag'],
];

type DayForm = Record<DayKey, { from: string; to: string }>;

function toDayForm(hours: HoursMap): DayForm {
  const out = {} as DayForm;
  for (const [key] of DAYS) {
    const first = (hours[key] ?? [])[0];
    out[key] = { from: first?.[0] ?? '', to: first?.[1] ?? '' };
  }
  return out;
}

function toHours(form: DayForm): HoursMap {
  const out = {} as HoursMap;
  for (const [key] of DAYS) {
    const { from, to } = form[key];
    out[key] = from !== '' && to !== '' ? [[from, to]] : [];
  }
  return out;
}

export function EinstellungenScreen() {
  const [, update] = useStore();
  const [shop, setShop] = useState<ShopInfo | null>(null);
  const [days, setDays] = useState<DayForm | null>(null);
  const [saved, setSaved] = useState(false);
  /* The reset throws away every enquiry, job and vehicle the demo has collected, and it sits
     one button away from "Speichern". So it is armed first and carried out second. */
  const [armed, setArmed] = useState(false);

  /* The stored values arrive after mount, because the first render is the seed on both sides of
     hydration. The form takes its starting values from them once, and is the owner's after that. */
  useEffect(() => {
    const store = loadStore();
    setShop(store.shop);
    setDays(toDayForm(store.hours));
  }, []);

  if (shop === null || days === null) {
    return <PageBar title="Einstellungen" />;
  }

  const field = (key: keyof ShopInfo, label: string, type = 'text') => (
    <Input
      label={label}
      type={type}
      value={shop[key]}
      onChange={(e) => {
        setShop({ ...shop, [key]: e.target.value });
        setSaved(false);
        setArmed(false);
      }}
    />
  );

  const save = () => {
    update((s) => ({ ...s, shop, hours: toHours(days) }));
    setSaved(true);
    setArmed(false);
  };

  const reset = () => {
    const fresh = resetStore();
    setShop(fresh.shop);
    setDays(toDayForm(fresh.hours));
    setSaved(false);
    setArmed(false);
  };

  return (
    <>
      <PageBar title="Einstellungen" />
      <p className="bd-lede">
        Was hier steht, gilt sofort auf der Terminseite: die Zeiten hier sind die Zeiten, die ein
        Besucher dort wünschen kann. Kopf und Fuß der Website stehen in dieser Demo noch im Code —
        in Phase zwei lesen sie dieselben Felder.
      </p>

      <div className="bd-cols">
        <section className="bd-col">
          <header className="bd-col-h">
            <h2>Studio</h2>
          </header>
          <div className="bd-form">
            {field('name', 'Name')}
            {field('street', 'Straße und Hausnummer')}
            <div className="bd-form-row">
              {field('zip', 'PLZ')}
              {field('city', 'Ort')}
            </div>
            {field('phone', 'Telefon', 'tel')}
            {field('whatsapp', 'WhatsApp', 'tel')}
            {field('email', 'E-Mail', 'email')}
            {field('instagram', 'Instagram')}
            {field('mapsUrl', 'Google-Maps-Link', 'url')}
          </div>
        </section>

        <section className="bd-col">
          <header className="bd-col-h">
            <h2>Öffnungszeiten</h2>
            <span className="ap-xs">leer heißt geschlossen</span>
          </header>
          <div className="bd-hours">
            <div className="bd-hours-row bd-hours-head" aria-hidden="true">
              <span />
              <span>von</span>
              <span>bis</span>
            </div>
            {DAYS.map(([key, label]) => (
              <div className="bd-hours-row" key={key}>
                <span className="bd-hours-day">{label}</span>
                <Input
                  label="von"
                  aria-label={`${label} von`}
                  type="time"
                  value={days[key].from}
                  onChange={(e) => {
                    setDays({ ...days, [key]: { ...days[key], from: e.target.value } });
                    setSaved(false);
                    setArmed(false);
                  }}
                />
                <Input
                  label="bis"
                  aria-label={`${label} bis`}
                  type="time"
                  value={days[key].to}
                  onChange={(e) => {
                    setDays({ ...days, [key]: { ...days[key], to: e.target.value } });
                    setSaved(false);
                    setArmed(false);
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="bd-actions">
        <button type="button" className="bd-btn is-primary" onClick={save}>
          Speichern
        </button>
        {armed ? (
          <>
            <button type="button" className="bd-btn is-warn" onClick={reset}>
              Wirklich zurücksetzen
            </button>
            <button type="button" className="bd-btn" onClick={() => setArmed(false)}>
              Abbrechen
            </button>
            <span className="ap-xs" role="status">
              Das löscht alle Anfragen, Aufträge und Fahrzeuge der Demo.
            </span>
          </>
        ) : (
          <button type="button" className="bd-btn" onClick={() => setArmed(true)}>
            Demo zurücksetzen
          </button>
        )}
        {saved ? (
          <span className="bd-saved" role="status">
            Gespeichert
          </span>
        ) : null}
      </div>
    </>
  );
}
