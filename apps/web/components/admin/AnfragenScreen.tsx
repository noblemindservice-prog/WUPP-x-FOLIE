'use client';

import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import type { InquiryStatus } from '@/lib/demo/types';
import { ADVANCE_LABEL, BoardEmpty, BoardColumn, nextStatus, stampShort } from './board';

/**
 * Every enquiry the site has taken, newest first, and one button per row that moves it along.
 *
 * The pipeline runs one way — `neu`, `besichtigt`, `angebot`, `beauftragt` — and the board never
 * walks it back. A studio that mis-clicks can reset the demo from Einstellungen; a real back-step
 * belongs to phase two, where a change of status is a row in a database with a history behind it.
 */
export function AnfragenScreen() {
  const [store, update] = useStore();

  const rows = [...store.inquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const advance = (id: string, status: InquiryStatus) =>
    update((s) => ({
      ...s,
      inquiries: s.inquiries.map((q) => (q.id === id ? { ...q, status } : q)),
    }));

  if (rows.length === 0) {
    return (
      <>
        <PageBar title="Anfragen" />
        <BoardEmpty
          title="Noch keine Anfragen."
          text="Was über das Formular auf der Website hereinkommt, steht hier — mit Fahrzeug, Wunsch und dem gewünschten Termin."
        />
      </>
    );
  }

  const open = rows.filter((q) => q.status !== 'beauftragt').length;

  return (
    <>
      <PageBar title="Anfragen" />
      <BoardColumn title="Eingang" note={`${rows.length} gesamt · ${open} offen`}>
        <div className="bd-table-wrap">
          <table className="bd-table">
            <thead>
              <tr>
                <th scope="col">Eingang</th>
                <th scope="col">Name</th>
                <th scope="col">Fahrzeug</th>
                <th scope="col">Kennzeichen</th>
                <th scope="col">Wunschtermin</th>
                <th scope="col">Wunsch</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => {
                const next = nextStatus(q.status);
                return (
                  <tr key={q.id} data-inquiry={q.id}>
                    <td className="bd-nowrap">{stampShort(q.createdAt)}</td>
                    <td>
                      {q.name}
                      <span className="bd-cell-sub">{q.email}</span>
                    </td>
                    <td className="bd-nowrap">
                      {q.vehicle.make} {q.vehicle.model}
                      <span className="bd-cell-sub">{q.vehicle.year}</span>
                    </td>
                    <td className="bd-nowrap">{q.vehicle.plate}</td>
                    {/* The form promises "wir bestätigen ihn": the studio can only do that if the
                        wished time is on the board. A visitor who asked for a call back instead
                        said so here. */}
                    <td className="bd-nowrap" data-wish-slot>
                      {q.slot ? stampShort(q.slot) : 'Rückruf erbeten'}
                    </td>
                    <td className="bd-wish" title={q.wish}>
                      {q.wish}
                    </td>
                    <td>
                      <div className="bd-cell-stack">
                        <span className="bd-tag" data-status={q.status}>
                          {q.status}
                        </span>
                        {next === null ? (
                          <span className="ap-xs">abgeschlossen</span>
                        ) : (
                          <button
                            type="button"
                            className="bd-btn is-sm"
                            onClick={() => advance(q.id, next)}
                          >
                            {ADVANCE_LABEL[next as Exclude<InquiryStatus, 'neu'>]}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </BoardColumn>
    </>
  );
}
