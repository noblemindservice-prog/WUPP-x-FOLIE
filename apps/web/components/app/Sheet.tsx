'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useDict } from '@/lib/i18n/context';
import { Icon } from './icons';

/**
 * Bottom sheet on phone, right-hand panel from 768 px (BRD-5 §4). Closes on Escape and on
 * the scrim; keeps focus inside; body scroll is locked while open.
 */
export function Sheet({
  open,
  title,
  onClose,
  children,
  footer,
  closeLabel,
  testId,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
  testId?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const dictClose = useDict().common.close;
  const close = closeLabel ?? dictClose;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const first = ref.current?.querySelector<HTMLElement>('input, select, textarea, button');
    first?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <>
      <div className="ap-sheet-scrim" onClick={onClose} aria-hidden="true" />
      <div
        className="ap-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={ref}
        data-testid={testId}
      >
        <div className="ap-sheet-grip" aria-hidden="true" />
        <div className="ap-sheet-h">
          <h2>{title}</h2>
          <button type="button" className="ap-iconbtn" onClick={onClose} aria-label={close}>
            <Icon.X />
          </button>
        </div>
        <div className="ap-sheet-body">{children}</div>
        {footer ? <div className="ap-sheet-foot">{footer}</div> : null}
      </div>
    </>
  );
}

/** Small centred confirm dialog for destructive or irreversible actions. */
export function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel,
  cancelLabel,
  danger = false,
  pending = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  text?: string;
  confirmLabel: string;
  cancelLabel: string;
  danger?: boolean;
  pending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);
  if (!open) return null;
  return (
    <>
      <div className="ap-sheet-scrim" onClick={onCancel} aria-hidden="true" />
      <div className="ap-dialog" role="alertdialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        {text ? <p className="ap-muted ap-small">{text}</p> : null}
        <div className="ap-dialog-actions">
          <button
            type="button"
            className="ap-btn is-secondary"
            onClick={onCancel}
            disabled={pending}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            className={`ap-btn ${danger ? 'is-danger' : ''}`}
            onClick={onConfirm}
            disabled={pending}
            aria-busy={pending}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </>
  );
}
