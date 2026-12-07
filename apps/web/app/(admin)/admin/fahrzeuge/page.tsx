'use client';

import { PageBar } from '@/components/app';
import { BoardEmpty } from '@/components/admin/board';
import { useStore } from '@/lib/demo/store';

/** Placeholder — the list and the car's own page are built in the next task. */
export default function FahrzeugePage() {
  const [store] = useStore();
  return (
    <>
      <PageBar title="Fahrzeuge" />
      {store.vehicles.length === 0 ? (
        <BoardEmpty
          title="Noch keine Fahrzeuge."
          text="Jedes Fahrzeug aus einer beauftragten Anfrage wird hier geführt — mit Folie, Farbton und allem, was daran gemacht wurde."
        />
      ) : (
        <p className="bd-lede">
          {store.vehicles.length} Fahrzeuge. Diese Ansicht entsteht als Nächstes.
        </p>
      )}
    </>
  );
}
