import type { InputHTMLAttributes, ReactNode } from 'react';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  hint?: string;
  error?: string;
}

/** Labelled text input in the app's calm paper style. */
export function Field({ label, name, hint, error, id, className = '', ...rest }: FieldProps) {
  const inputId = id ?? `f-${name}`;
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={inputId} className="field-label label">
        {label}
        {rest.required ? null : <span className="field-opt"> · optional</span>}
      </label>
      <input id={inputId} name={name} className="field-input" {...rest} />
      {error ? (
        <p className="field-msg field-msg-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="field-msg">{hint}</p>
      ) : null}
    </div>
  );
}

export function Checkbox({
  name,
  label,
  required,
  defaultChecked,
}: {
  name: string;
  label: ReactNode;
  required?: boolean;
  defaultChecked?: boolean;
}) {
  return (
    <label className="check">
      <input type="checkbox" name={name} required={required} defaultChecked={defaultChecked} />
      <span className="check-box" aria-hidden="true" />
      <span className="check-label">{label}</span>
    </label>
  );
}

/** Solid ink submit button with a pending state (use with useFormStatus in a client wrapper). */
export function SubmitButton({
  children,
  pending,
  className = '',
}: {
  children: ReactNode;
  pending?: boolean;
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={`btn btn-paper submit ${className}`}
      disabled={pending}
      aria-busy={pending}
    >
      <span className="btn-label">
        <span>{pending ? 'Einen Moment …' : children}</span>
        <span aria-hidden="true">{pending ? 'Einen Moment …' : children}</span>
      </span>
      <span className="btn-icon" aria-hidden="true">
        →
      </span>
    </button>
  );
}
