import Image from 'next/image';
import type { Art } from '@/lib/content';
import {
  ChromePanel,
  FilmPanel,
  SqueegeePanel,
  TintPanel,
  WeavePanel,
} from '@/components/site/panels';

const panels = {
  film: FilmPanel,
  squeegee: SqueegeePanel,
  weave: WeavePanel,
  tint: TintPanel,
  chrome: ChromePanel,
} as const;

/**
 * Fills its container with a section's artwork: one of the studio's own photos, or — where no
 * photo was delivered — the drawn panel the copy deck named. Both fill the same box, so a
 * panel can be swapped for a photo in lib/content.ts alone.
 */
export function ArtFill({
  art,
  sizes,
  quality = 80,
  priority = false,
}: {
  art: Art;
  sizes: string;
  quality?: number;
  priority?: boolean;
}) {
  if (art.kind === 'panel') {
    const Panel = panels[art.name];
    return <Panel />;
  }
  return (
    <Image src={art.src} alt={art.alt} fill sizes={sizes} quality={quality} priority={priority} />
  );
}
