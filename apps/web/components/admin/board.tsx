import type { ReactNode } from 'react';
import { servicesFor } from '@/lib/demo/services';
import type { InquiryStatus, JobStatus } from '@/lib/demo/types';

/**
 * The small shared vocabulary of the board: its empty state, its status words, and the handful of
 * formatters that turn `YYYY-MM-DD` into something a person reads.
 *
 * The status words are deliberately lowercase, one word each, and they are the row's own text —
 * not a button label. A screen reader, and a test, reads the state of a job or an enquiry off the
 * row itself; the buttons beside them are named for what they do next.
 */

/** The empty state every board screen shows when its collection holds nothing. */
export function BoardEmpty({ title, text }: { title: string; text: string }) {
  return (
    <div className="ap-empty" data-empty>
      <strong>{title}</strong>
      <p className="ap-small">{text}</p>
    </div>
  );
}

export const JOB_WORD: Record<JobStatus, string> = {
  geplant: 'geplant',
  in_arbeit: 'in Arbeit',
  fertig: 'fertig',
};

/** The enquiry pipeline, in the one direction it runs. */
export const INQUIRY_FLOW: InquiryStatus[] = ['neu', 'besichtigt', 'angebot', 'beauftragt'];

/** What the board does next with an enquiry in this state, or null when it is through. */
export function nextStatus(status: InquiryStatus): InquiryStatus | null {
  return INQUIRY_FLOW[INQUIRY_FLOW.indexOf(status) + 1] ?? null;
}

/** The button that moves an enquiry on — named for the act, not for the state it lands in. */
export const ADVANCE_LABEL: Record<Exclude<InquiryStatus, 'neu'>, string> = {
  besichtigt: 'Als besichtigt markieren',
  angebot: 'Angebot senden',
  beauftragt: 'Auftrag bestätigen',
};

const SERVICES = servicesFor('de');

/** The German name of a service slug, or the slug itself if the list ever loses it. */
export function serviceName(kind: string): string {
  return SERVICES.find((s) => s.id === kind)?.name ?? kind;
}

const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

function parts(ymd: string): { y: number; m: number; d: number } {
  const [y, m, d] = ymd.split('-').map(Number);
  return { y: y ?? 1970, m: m ?? 1, d: d ?? 1 };
}

/** "Mo" — the weekday of a `YYYY-MM-DD` day, in German, two letters. */
export function weekdayShort(ymd: string): string {
  const { y, m, d } = parts(ymd);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? '';
}

/** "07.12." — a day, short. */
export function dayShort(ymd: string): string {
  const { m, d } = parts(ymd);
  return `${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')}.`;
}

/** "07.12.2026" — a day, in full. */
export function dayLong(ymd: string): string {
  const { y } = parts(ymd);
  return `${dayShort(ymd)}${y}`;
}

/** "07.12. – 11.12." for a span of days, or the one day when it is only one. */
export function daySpan(from: string, to: string): string {
  return from === to ? dayShort(from) : `${dayShort(from)} – ${dayShort(to)}`;
}

/** The `HH:MM` out of a `YYYY-MM-DDTHH:MM`. */
export function timeOf(stamp: string): string {
  return stamp.slice(11, 16);
}

/** "07.12., 18:42" — when an enquiry arrived. */
export function stampShort(stamp: string): string {
  return `${dayShort(stamp.slice(0, 10))}, ${timeOf(stamp)}`;
}

/** A labelled block in a board column. */
export function BoardColumn({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="bd-col">
      <header className="bd-col-h">
        <h2>{title}</h2>
        {note ? <span className="ap-xs">{note}</span> : null}
      </header>
      {children}
    </section>
  );
}
