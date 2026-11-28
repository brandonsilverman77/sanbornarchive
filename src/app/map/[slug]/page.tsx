import HolidayOrderNote from '@/components/HolidayOrderNote';
import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { maps } from '@/data/maps';
import { SITE_URL } from '@/lib/constants';
import { getMapJsonLd, getProductJsonLd, getFaqJsonLd } from '@/lib/jsonld';
import { isPrintEnabled } from '@/lib/shopify-products';
import JsonLd from '@/components/JsonLd';
import MapDetailClient from '@/components/MapDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const map = maps.find((m) => m.id === slug);

  if (!map) {
    return { title: 'Map Not Found' };
  }

  const title = `${map.city}, ${map.state} (${map.year}) — Sanborn Fire Insurance Map`;
  const description = `View the ${map.year} Sanborn Fire Insurance Map title page for ${map.city}, ${map.state}. High-resolution scan from the Sanborn Map Company archives, free for personal use.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${SITE_URL}/map/${map.id}`,
      images: [
        {
          url: map.medium,
          width: 1200,
          height: Math.round(1200 / map.aspectRatio),
          alt: `${map.city}, ${map.state} - ${map.year} Sanborn Map`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [map.medium],
    },
    alternates: {
      canonical: `${SITE_URL}/map/${map.id}`,
    },
  };
}

// Try to find a map with the same city-state but different year
function findClosestMap(slug: string) {
  // Strip year from end: "reading-pennsylvania-1933" → "reading-pennsylvania"
  const parts = slug.match(/^(.+)-(\d{4})$/);
  if (!parts) return null;
  const cityStatePrefix = parts[1];
  return maps.find((m) => m.id.startsWith(cityStatePrefix + '-'));
}

export default async function MapPage({ params }: PageProps) {
  const { slug } = await params;
  let map = maps.find((m) => m.id === slug);

  if (!map) {
    // Try fuzzy match for old URLs with different years
    const closest = findClosestMap(slug);
    if (closest) {
      redirect(`/map/${closest.id}`);
    }
    notFound();
  }

  const productJsonLd = getProductJsonLd(map);
  const printEnabled = isPrintEnabled(map.id);
  const stateSlug = map.state.toLowerCase().replace(/ /g, '-');

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: map.state,
        item: `${SITE_URL}/maps/${stateSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${map.city} (${map.year})`,
        item: `${SITE_URL}/map/${map.id}`,
      },
    ],
  };

  // Related maps from the same state (excluding current, max 6, deduplicated)
  const seenIds = new Set<string>([map.id]);
  const relatedMaps = maps
    .filter((m) => {
      if (m.state !== map.state || seenIds.has(m.id)) return false;
      seenIds.add(m.id);
      return true;
    })
    .sort((a, b) => Math.abs(a.year - map.year) - Math.abs(b.year - map.year))
    .slice(0, 6);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={getMapJsonLd(map)} />
      {productJsonLd && <JsonLd data={productJsonLd} />}
      {printEnabled && <JsonLd data={getFaqJsonLd()} />}
      <MapDetailClient map={map} holidayNote={<HolidayOrderNote mapId={map.id} />} relatedMaps={relatedMaps} stateSlug={stateSlug} />
    </>
  );
}
