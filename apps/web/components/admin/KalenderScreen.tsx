'use client';

import type { CSSProperties } from 'react';
import { PageBar } from '@/components/app';
import { useStore } from '@/lib/demo/store';
import { overlaps, spanDays, todayYmd, windowDays } from '@/lib/demo/board';
import { BoardEmpty, JOB_WORD, dayShort, daySpan, serviceName, weekdayShort } from './board';

/** Two weeks from today — far enough to see the next free gap, short enough to read at a glance. */
const DAYS = 14;

/**
 * The calendar the studio plans by: a fortnight of columns, and one bar per job running across
 * the days that job occupies.
 *
 * A wrapping job is not an appointment. It starts on a Tuesday and ends on the Friday after, and
 * what the owner needs to see is the block of days the bench is taken — which is why nothing here
 * is ported from the source's week grid or day view: both of those draw minutes inside a single
 * day, and neither can draw a bar that crosses midnight.
 *
 * `data-days` carries the job's whole length even when the window clips it, so the bar tells the
 * truth about the job while showing only the part that falls inside the fortnight.
 */
export function KalenderScreen() {
  const [store] = useStore();
  const today = todayYmd();
  const days = windowDays(today, DAYS);
  const last = days[DAYS - 1] ?? today;

  const bars = [...store.jobs]
    .filter((j) => overlaps(j.from, j.to, today, last))
    .sort((a, b) => a.from.localeCompare(b.from) || a.id.localeCompare(b.id))
    .map((job) => {
      const start = job.from < today ? today : job.from;
      const end = job.to > last ? last : job.to;
      const column = days.indexOf(start) + 1;
      return {
        job,
        column,
        span: spanDays(start, end),
        /** the job's own length, not the part on screen */
        days: spanDays(job.from, job.to),
        clippedStart: job.from < today,
        clippedEnd: job.to > last,
      };
    });

  if (bars.length === 0) {
    return (
      <>
        <PageBar title="Kalender" />
        <BoardEmpty
          title="In den nächsten zwei Wochen ist die Werkstatt frei."
          text="Beauftragte Anfragen erscheinen hier als Balken über die Tage, die das Fahrzeug bei Ihnen steht."
        />
      </>
    );
  }

  return (
    <>
      <PageBar title="Kalender" />
      <p className="bd-lede">
        {dayShort(today)} bis {dayShort(last)} · {bars.length}{' '}
        {bars.length === 1 ? 'Auftrag' : 'Aufträge'}
      </p>
      <div className="bd-cal" style={{ '--bd-days': DAYS } as CSSProperties}>
        <div className="bd-cal-head">
          {days.map((d) => (
            <span className="bd-cal-day" key={d} data-today={d === today ? '' : undefined}>
              <em>{weekdayShort(d)}</em>
              {dayShort(d)}
            </span>
          ))}
        </div>
        <div className="bd-cal-body" style={{ '--bd-rows': bars.length } as CSSProperties}>
          {bars.map((bar, i) => {
            const vehicle = store.vehicles.find((v) => v.id === bar.job.vehicleId);
            return (
              <div
                className="bd-bar"
                data-job-bar
                data-days={bar.days}
                data-status={bar.job.status}
                data-clipped-start={bar.clippedStart ? '' : undefined}
                data-clipped-end={bar.clippedEnd ? '' : undefined}
                key={bar.job.id}
                style={{ gridColumn: `${bar.column} / span ${bar.span}`, gridRow: i + 1 }}
                title={`${vehicle?.plate ?? ''} · ${serviceName(bar.job.kind)} · ${daySpan(
                  bar.job.from,
                  bar.job.to,
                )}`}
              >
                <strong>{vehicle?.plate ?? '—'}</strong>
                <span>{serviceName(bar.job.kind)}</span>
                <em>
                  {bar.days} {bar.days === 1 ? 'Tag' : 'Tage'} · {JOB_WORD[bar.job.status]}
                </em>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
