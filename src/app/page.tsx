import { Navigation, Hero, ImageGrid, About, Footer } from '@/components';
import JsonLd from '@/components/JsonLd';
import HomePrints from '@/components/HomePrints';
import { getCollectionPageJsonLd } from '@/lib/jsonld';

// Refresh the seasonal gift message while keeping the homepage cacheable.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <JsonLd data={getCollectionPageJsonLd()} />
      <Navigation />
      <main>
        <Hero />
        <HomePrints />
        <ImageGrid />
        <About />
      </main>
      <Footer />
    </>
  );
}
