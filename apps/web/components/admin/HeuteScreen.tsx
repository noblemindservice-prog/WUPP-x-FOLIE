'use client';

import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import { todayYmd } from '@/lib/demo/board';
import { BoardColumn, BoardEmpty, JOB_WORD, dayLong, daySpan, serviceName, timeOf } from './board';

/**
 * The screen the studio opens in the morning: who is coming to have a car looked at today, and
 * which cars are on the bench right now.
 *
 * "On the bench" is every job whose span covers today, whatever its status — not only the ones
 * marked `in_arbeit`. A car that was finished this morning is still standing in the shop until
 * its owner collects it, and a car planned for today has not been started yet but is expected.
 * Filtering by status would make a job vanish from the screen the moment it was marked done,
 * which is the one thing the person who just pressed the button does not want.
 */
export function HeuteScreen() {
  const [store, update] = useStore();
  const today = todayYmd();

  const inspections = store.inquiries
    .filter((q) => q.slot !== null && q.slot.startsWith(today))
    .sort((a, b) => (a.slot ?? '').localeCompare(b.slot ?? ''));

  const inShop = [...store.jobs]
    .filter((j) => j.from <= today && today <= j.to)
    .sort((a, b) => a.from.localeCompare(b.from));

  const finish = (id: string) =>
    update((s) => ({
      ...s,
      jobs: s.jobs.map((j) => (j.id === id ? { ...j, status: 'fertig' } : j)),
    }));

  if (inspections.length === 0 && inShop.length === 0) {
    return (
      <>
        <PageBar title="Heute" />
        <BoardEmpty
          title="Für heute steht nichts an."
          text="Keine Besichtigung und kein Fahrzeug in der Werkstatt. Sobald eine Anfrage einen Termin wählt, steht sie hier."
        />
      </>
    );
  }

  return (
    <>
      <PageBar title="Heute" />
      <p className="bd-lede">{dayLong(today)}</p>
      <div className="bd-cols">
        <BoardColumn
          title="Besichtigungen"
          note={
            inspections.length > 0
              ? `${inspections.length} ${inspections.length === 1 ? 'Termin' : 'Termine'}`
              : undefined
          }
        >
          {inspections.length === 0 ? (
            <p className="bd-none">Heute kommt niemand zur Besichtigung.</p>
          ) : (
            <ul className="bd-list">
              {inspections.map((q) => (
                <li className="bd-card" data-inspection={q.id} key={q.id}>
                  <div className="bd-card-h">
                    <strong>{timeOf(q.slot ?? '')}</strong>
                    <span className="bd-tag" data-status={q.status}>
                      {q.status}
                    </span>
                  </div>
                  <p className="bd-card-sub">
                    {q.name} · {q.vehicle.make} {q.vehicle.model}
                  </p>
                  {q.vehicle.plate ? <p className="ap-xs">{q.vehicle.plate}</p> : null}
                  <p className="bd-wish-full">{q.wish}</p>
                  {/* The public form marks the phone optional, so an enquiry without one is an
                      ordinary state — and `tel:` with nothing after it is a link that dials
                      nothing. The e-mail address is what every enquiry carries. */}
                  {q.phone ? (
                    <p className="ap-xs">
                      <a className="bd-link" href={`tel:${q.phone.replace(/\s+/g, '')}`}>
                        {q.phone}
                      </a>
                    </p>
                  ) : (
                    <p className="ap-xs">
                      <a className="bd-link" href={`mailto:${q.email}`}>
                        {q.email}
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </BoardColumn>

        <BoardColumn
          title="In der Werkstatt"
          note={
            inShop.length > 0
              ? `${inShop.length} ${inShop.length === 1 ? 'Fahrzeug' : 'Fahrzeuge'}`
              : undefined
          }
        >
          {inShop.length === 0 ? (
            <p className="bd-none">Gerade steht kein Fahrzeug bei Ihnen.</p>
          ) : (
            <ul className="bd-list">
              {inShop.map((j) => {
                const vehicle = store.vehicles.find((v) => v.id === j.vehicleId);
                const customer = store.customers.find((c) => c.id === vehicle?.customerId);
                return (
                  <li className="bd-card" data-in-shop={vehicle?.plate ?? j.vehicleId} key={j.id}>
                    <div className="bd-card-h">
                      <strong>{vehicle?.plate ?? '—'}</strong>
                      <span className="bd-tag" data-status={j.status}>
                        {JOB_WORD[j.status]}
                      </span>
                    </div>
                    <p className="bd-card-sub">
                      {vehicle ? `${vehicle.make} ${vehicle.model}` : 'Fahrzeug unbekannt'} ·{' '}
                      {serviceName(j.kind)}
                    </p>
                    <p className="ap-xs">
                      {daySpan(j.from, j.to)}
                      {customer ? ` · ${customer.name}` : ''}
                    </p>
                    {j.status === 'fertig' ? null : (
                      <button type="button" className="bd-btn" onClick={() => finish(j.id)}>
                        Als fertig markieren
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </BoardColumn>
      </div>
    </>
  );
}
