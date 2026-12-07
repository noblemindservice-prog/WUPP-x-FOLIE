'use client';

import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import { spanDays, todayYmd } from '@/lib/demo/board';
import { BoardEmpty } from './board';

/**
 * What the bench did, in three figures.
 *
 * There are no sums here, and no payment provider behind them: a wrap is quoted after the car has
 * been seen, so the store holds no prices to add up. What a studio can read off its own calendar
 * is how much work went through it — and that is what these three count.
 */
export function UmsatzScreen() {
  const [store] = useStore();
  const today = todayYmd();

  if (store.jobs.length === 0) {
    return (
      <>
        <PageBar title="Umsatz" />
        <BoardEmpty
          title="Noch nichts zu zählen."
          text="Sobald Aufträge im Kalender stehen, steht hier, wie viel Arbeit durch die Werkstatt gegangen ist."
        />
      </>
    );
  }

  const month = today.slice(0, 7);
  const doneThisMonth = store.jobs.filter(
    (j) => j.status === 'fertig' && j.to.startsWith(month),
  ).length;
  const inShop = store.jobs.filter((j) => j.from <= today && today <= j.to).length;
  const average =
    store.jobs.reduce((sum, j) => sum + spanDays(j.from, j.to), 0) / store.jobs.length;

  const tiles: [string, string, string][] = [
    [
      String(doneThisMonth),
      'Fertig in diesem Monat',
      'Aufträge, deren letzter Werkstatttag in diesen Monat fällt.',
    ],
    [String(inShop), 'Heute in der Werkstatt', 'Fahrzeuge, die heute bei Ihnen stehen.'],
    [
      average.toFixed(1).replace('.', ','),
      'Tage je Auftrag',
      'Im Schnitt über alle erfassten Aufträge.',
    ],
  ];

  return (
    <>
      <PageBar title="Umsatz" />
      <p className="bd-lede">
        Zahlen aus dem Kalender. Beträge stehen hier erst, wenn die Preise im System sind — eine
        Folierung wird nach der Besichtigung angeboten, nicht vorher.
      </p>
      <div className="bd-kpis">
        {tiles.map(([value, label, note]) => (
          <div className="bd-kpi" data-kpi={label} key={label}>
            <span className="bd-kpi-value">{value}</span>
            <span className="bd-kpi-label">{label}</span>
            <span className="ap-xs">{note}</span>
          </div>
        ))}
      </div>
    </>
  );
}
