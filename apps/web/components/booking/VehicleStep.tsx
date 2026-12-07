'use client';

import { useId, useState } from 'react';
import { useContent } from '@/lib/i18n/context';

export interface VehicleFormValues {
  make: string;
  model: string;
  year: string;
  plate: string;
  colour: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
}

const EMPTY: VehicleFormValues = {
  make: '',
  model: '',
  year: '',
  plate: '',
  colour: '',
  notes: '',
  name: '',
  email: '',
  phone: '',
};

/** Make, model, name and a mail address. Everything else helps but nobody is kept out for it. */
const REQUIRED = ['make', 'model', 'name', 'email'] as const;

/**
 * Step 3: the car, not the wallet.
 *
 * The source build asked for a service, a slot and a card. A wrap cannot be priced before it has
 * been seen, so what this asks for instead is what makes the look at the car useful: which car,
 * which plate, which colour the owner has in mind.
 */
export function VehicleStep({ onSubmit }: { onSubmit: (values: VehicleFormValues) => void }) {
  const { booking } = useContent();
  const t = booking.vehicle;
  const baseId = useId();
  const [values, setValues] = useState<VehicleFormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof VehicleFormValues, string>>>({});

  const set =
    (key: keyof VehicleFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found: Partial<Record<keyof VehicleFormValues, string>> = {};
    for (const key of REQUIRED) if (!values[key].trim()) found[key] = t.required;
    if (!found.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      found.email = t.invalidEmail;
    }
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      ...values,
      make: values.make.trim(),
      model: values.model.trim(),
      name: values.name.trim(),
      email: values.email.trim(),
    });
  };

  const field = (
    key: keyof VehicleFormValues,
    label: string,
    opts: { type?: string; textarea?: boolean; hint?: string } = {},
  ) => {
    const id = `${baseId}-${key}`;
    const error = errors[key];
    const hintId = opts.hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
    return (
      <p className="book-field" data-field={key}>
        <label htmlFor={id} className="book-label">
          {label}
          {REQUIRED.includes(key as (typeof REQUIRED)[number]) ? (
            <span aria-hidden="true"> *</span>
          ) : null}
        </label>
        {opts.textarea ? (
          <textarea
            id={id}
            name={key}
            className="book-input"
            rows={3}
            value={values[key]}
            onChange={set(key)}
            aria-describedby={describedBy}
          />
        ) : (
          <input
            id={id}
            name={key}
            type={opts.type ?? 'text'}
            className="book-input"
            value={values[key]}
            onChange={set(key)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
          />
        )}
        {opts.hint ? (
          <span id={hintId} className="book-hint">
            {opts.hint}
          </span>
        ) : null}
        {error ? (
          <span id={errorId} className="book-error" role="alert">
            {error}
          </span>
        ) : null}
      </p>
    );
  };

  return (
    <form className="book-form" onSubmit={submit} noValidate>
      <h2 className="book-step-title display display-sm">{t.heading}</h2>
      <p className="book-step-hint body-2">{t.hint}</p>

      <div className="book-fields">
        {field('make', t.make)}
        {field('model', t.model)}
        {field('year', t.year)}
        {field('plate', t.plate)}
        {field('colour', t.colour)}
      </div>

      <div className="book-fields book-fields-wide">
        {field('notes', t.notes, { textarea: true, hint: t.notesHint })}
      </div>

      <h3 className="book-sub-title">{t.contact}</h3>
      <div className="book-fields">
        {field('name', t.name)}
        {field('email', t.email, { type: 'email' })}
        {field('phone', t.phone, { type: 'tel', hint: t.phoneHint })}
      </div>

      <button type="submit" className="btn btn-pill book-submit">
        <span className="btn-label">
          <span>{t.submit}</span>
          <span aria-hidden="true">{t.submit}</span>
        </span>
      </button>
    </form>
  );
}
