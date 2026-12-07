import type { Metadata } from 'next';
import { Gate } from '@/components/admin/Gate';
import { AdminShell } from '@/components/admin/AdminNav';
import '@/styles/app-shell.css';
import '@/styles/admin.css';
import '@/styles/board.css';

/**
 * The board. Not a page of the website: no marketing shell, no smooth scroll, no intro, and
 * `noindex` so it never turns up in a search for the studio.
 *
 * The nulls are deliberate. The root layout sets a keyword list, an Open Graph card and a
 * Twitter card that all name the studio's services; none of that belongs on a screen a stranger
 * must not read, and a test holds this page to carrying none of it.
 */
export const metadata: Metadata = {
  title: 'Studio',
  description: null,
  keywords: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false, nocache: true },
  alternates: {},
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Gate>
      <AdminShell>{children}</AdminShell>
    </Gate>
  );
}
