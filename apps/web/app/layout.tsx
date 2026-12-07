import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'WUPP × FOLIE', template: '%s · WUPP × FOLIE' },
  description: 'Folierung, Farbwechsel, Lackschutz und Scheibentönung in Wuppertal.',
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
