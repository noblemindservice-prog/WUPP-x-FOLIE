'use client';

import type { ReactNode } from 'react';
import { AppShell, type NavItem } from '@/components/app';

/**
 * The board's six screens, in the order the studio works through them: the day in front of you,
 * the weeks around it, what came in, whose car it is, what it earned, and the facts about the
 * shop itself.
 */
export const ADMIN_NAV: NavItem[] = [
  { href: '/admin', label: 'Heute', icon: 'Today', match: ['/admin'] },
  { href: '/admin/kalender', label: 'Kalender', icon: 'Calendar' },
  { href: '/admin/anfragen', label: 'Anfragen', icon: 'Mail' },
  { href: '/admin/fahrzeuge', label: 'Fahrzeuge', icon: 'Car' },
  { href: '/admin/umsatz', label: 'Umsatz', icon: 'Chart' },
  { href: '/admin/einstellungen', label: 'Einstellungen', icon: 'Settings' },
];

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AppShell nav={ADMIN_NAV} brandSub="Studio">
      {children}
    </AppShell>
  );
}
