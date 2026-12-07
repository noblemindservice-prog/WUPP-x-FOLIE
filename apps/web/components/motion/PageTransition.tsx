'use client';

import { usePathname, useRouter } from 'next/navigation';
import Link, { type LinkProps } from 'next/link';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { gsap, EASE, ScrollTrigger } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { site } from '@/lib/content';

const COVER = 'inset(0 0 0 0)';
const HIDDEN_BOTTOM = 'inset(100% 0 0 0)';
const HIDDEN_TOP = 'inset(0 0 100% 0)';

type Navigate = (href: string) => void;
const TransitionContext = createContext<Navigate | null>(null);

/**
 * Route change wipe (MOTION-SPEC §8): a black panel wipes up over the page (0.5 s),
 * the new route renders underneath, then the panel wipes up and away (0.5 s).
 * Small wordmark centered while covered.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const covering = useRef(false);
  const pendingHref = useRef<string | null>(null);

  const navigate = useCallback<Navigate>(
    (href) => {
      if (href === pathname || covering.current) {
        if (href === pathname) window.__lenis?.scrollTo(0, { duration: 1.2 });
        return;
      }
      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }
      covering.current = true;
      pendingHref.current = href;
      const el = panel.current!;
      document.documentElement.classList.add('is-transitioning');
      gsap
        .timeline()
        .set(el, { clipPath: HIDDEN_BOTTOM, visibility: 'visible' })
        .to(el, { clipPath: COVER, duration: 0.5, ease: EASE.inOutQuart })
        .fromTo('.pt-mark', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }, 0.2)
        .add(() => router.push(href));
    },
    [pathname, router],
  );

  // New route rendered → reveal.
  useEffect(() => {
    if (!covering.current) return;
    if (
      pendingHref.current &&
      !pathname.startsWith(pendingHref.current.split('#')[0].split('?')[0])
    )
      return;
    const el = panel.current!;
    covering.current = false;
    pendingHref.current = null;

    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();

    gsap
      .timeline({
        delay: 0.1,
        onComplete: () => {
          gsap.set(el, { clipPath: HIDDEN_BOTTOM, visibility: 'hidden' });
          document.documentElement.classList.remove('is-transitioning');
        },
      })
      .to('.pt-mark', { opacity: 0, duration: 0.2 }, 0)
      .to(el, { clipPath: HIDDEN_TOP, duration: 0.5, ease: EASE.inOutQuart }, 0);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div
        ref={panel}
        className="page-transition"
        style={{ clipPath: HIDDEN_BOTTOM, visibility: 'hidden' }}
        aria-hidden="true"
      >
        <span className="pt-mark">
          <span className="pt-mark-name">{site.wordmark}</span>
          <span className="pt-mark-sub label">{site.wordmarkSub}</span>
        </span>
      </div>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & { children: ReactNode };

/** `next/link` that plays the wipe before navigating. Falls back to a plain link outside the provider. */
export function TransitionLink({ href, onClick, children, ...rest }: TransitionLinkProps) {
  const navigate = useContext(TransitionContext);
  const target = typeof href === 'string' ? href : (href.pathname ?? '/');

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !navigate) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (rest.target === '_blank' || /^(https?:|mailto:|tel:)/.test(target)) return;
    e.preventDefault();
    navigate(target);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
