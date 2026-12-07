'use client';

import Link from 'next/link';
import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import { BoardEmpty } from './board';

/**
 * Every car the studio has worked on, newest plate first by owner.
 *
 * A wrapping studio keeps a file on the car, not on the customer: which film is on it, in which
 * finish, and what was done to it when. The owner is one line of that file.
 */
export function FahrzeugeScreen() {
  const [store] = useStore();

  if (store.vehicles.length === 0) {
    return (
      <>
        <PageBar title="Fahrzeuge" />
        <BoardEmpty
          title="Noch keine Fahrzeuge."
          text="Jedes Fahrzeug aus einer beauftragten Anfrage wird hier geführt — mit Folie, Farbton und allem, was daran gemacht wurde."
        />
      </>
    );
  }

  return (
    <>
      <PageBar title="Fahrzeuge" />
      <p className="bd-lede">
        {store.vehicles.length} {store.vehicles.length === 1 ? 'Fahrzeug' : 'Fahrzeuge'} in der
        Kartei
      </p>
      <ul className="bd-grid">
        {store.vehicles.map((v) => {
          const owner = store.customers.find((c) => c.id === v.customerId);
          const jobs = store.jobs.filter((j) => j.vehicleId === v.id).length;
          return (
            <li key={v.id}>
              <Link
                className="bd-card is-link"
                data-vehicle={v.id}
                href={`/admin/fahrzeuge/${v.id}`}
              >
                <div className="bd-card-h">
                  <strong>{v.plate}</strong>
                  <span className="ap-xs">{v.year}</span>
                </div>
                <p className="bd-card-sub">
                  {v.make} {v.model}
                </p>
                <p className="ap-xs">{v.film}</p>
                <p className="ap-xs">
                  {owner?.name ?? 'Halter unbekannt'} · {jobs} {jobs === 1 ? 'Auftrag' : 'Aufträge'}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
