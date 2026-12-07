import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './icons';

/** White card with hairline and 12 px radius. */
export function Card({
  title,
  note,
  children,
  flush = false,
  className = '',
  testId,
}: {
  title?: string;
  note?: ReactNode;
  children: ReactNode;
  flush?: boolean;
  className?: string;
  testId?: string;
}) {
  return (
    <section className={`ap-card ${flush ? 'is-flush' : ''} ${className}`} data-testid={testId}>
      {title ? (
        <div className="ap-card-h" style={flush ? { padding: '14px 16px 0' } : undefined}>
          <h2>{title}</h2>
          {note ? <span className="ap-xs">{note}</span> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

/**
 * One row in a list: optional icon, title + subtitle, right-hand value/children, chevron.
 * Renders a link, a button or a plain div depending on `href` / `onClick`.
 */
export function ListRow({
  icon,
  title,
  sub,
  value,
  href,
  onClick,
  chevron,
  children,
  testId,
  className = '',
}: {
  icon?: IconName;
  title: ReactNode;
  sub?: ReactNode;
  value?: ReactNode;
  href?: string;
  onClick?: () => void;
  chevron?: boolean;
  children?: ReactNode;
  testId?: string;
  className?: string;
}) {
  const I = icon ? Icon[icon] : null;
  const showChevron = chevron ?? Boolean(href || onClick);
  const inner = (
    <>
      {I ? (
        <span className="ap-row-icon">
          <I />
        </span>
      ) : null}
      <span className="ap-row-main">
        <span className="ap-row-title">{title}</span>
        {sub ? <span className="ap-row-sub">{sub}</span> : null}
      </span>
      <span className="ap-row-end">
        {value !== undefined ? <span className="ap-row-value">{value}</span> : null}
        {children}
        {showChevron ? <Icon.Chevron className="ap-chevron" /> : null}
      </span>
    </>
  );
  const cls = `ap-row ${href || onClick ? 'is-link' : ''} ${className}`;
  if (href)
    return (
      <Link href={href} className={cls} data-testid={testId}>
        {inner}
      </Link>
    );
  if (onClick)
    return (
      <button type="button" className={cls} onClick={onClick} data-testid={testId}>
        {inner}
      </button>
    );
  return (
    <div className={cls} data-testid={testId}>
      {inner}
    </div>
  );
}

export function StatTile({
  value,
  label,
  tone,
}: {
  value: ReactNode;
  label: string;
  tone?: 'ok' | 'warn' | 'danger';
}) {
  return (
    <div className="ap-tile" data-tone={tone}>
      <span className="ap-tile-value">{value}</span>
      <span className="ap-tile-label">{label}</span>
    </div>
  );
}

export function Chip({
  children,
  tone,
  dot,
  pressed,
  onClick,
  className = '',
  title,
  status,
}: {
  children: ReactNode;
  tone?: 'ok' | 'warn' | 'danger' | 'muted';
  dot?: 'ok' | 'amber' | 'red';
  pressed?: boolean;
  onClick?: () => void;
  className?: string;
  title?: string;
  /** appointment status → coloured dot + strikethrough for cancelled (BRD-6 §B) */
  status?: string;
}) {
  const cls = `ap-chip ${tone ? `is-${tone}` : ''} ${onClick ? 'is-button' : ''} ${className}`;
  const body = (
    <>
      {dot ? (
        <span
          className={`ap-dot ${dot === 'amber' ? 'is-amber' : dot === 'red' ? 'is-red' : ''}`}
        />
      ) : null}
      {children}
    </>
  );
  if (onClick)
    return (
      <button
        type="button"
        className={cls}
        aria-pressed={pressed}
        onClick={onClick}
        title={title}
        data-status={status}
      >
        {body}
      </button>
    );
  return (
    <span className={cls} title={title} data-status={status}>
      {body}
    </span>
  );
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="ap-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text?: string;
  action?: ReactNode;
}) {
  return (
    <div className="ap-empty">
      <strong>{title}</strong>
      {text ? <p className="ap-small">{text}</p> : null}
      {action}
    </div>
  );
}

export function Skeleton({ h = 16, w = '100%' }: { h?: number; w?: number | string }) {
  return <div className="ap-skeleton" style={{ height: h, width: w }} aria-hidden="true" />;
}
