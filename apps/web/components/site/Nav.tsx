'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { site } from '@/lib/content';
import { useContent, useDict } from '@/lib/i18n/context';
import { LangSwitch } from '@/components/ui/LangSwitch';
import { TransitionLink } from '@/components/motion/PageTransition';

/**
 * Fixed header (tiny wordmark top-left, hamburger top-right, mix-blend difference so it
 * inverts over paper) + full-screen black menu with word-mask link reveal (MOTION-SPEC §9).
 */
export function Nav() {
  const { nav } = useContent();
  const d = useDict();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const pathname = usePathname();

  // Close on route change / escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useGSAP(
    () => {
      const el = menu.current!;
      const reduced = prefersReducedMotion();
      if (open) {
        window.__lenis?.stop();
        document.documentElement.classList.add('menu-open');
        gsap.set(el, { visibility: 'visible' });
        const tl = gsap.timeline();
        tl.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: reduced ? 0.01 : 0.6, ease: EASE.inOutQuart },
        );
        tl.fromTo(
          '.menu-gridlines span',
          { scaleY: 0 },
          { scaleY: 1, duration: 1, stagger: 0.05, ease: EASE.outExpo },
          0.2,
        );
        tl.fromTo(
          '.menu-link .mask-line > span',
          { yPercent: 110 },
          { yPercent: 0, duration: 0.8, stagger: 0.06, ease: EASE.outExpo },
          0.3,
        );
        tl.fromTo(
          '.menu-meta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          0.6,
        );
      } else {
        if (!mounted.current) {
          // first render: menu is already hidden — don't touch Lenis (the intro may have stopped it)
          mounted.current = true;
          return;
        }
        document.documentElement.classList.remove('menu-open');
        window.__lenis?.start();
        gsap.to(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: reduced ? 0.01 : 0.5,
          ease: EASE.inOutQuart,
          onComplete: () => gsap.set(el, { visibility: 'hidden' }),
        });
      }
    },
    { dependencies: [open], scope: menu },
  );

  return (
    <>
      <header className="site-header" data-open={open}>
        {/* The header inverts itself over paper with mix-blend-mode: difference, which mangles
            a keyed raster — so the mark stays typographic here and the ring appears on the
            always-dark surfaces: the intro overlay and the footer. */}
        <TransitionLink href="/" className="site-logo" aria-label={d.nav.home}>
          <span className="site-logo-name">{site.wordmark}</span>
          <span className="site-logo-sub">{site.wordmarkSub}</span>
        </TransitionLink>

        <LangSwitch />
        <button
          type="button"
          className="site-burger"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? d.nav.close : d.nav.open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        ref={menu}
        id="site-menu"
        className="site-menu surface-ink"
        style={{ visibility: 'hidden' }}
        aria-hidden={!open}
      >
        <div className="gridlines grid-12 menu-gridlines" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <nav className="site-menu-inner container-grid" aria-label={d.nav.menu}>
          <ul className="site-menu-list">
            {nav.map((item, i) => (
              <li key={item.href} className="menu-link">
                <TransitionLink
                  href={item.href}
                  className="menu-link-a display"
                  aria-current={pathname === item.href ? 'page' : undefined}
                >
                  <span className="mask-line">
                    <span>
                      <span className="menu-link-n label" aria-hidden="true">
                        0{i + 1}
                      </span>
                      {item.label}
                    </span>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
          <div className="site-menu-footer">
            <p className="menu-meta label">
              {site.city} · Instagram{' '}
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noreferrer">
                @{site.instagram}
              </a>
            </p>
            <p className="menu-meta font-script text-lime" style={{ fontSize: 28 }}>
              {site.tagline}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
