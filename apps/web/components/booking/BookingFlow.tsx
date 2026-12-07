'use client';

import { useId, useMemo, useState } from 'react';
import type { Service, Settings } from '@/lib/settings';
import type { Inquiry } from '@/lib/demo/types';
import { useStore } from '@/lib/demo/store';
import { useContent, useLocale } from '@/lib/i18n/context';
import { formatDateTime, hmInTz, ymdInTz, zonedToUtc } from '@/lib/booking/tz';
import { SlotPicker } from './SlotPicker';
import { VehicleStep, type VehicleFormValues } from './VehicleStep';
import { Success } from './Success';

/**
 * The whole request, on one page, revealed a step at a time: which work, when, which car.
 *
 * The source build's flow ended in a price, a voucher code and a card. This one ends in an
 * enquiry: the look at the car is free, and a wrap is quoted after it has been seen. That is why
 * the summary rail says "Preis auf Anfrage" and why no figure appears anywhere in this file.
 *
 * What it writes is an `Inquiry` with status 'neu' into the demo store — the same store the board
 * reads, so the studio sees it the moment it is sent. Phase two swaps the store for Supabase.
 */
export function BookingFlow({ services, settings }: { services: Service[]; settings: Settings }) {
  const { booking } = useContent();
  const locale = useLocale();
  const [store, update] = useStore();
  const baseId = useId();

  // Einstellungen writes the studio's facts and hours into the same store the board reads. The
  // booking page is the one public screen whose behaviour depends on them, so it reads them from
  // there rather than from the build-time defaults — otherwise saving hours on the board changed
  // nothing a visitor could see.
  const live: Settings = useMemo(
    () => ({ ...settings, shop: store.shop, hours: store.hours }),
    [settings, store.shop, store.hours],
  );

  const [serviceId, setServiceId] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [slotPicked, setSlotPicked] = useState(false);
  const [done, setDone] = useState<{ reference: string; inquiry: Inquiry } | null>(null);

  const service = services.find((s) => s.id === serviceId) ?? null;
  const chosen = useMemo(() => (service ? [service] : []), [service]);

  const slotLabel = slot
    ? formatDateTime(zonedToUtc(slot.slice(0, 10), slot.slice(11, 16)), locale)
    : booking.summary.slotOpen;

  const submit = (values: VehicleFormValues) => {
    const now = new Date();
    const wish = [
      service?.name,
      values.colour ? `${booking.vehicle.colour}: ${values.colour}` : null,
      values.notes.trim() || null,
    ]
      .filter(Boolean)
      .join(' — ');

    const inquiry: Inquiry = {
      id: newId(),
      name: values.name,
      email: values.email,
      phone: values.phone.trim(),
      vehicle: {
        make: values.make,
        model: values.model,
        year: values.year.trim(),
        plate: values.plate.trim(),
      },
      wish,
      slot,
      status: 'neu',
      createdAt: `${ymdInTz(now)}T${hmInTz(now)}`,
    };

    update((s) => ({ ...s, inquiries: [inquiry, ...s.inquiries] }));
    setDone({ reference: reference(inquiry.id), inquiry });
  };

  if (done) {
    const lines = [
      `${booking.summary.service}: ${service?.name ?? '—'}`,
      `${booking.summary.slot}: ${slotLabel}`,
      `${booking.vehicle.make}: ${done.inquiry.vehicle.make} ${done.inquiry.vehicle.model}`,
      done.inquiry.vehicle.plate ? `${booking.vehicle.plate}: ${done.inquiry.vehicle.plate}` : null,
      done.inquiry.wish,
      `${booking.success.reference}: ${done.reference}`,
    ].filter(Boolean) as string[];
    const subject = `${booking.success.mailSubject} — ${done.reference}`;
    const body = lines.join('\n');
    const { email, whatsapp, instagram } = live.shop;

    return (
      <Success
        reference={done.reference}
        mailHref={
          email
            ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
            : null
        }
        whatsappHref={
          whatsapp
            ? `https://wa.me/${whatsapp.replace(/[^\d]/g, '')}?text=${encodeURIComponent(body)}`
            : null
        }
        instagramHref={instagram ? `https://www.instagram.com/${instagram}/` : null}
      />
    );
  }

  return (
    <div className="book-flow">
      <ol className="book-steps" aria-label={booking.title}>
        {booking.steps.map((label, i) => (
          <li
            key={label}
            className="book-steps-item"
            data-state={
              i === 0
                ? service
                  ? 'done'
                  : 'now'
                : i === 1
                  ? !service
                    ? 'todo'
                    : slotPicked
                      ? 'done'
                      : 'now'
                  : !slotPicked
                    ? 'todo'
                    : 'now'
            }
          >
            <span className="book-steps-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="book-steps-label">{label}</span>
          </li>
        ))}
      </ol>

      <section className="book-pick" aria-labelledby={`${baseId}-svc`}>
        <h2 id={`${baseId}-svc`} className="book-step-title display display-sm">
          {booking.service.heading}
        </h2>
        <p className="book-step-hint body-2">{booking.service.hint}</p>
        <ul className="book-pick-list">
          {services.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className="book-pick-card"
                data-service={s.id}
                data-active={s.id === serviceId}
                aria-labelledby={`${baseId}-${s.id}-n`}
                aria-describedby={s.description ? `${baseId}-${s.id}-d` : undefined}
                aria-pressed={s.id === serviceId}
                onClick={() => {
                  setServiceId(s.id);
                  setSlot(null);
                  setSlotPicked(false);
                }}
              >
                <span id={`${baseId}-${s.id}-n`} className="book-pick-name">
                  {s.name}
                </span>
                {s.description ? (
                  <span id={`${baseId}-${s.id}-d`} className="book-pick-desc">
                    {s.description}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {service ? (
        <section className="book-when">
          <SlotPicker
            settings={live}
            services={chosen}
            value={slot}
            onChange={(next) => {
              setSlot(next);
              setSlotPicked(true);
            }}
          />
        </section>
      ) : null}

      {service && slotPicked ? (
        <section className="book-who">
          <VehicleStep onSubmit={submit} />
        </section>
      ) : null}

      {service ? (
        <aside className="book-bar" aria-label={booking.summary.heading}>
          <dl className="book-bar-rows">
            <div>
              <dt>{booking.summary.service}</dt>
              <dd>{service.name}</dd>
            </div>
            <div>
              <dt>{booking.summary.slot}</dt>
              <dd>{slotPicked ? slotLabel : booking.summary.slotOpen}</dd>
            </div>
          </dl>
          <p className="book-bar-price">{booking.summary.price}</p>
        </aside>
      ) : null}
    </div>
  );
}

function newId(): string {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return `q-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/** Short, speakable, and derived from the id so the board can find the enquiry from it. */
function reference(id: string): string {
  const letters = id.replace(/[^0-9a-z]/gi, '').toUpperCase();
  return `WF-${letters.slice(0, 3)}${letters.slice(-3)}`;
}
