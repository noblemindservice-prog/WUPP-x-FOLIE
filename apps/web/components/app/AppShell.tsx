'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useDict } from '@/lib/i18n/context';
import { site } from '@/lib/content';

/** The board is light only in phase one; the prop is kept so the source's dark mode can return. */
type Theme = 'light' | 'dark';
import { Icon, type IconName } from './icons';
import { ToastProvider } from './Toast';

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  /** extra paths that mark this item active — exact matches (e.g. "/admin" for Heute) */
  match?: string[];
  /** extra path prefixes that mark this item active (e.g. "/admin/einstellungen" for Mehr) */
  prefix?: string[];
}

interface TopBarState {
  title?: string;
  action?: ReactNode;
  backHref?: string;
}

const ShellCtx = createContext<{
  set: (s: TopBarState) => void;
  clear: () => void;
} | null>(null);

/**
 * BRD-5 §1: one responsive shell for /admin and /app.
 * Phone: top bar (title + one action) and a bottom tab bar (≤ 5). Tablet: 72 px icon rail.
 * Desktop: 240 px sidebar. No marketing motion in here.
 */
export function AppShell({
  nav,
  brandSub,
  side,
  topRight,
  strip,
  wide = false,
  theme = 'light',
  children,
}: {
  nav: NavItem[];
  brandSub: string;
  /** rendered at the bottom of the side nav (user, language, logout) */
  side?: ReactNode;
  /** rendered at the right end of the top bar on phone/tablet (e.g. avatar menu) */
  topRight?: ReactNode;
  /** a compact row stuck under the top bar on every page (client status chips, BRD-5 §3) */
  strip?: ReactNode;
  wide?: boolean;
  /** BRD-6 §B: light by default; dark only when chosen or via "System" */
  theme?: Theme;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const backLabel = useDict().common.back;
  const [bar, setBar] = useState<TopBarState>({});
  const ctx = useMemo(() => ({ set: setBar, clear: () => setBar({}) }), []);

  const isActive = (item: NavItem) =>
    pathname === item.href ||
    pathname.startsWith(item.href + '/') ||
    (item.match ?? []).some((m) => pathname === m) ||
    (item.prefix ?? []).some((m) => pathname === m || pathname.startsWith(m + '/'));
  const activeItem = nav.find(isActive);
  const title = bar.title ?? activeItem?.label ?? '';

  return (
    <ShellCtx.Provider value={ctx}>
      <ToastProvider>
        <div className="ap" data-theme={theme}>
          <div className="ap-frame">
            <aside className="ap-side">
              <Link href={nav[0]?.href ?? '/'} className="ap-brand" aria-label={site.name}>
                <span className="ap-brand-mark" aria-hidden="true">
                  <Image src="/media/wupp-logo.png" alt="" width={22} height={22} />
                </span>
                <span className="ap-brand-text">
                  <span className="ap-brand-word">{site.wordmark}</span>
                  <span className="ap-brand-sub">{brandSub}</span>
                </span>
              </Link>
              <nav className="ap-side-nav" aria-label={brandSub}>
                {nav.map((item) => {
                  const I = Icon[item.icon];
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="ap-side-item"
                      data-nav-item
                      aria-current={isActive(item) ? 'page' : undefined}
                    >
                      <I />
                      <span>{item.label}</span>
                      <em className="ap-side-label" style={{ fontStyle: 'normal' }}>
                        {item.label}
                      </em>
                    </Link>
                  );
                })}
              </nav>
              {side ? <div className="ap-side-foot">{side}</div> : null}
            </aside>

            <main className="ap-main" id="main">
              <header className="ap-topbar">
                {bar.backHref ? (
                  <Link href={bar.backHref} className="ap-topbar-back" aria-label={backLabel}>
                    <Icon.Back />
                  </Link>
                ) : null}
                <h1 className="ap-topbar-title">{title}</h1>
                <div className="ap-topbar-slot">
                  {bar.action ? <div className="ap-topbar-action">{bar.action}</div> : null}
                  {topRight}
                </div>
              </header>
              {strip ? <div className="ap-headstrip">{strip}</div> : null}
              <div className={`ap-content ${wide ? 'is-wide' : ''}`}>{children}</div>
            </main>
          </div>

          <nav className="ap-tabbar" aria-label={brandSub}>
            {nav.map((item) => {
              const I = Icon[item.icon];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="ap-tab"
                  data-nav-item
                  aria-current={isActive(item) ? 'page' : undefined}
                >
                  <I />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </ToastProvider>
    </ShellCtx.Provider>
  );
}

/**
 * Sets the top-bar title / single action / back link for the current page.
 * Renders nothing; drop it anywhere inside the page.
 */
export function PageBar({
  title,
  action,
  backHref,
}: {
  title?: string;
  action?: ReactNode;
  backHref?: string;
}) {
  const ctx = useContext(ShellCtx);
  useEffect(() => {
    ctx?.set({ title, action, backHref });
    return () => ctx?.clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, backHref, ctx]);
  return null;
}
