import Link from 'next/link';
import { site } from '@/lib/content';
import { getDict } from '@/lib/i18n/server';

export default async function NotFound() {
  const d = await getDict();
  const t = d.pages.notFound;
  return (
    <main className="surface-ink notfound container-grid">
      <p className="label body-2">404</p>
      <h1 className="display display-xl">{t.title}</h1>
      <p className="body-2">{t.body}</p>
      <Link href="/" className="btn btn-pill">
        <span className="btn-label">
          <span>{t.cta}</span>
          <span aria-hidden="true">{t.cta}</span>
        </span>
        <span className="btn-icon" aria-hidden="true">
          →
        </span>
      </Link>
      <p className="font-script text-lime notfound-script" aria-hidden="true">
        {site.tagline}
      </p>
    </main>
  );
}
