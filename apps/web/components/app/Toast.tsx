'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface ToastItem {
  id: number;
  text: string;
  tone: 'ok' | 'error';
}

const ToastCtx = createContext<{ toast: (text: string, tone?: 'ok' | 'error') => void } | null>(
  null,
);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);
  const toast = useCallback((text: string, tone: 'ok' | 'error' = 'ok') => {
    const id = ++seq.current;
    setItems((l) => [...l, { id, text, tone }]);
    setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), tone === 'error' ? 5000 : 2800);
  }, []);
  const value = useMemo(() => ({ toast }), [toast]);
  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="ap-toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`ap-toast ${t.tone === 'error' ? 'is-error' : ''}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/** `toast('Gespeichert.')` / `toast(msg, 'error')` — available anywhere inside AppShell. */
export function useToast() {
  const ctx = useContext(ToastCtx);
  return ctx?.toast ?? (() => undefined);
}
