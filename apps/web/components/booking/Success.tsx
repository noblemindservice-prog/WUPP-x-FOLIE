'use client';

import { useContent } from '@/lib/i18n/context';
import { TransitionLink } from '@/components/motion/PageTransition';

export interface SuccessProps {
  reference: string;
  /** a ready-made mail draft, or null while the studio has published no mail address */
  mailHref: string | null;
  /** a prefilled WhatsApp message, or null while the studio has published no number */
  whatsappHref: string | null;
  /** the studio's Instagram inbox, or null while no handle is published */
  instagramHref: string | null;
}

/**
 * What a visitor sees after sending. The reference is theirs to quote on the phone.
 *
 * Phase one posts nothing to a server: the enquiry is written into the browser's own store and
 * reaches the studio only through one of these buttons. So each channel the studio has published
 * is offered here and marked `data-channel`, and a screen that can offer none says that plainly
 * instead of promising a reply. No button appears unless lib/demo/shop.ts actually carries the
 * address, the number or the handle: a dead contact button is worse than none.
 */
export function Success({ reference, mailHref, whatsappHref, instagramHref }: SuccessProps) {
  const { booking } = useContent();
  const t = booking.success;

  return (
    <div className="book-done" data-booking-done role="status">
      <h2 className="book-done-title display display-md">{t.heading}</h2>
      <p className="book-done-body body-2">{t.body}</p>
      <p className="book-ref">
        <span className="book-ref-label">{t.reference}</span>
        <span className="book-ref-code" data-reference>
          {reference}
        </span>
      </p>
      <div className="book-done-actions">
        {mailHref ? (
          <a className="btn btn-pill" data-channel="mail" href={mailHref}>
            <span className="btn-label">
              <span>{t.mail}</span>
              <span aria-hidden="true">{t.mail}</span>
            </span>
          </a>
        ) : null}
        {whatsappHref ? (
          <a
            className="btn btn-pill"
            data-channel="whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <span className="btn-label">
              <span>{t.whatsapp}</span>
              <span aria-hidden="true">{t.whatsapp}</span>
            </span>
          </a>
        ) : null}
        {instagramHref ? (
          <a
            className="btn btn-pill"
            data-channel="instagram"
            href={instagramHref}
            target="_blank"
            rel="noreferrer"
          >
            <span className="btn-label">
              <span>{t.instagram}</span>
              <span aria-hidden="true">{t.instagram}</span>
            </span>
          </a>
        ) : null}
        <TransitionLink href="/" className="book-done-home">
          {t.home}
        </TransitionLink>
      </div>
      {mailHref || whatsappHref || instagramHref ? null : (
        <p className="book-done-note body-2" data-no-channel>
          {t.noChannel}
        </p>
      )}
    </div>
  );
}
