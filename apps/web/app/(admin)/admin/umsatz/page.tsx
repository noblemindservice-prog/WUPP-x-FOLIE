'use client';

import { PageBar } from '@/components/app';
import { BoardEmpty } from '@/components/admin/board';
import { useStore } from '@/lib/demo/store';

/** Placeholder — the three figures are built in the next task. */
export default function UmsatzPage() {
  const [store] = useStore();
  return (
    <>
      <PageBar title="Umsatz" />
      {store.jobs.length === 0 ? (
        <BoardEmpty
          title="Noch nichts abgerechnet."
          text="Sobald Aufträge abgeschlossen sind, stehen hier die Zahlen dazu."
        />
      ) : (
        <p className="bd-lede">
          {store.jobs.length} Aufträge erfasst. Diese Ansicht entsteht als Nächstes.
        </p>
      )}
    </>
  );
}
