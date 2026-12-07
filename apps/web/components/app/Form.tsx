'use client';

import {
  useEffect,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';

interface FieldProps {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string) => ReactNode;
  className?: string;
}

/** Label above, control, helper text below, inline error (BRD-5 §2.5). */
export function Field({ label, hint, error, children, className = '' }: FieldProps) {
  const id = useId();
  return (
    <div className={`ap-field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={id} className="ap-field-label">
        {label}
      </label>
      {children(id)}
      {error ? (
        <p className="ap-field-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="ap-field-hint">{hint}</p>
      ) : null}
    </div>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
  label: string;
  hint?: string;
  error?: string;
};

export function Input({ label, hint, error, ...rest }: InputProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => <input id={id} className="ap-input" {...rest} />}
    </Field>
  );
}

export function Textarea({
  label,
  hint,
  error,
  ...rest
}: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> & {
  label: string;
  hint?: string;
  error?: string;
}) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => <textarea id={id} className="ap-textarea" {...rest} />}
    </Field>
  );
}

export function Select({
  label,
  hint,
  error,
  children,
  ...rest
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> & {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <select id={id} className="ap-select" {...rest}>
          {children}
        </select>
      )}
    </Field>
  );
}

/** `type="time"` with a 5-minute step and the 48 px control height. */
export function TimePicker({ label, hint, error, step = 300, ...rest }: InputProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => <input id={id} type="time" step={step} className="ap-input" {...rest} />}
    </Field>
  );
}

/**
 * Money input in euros with a comma decimal separator; the value in/out is cents.
 * Typing "35" or "35,50" both work; the field shows "35,50" on blur.
 */
export function MoneyInput({
  label,
  hint,
  error,
  cents,
  onCents,
  disabled,
}: {
  label: string;
  hint?: string;
  error?: string;
  cents: number;
  onCents: (cents: number) => void;
  disabled?: boolean;
}) {
  const fmt = (c: number) => (c / 100).toFixed(2).replace('.', ',');
  return (
    <Field label={label} hint={hint} error={error}>
      {(id) => (
        <div className="ap-money">
          <input
            id={id}
            className="ap-input"
            inputMode="decimal"
            disabled={disabled}
            defaultValue={fmt(cents)}
            key={cents}
            onBlur={(e) => {
              const n = Number(e.target.value.replace(/[^\d,.-]/g, '').replace(',', '.'));
              const next = Number.isFinite(n) ? Math.max(0, Math.round(n * 100)) : cents;
              onCents(next);
              e.target.value = fmt(next);
            }}
          />
          <span className="ap-money-unit">€</span>
        </div>
      )}
    </Field>
  );
}

export function Toggle({
  label,
  hint,
  checked,
  onChange,
  disabled,
  name,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  name?: string;
}) {
  return (
    <label className="ap-toggle">
      <span className="ap-toggle-text">
        <span className="ap-field-label">{label}</span>
        {hint ? <span className="ap-field-hint">{hint}</span> : null}
      </span>
      <input
        type="checkbox"
        role="switch"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        aria-checked={checked}
      />
    </label>
  );
}

/** Warns before leaving the page while a form has unsaved edits. */
export function useUnsavedGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);
}

/** Sticky save bar for long single-column forms. */
export function SaveBar({
  dirty,
  pending,
  onSave,
  onReset,
  saveLabel,
  resetLabel,
  dirtyLabel,
}: {
  dirty: boolean;
  pending: boolean;
  onSave: () => void;
  onReset?: () => void;
  saveLabel: string;
  resetLabel?: string;
  dirtyLabel?: string;
}) {
  return (
    <div className="ap-savebar" data-testid="savebar">
      <span className="ap-dirty">{dirty ? dirtyLabel : ''}</span>
      {onReset && resetLabel ? (
        <button
          type="button"
          className="ap-btn is-secondary"
          onClick={onReset}
          disabled={!dirty || pending}
        >
          {resetLabel}
        </button>
      ) : null}
      <button
        type="button"
        className="ap-btn"
        onClick={onSave}
        disabled={!dirty || pending}
        aria-busy={pending}
      >
        {saveLabel}
      </button>
    </div>
  );
}
