import Image from 'next/image';
import { site, type Content } from '@/lib/content';
import { formatHours, hasPublishedHours, type Settings } from '@/lib/settings';
import { TransitionLink } from '@/components/motion/PageTransition';
import { GridLines } from '@/components/ui/GridLines';

/**
 * S7 — Footer: four columns on the grid, then the giant faded wordmark bleeding off the bottom.
 *
 * Every contact row is conditional. The studio's phone, e-mail and opening hours are not known
 * to this build, and an invented one would be worse than a gap: a visitor would ring a stranger.
 * Fill them in lib/demo/shop.ts and the rows appear.
 */
export function Footer({ settings, content }: { settings: Settings; content: Content }) {
  const { shop } = settings;
  const { footer } = content;
  // An empty week is not a closed week: say the hours are not published rather than claim
  // the studio is shut seven days a week.
  const published = hasPublishedHours(settings.hours);
  const hours = formatHours(settings.hours, footer.closed);
  const address = [shop.street, [shop.zip, shop.city].filter(Boolean).join(' ')].filter(Boolean);

  return (
    <footer className="site-footer surface-ink container-grid" aria-labelledby="footer-heading">
      <GridLines />
      <h2 id="footer-heading" className="sr-only">
        {site.name}
      </h2>
      <div className="site-footer-grid grid-12">
        <div className="footer-col">
          <h3 className="label">{footer.headings.nav}</h3>
          <ul>
            {footer.navigation.map((l) => (
              <li key={l.href}>
                <TransitionLink href={l.href}>{l.label}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h3 className="label">{footer.headings.contact}</h3>
          <ul>
            {address.map((line) => (
              <li key={line} className="body-2">
                {line}
              </li>
            ))}
            {shop.phone ? (
              <li>
                <a href={`tel:${shop.phone.replace(/\s/g, '')}`}>{shop.phone}</a>
              </li>
            ) : null}
            {shop.whatsapp ? (
              <li>
                <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </li>
            ) : null}
            {shop.email ? (
              <li>
                <a href={`mailto:${shop.email}`}>E-Mail</a>
              </li>
            ) : null}
            {shop.mapsUrl ? (
              <li>
                <a href={shop.mapsUrl} target="_blank" rel="noreferrer">
                  Google Maps
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="footer-col">
          <h3 className="label">{footer.headings.hours}</h3>
          <ul>
            {published ? (
              hours.map(([day, time]) => (
                <li key={day} className={time === footer.closed ? 'body-2' : undefined}>
                  {day} {time}
                </li>
              ))
            ) : (
              <li className="body-2">{footer.hoursUnknown}</li>
            )}
          </ul>
        </div>
        <div className="footer-col">
          <h3 className="label">{footer.headings.social}</h3>
          <ul>
            {shop.instagram ? (
              <li>
                <a
                  href={`https://instagram.com/${shop.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram @{shop.instagram}
                </a>
              </li>
            ) : null}
            {shop.tiktok ? (
              <li>
                <a href={`https://www.tiktok.com/@${shop.tiktok}`} target="_blank" rel="noreferrer">
                  TikTok
                </a>
              </li>
            ) : null}
          </ul>
          {/* The raster logo only ever sits on ink: it was keyed out of a black plate. */}
          <Image
            className="footer-logo"
            src="/media/wupp-logo.png"
            alt=""
            width={160}
            height={158}
            sizes="160px"
          />
        </div>
      </div>

      <div className="site-footer-bottom hairline-t">
        <p className="label footer-legal">{footer.copyright}</p>
        <p className="font-script text-lime footer-script" aria-hidden="true">
          {site.tagline}
        </p>
      </div>

      <div className="site-footer-wordmark" aria-hidden="true">
        {site.wordmark}
      </div>
    </footer>
  );
}
