import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { maps } from '@/data/maps';
import { isPrintEnabled, PRINT_SIZE_TIERS } from '@/lib/shopify-products';
import PrintsGallery from '@/components/PrintsGallery';

export const metadata: Metadata = {
  title: 'Archival Prints',
  description:
    'Museum-quality framed prints of historic Sanborn Fire Insurance Maps. Custom framed with archival materials by SimplyFramed.',
};

export default function PrintsPage() {
  const seen = new Set<string>();
  const printableMaps = maps
    .filter((m) => {
      if (!isPrintEnabled(m.id)) return false;
      if (seen.has(m.id)) return false;
      seen.add(m.id);
      return true;
    })
    .sort((a, b) => a.state.localeCompare(b.state) || a.city.localeCompare(b.city) || a.year - b.year);

  const startingPrice = PRINT_SIZE_TIERS[0].price;

  return (
    <>
      <Navigation />
      <main className="prints-page">
        <div className="prints-header">
          <p className="prints-label">The Sanborn Fire Maps Archive</p>
          <h1 className="prints-title">A framed print of their hometown</h1>
          <p className="prints-description">
            The place they grew up, met, or still call home. Historic Sanborn artwork,
            printed on cotton paper and framed in natural hardwood. From ${startingPrice}.
          </p>
        </div>

        <PrintsGallery maps={printableMaps} startingPrice={startingPrice} />
      </main>
      <Footer />
    </>
  );
}
