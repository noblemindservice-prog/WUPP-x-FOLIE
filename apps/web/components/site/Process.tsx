'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE } from '@/lib/motion/gsap';
import { prefersReducedMotion } from '@/lib/motion/useReducedMotion';
import { useContent } from '@/lib/i18n/context';
import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';

/**
 * S3c — Ablauf: three numbered cards, each with a drawn mark for its step.
 *
 * The landing page this repo started as carried a machine radar and a production chart from an
 * industrial template — diagrams of a factory that has nothing to do with laying film. These
 * three are drawn for the actual steps: the colour swatches, the prepared panel, the squeegee.
 */
const marks = [SwatchMark, PanelMark, SqueegeeMark];

export function Process() {
  const { process } = useContent();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        '.step',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.step-cards', start: 'top 82%' },
        },
      );
      gsap.fromTo(
        '.step-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          transformOrigin: 'left center',
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.step-cards', start: 'top 82%' },
        },
      );
      gsap.fromTo(
        '.process-head > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: EASE.outExpo,
          scrollTrigger: { trigger: '.process-head', start: 'top 85%' },
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="process surface-paper container-grid"
      id="ablauf"
      aria-labelledby="process-heading"
    >
      <GridLines />
      <div className="process-head grid-12">
        <Marker text={process.eyebrow} label="01—03" className="process-marker" />
        <h2 id="process-heading" className="display display-lg process-title">
          {process.headline}
        </h2>
      </div>

      <ol className="step-cards grid-12">
        {process.steps.map((step, i) => {
          const Mark = marks[i] ?? SwatchMark;
          return (
            <li key={step.n} className="step" data-step={step.n}>
              <span className="step-rule" aria-hidden="true" />
              <p className="step-n">{step.n}</p>
              <div className="step-mark" aria-hidden="true">
                <Mark />
              </div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-body body-2">{step.body}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const svg = {
  width: '100%',
  height: 'auto',
  display: 'block',
} as const;

/** 01 — the colour samples that get laid out on the bench. */
function SwatchMark() {
  return (
    <svg viewBox="0 0 120 72" style={svg} fill="none" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={4 + i * 28}
          y={10 + (i % 2) * 6}
          width="24"
          height="48"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
          fill={i === 1 ? 'var(--lime-ink)' : 'none'}
          opacity={i === 1 ? 1 : 0.5}
        />
      ))}
    </svg>
  );
}

/** 02 — a panel masked off and wiped down before anything is laid on it. */
function PanelMark() {
  return (
    <svg viewBox="0 0 120 72" style={svg} fill="none" aria-hidden="true">
      <path
        d="M6 54 C 26 20, 60 10, 114 16 L 114 54 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path d="M6 61h108" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${22 + i * 19} 50 l6 -22`}
          stroke="var(--lime-ink)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/** 03 — the squeegee pass that finishes the job. */
function SqueegeeMark() {
  return (
    <svg viewBox="0 0 120 72" style={svg} fill="none" aria-hidden="true">
      <path d="M4 58h112" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path
        d="M18 58 C 44 58, 56 34, 110 22"
        stroke="var(--lime-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect
        x="58"
        y="8"
        width="40"
        height="12"
        rx="2"
        transform="rotate(-14 58 8)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
