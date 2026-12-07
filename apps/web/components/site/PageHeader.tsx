import { GridLines } from '@/components/ui/GridLines';
import { Marker } from '@/components/ui/Marker';
import { WordMask } from '@/components/motion/WordMask';

interface PageHeaderProps {
  marker: string;
  label?: string;
  title: string;
  sub?: string;
  surface?: 'paper' | 'ink';
}

/**
 * Header block for secondary pages: marker + copy left, display title right.
 * Word-mask reveal + fades are CSS animations keyed to the intro (styles/reveal.css).
 */
export function PageHeader({ marker, label, title, sub, surface = 'paper' }: PageHeaderProps) {
  return (
    <header className={`page-head surface-${surface} container-grid`}>
      <GridLines />
      <div className="page-head-grid grid-12" data-intro-reveal>
        <div className="ph-left">
          <Marker text={marker} label={label} />
        </div>
        <div className="ph-right">
          <WordMask as="h1" text={title} className="ph-title display display-xl" indexVar />
          {sub ? <p className="ph-sub body-2">{sub}</p> : null}
        </div>
      </div>
    </header>
  );
}
