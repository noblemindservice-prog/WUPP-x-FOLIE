import { Hero } from '@/components/site/Hero';
import { About } from '@/components/site/About';
import { Services } from '@/components/site/Services';
import { Process } from '@/components/site/Process';
import { Packages } from '@/components/site/Packages';
import { Gallery } from '@/components/site/Gallery';
import { FAQ } from '@/components/site/FAQ';
import { Highlights } from '@/components/site/Highlights';
import { getSettings } from '@/lib/settings';
import { reviewsFrom } from '@/lib/reviews';

export default async function HomePage() {
  // The star row renders only from figures the studio actually entered — never a placeholder.
  const { shop } = await getSettings();
  return (
    <>
      <Hero reviews={reviewsFrom(shop)} />
      <About />
      <Services />
      <Process />
      <Packages />
      <Gallery />
      <FAQ />
      <Highlights />
    </>
  );
}
