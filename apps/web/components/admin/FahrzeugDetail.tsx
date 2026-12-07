'use client';

import Link from 'next/link';
import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import { BoardEmpty, JOB_WORD, daySpan, dayLong, serviceName } from './board';

/**
 * One car's file.
 *
 * What a wrapping studio needs on this screen is the car: the make, the model, the plate, the
 * film that is on it and the finish that film gives. Nothing here counts visits, points or
 * no-shows — that was the source's idea of a customer, built for a shop seen every three weeks,
 * and a studio that sees a car twice in five years has no use for it.
 *
 * The two photo slots stand empty on purpose. Phase one ships no pictures of the studio's own
 * work, so the slots show what they are for rather than a stock car that is not theirs.
 */
export function FahrzeugDetail({ id }: { id: string }) {
  const [store] = useStore();
  const vehicle = store.vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <>
        <PageBar title="Fahrzeug" backHref="/admin/fahrzeuge" />
        <BoardEmpty
          title="Dieses Fahrzeug gibt es nicht mehr."
          text="Vielleicht wurde die Demo zurückgesetzt. Zurück zur Kartei."
        />
      </>
    );
  }

  const owner = store.customers.find((c) => c.id === vehicle.customerId);
  const jobs = [...store.jobs]
    .filter((j) => j.vehicleId === vehicle.id)
    .sort((a, b) => b.from.localeCompare(a.from));

  return (
    <>
      <PageBar title={vehicle.plate} backHref="/admin/fahrzeuge" />
      <p className="bd-lede">
        <Link className="bd-link" href="/admin/fahrzeuge">
          Fahrzeuge
        </Link>{' '}
        · {vehicle.make} {vehicle.model}
      </p>

      <div className="bd-cols" data-vehicle-detail={vehicle.id}>
        <section className="bd-col">
          <header className="bd-col-h">
            <h2>Fahrzeug</h2>
          </header>
          <dl className="bd-dl">
            <dt>Marke</dt>
            <dd>{vehicle.make}</dd>
            <dt>Modell</dt>
            <dd>{vehicle.model}</dd>
            <dt>Baujahr</dt>
            <dd>{vehicle.year}</dd>
            <dt>Kennzeichen</dt>
            <dd>{vehicle.plate}</dd>
            <dt>Folie</dt>
            <dd>{vehicle.film}</dd>
            <dt>Farbe</dt>
            <dd>{vehicle.colour}</dd>
          </dl>

          <header className="bd-col-h">
            <h2>Halter</h2>
          </header>
          <dl className="bd-dl">
            <dt>Name</dt>
            <dd>{owner?.name ?? '—'}</dd>
            <dt>Telefonnummer</dt>
            <dd>
              {owner ? (
                <a className="bd-link" href={`tel:${owner.phone.replace(/\s+/g, '')}`}>
                  {owner.phone}
                </a>
              ) : (
                '—'
              )}
            </dd>
            <dt>E-Mail</dt>
            <dd>
              {owner ? (
                <a className="bd-link" href={`mailto:${owner.email}`}>
                  {owner.email}
                </a>
              ) : (
                '—'
              )}
            </dd>
            <dt>Kunde seit</dt>
            <dd>{owner ? dayLong(owner.since) : '—'}</dd>
          </dl>
        </section>

        <section className="bd-col">
          <header className="bd-col-h">
            <h2>Aufträge</h2>
            <span className="ap-xs">
              {jobs.length} {jobs.length === 1 ? 'Auftrag' : 'Aufträge'}
            </span>
          </header>
          {jobs.length === 0 ? (
            <p className="bd-none">An diesem Fahrzeug wurde noch nichts gemacht.</p>
          ) : (
            <ul className="bd-list">
              {jobs.map((j) => (
                <li className="bd-card" key={j.id}>
                  <div className="bd-card-h">
                    <strong>{serviceName(j.kind)}</strong>
                    <span className="bd-tag" data-status={j.status}>
                      {JOB_WORD[j.status]}
                    </span>
                  </div>
                  <p className="ap-xs">{daySpan(j.from, j.to)}</p>
                </li>
              ))}
            </ul>
          )}

          <header className="bd-col-h">
            <h2>Bilder</h2>
            <span className="ap-xs">kommen aus dem Studio</span>
          </header>
          <div className="bd-shots">
            <figure className="bd-shot">
              <div className="bd-shot-box" aria-hidden="true" />
              <figcaption>Vorher</figcaption>
            </figure>
            <figure className="bd-shot">
              <div className="bd-shot-box" aria-hidden="true" />
              <figcaption>Nachher</figcaption>
            </figure>
          </div>
        </section>
      </div>
    </>
  );
}
