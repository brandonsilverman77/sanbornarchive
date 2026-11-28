'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapImage } from '@/lib/types';

import { featuredPrintIds } from '@/lib/featured-prints';

interface PrintsGalleryProps {
  maps: MapImage[];
  startingPrice: number;
}

function PrintCard({ map, startingPrice }: { map: MapImage; startingPrice: number }) {
  return (
    <Link
      href={`/prints/${map.id}`}
      className="prints-card"
    >
      <div className="prints-card-image">
        <Image
          src={map.medium}
          alt={`Sanborn Fire Insurance Map: ${map.city}, ${map.state} (${map.year})`}
          width={600}
          height={720}
          style={{
            width: '100%',
            height: 'auto',
            objectFit: 'cover',
          }}
        />
      </div>
      <div className="prints-card-info">
        <h2>{map.city}, {map.state}</h2>
        <p className="prints-card-year">{map.year}</p>
        <p className="prints-card-price">From ${startingPrice}</p>
      </div>
    </Link>
  );
}

export default function PrintsGallery({ maps, startingPrice }: PrintsGalleryProps) {
  const [selectedState, setSelectedState] = useState<string>('all');

  const [query, setQuery] = useState('');
  const featured = featuredPrintIds.flatMap((id) => maps.filter((map) => map.id === id));

  const states = useMemo(() => {
    const stateSet = new Set(maps.map((m) => m.state));
    return Array.from(stateSet).sort();
  }, [maps]);

  const filteredMaps = useMemo(() => {
    const search = query.trim().toLowerCase();
    return maps.filter((map) => (selectedState === 'all' || map.state === selectedState)
      && (map.city + ', ' + map.state).toLowerCase().includes(search));
  }, [maps, selectedState, query]);

  return (
    <>
      <div className="prints-filters" id="find-a-print">
        <div className="prints-filter-row">
          <label className="prints-filter-label" htmlFor="city-search">Find a city</label>
          <input id="city-search" type="search" className="prints-filter-select" value={query}
            placeholder="City or state" onChange={(event) => setQuery(event.target.value)} />
        </div>

        <div className="prints-filter-row">
          <label className="prints-filter-label" htmlFor="state-filter">
            Filter by state
          </label>
          <select
            id="state-filter"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="prints-filter-select"
          >
            <option value="all">All States ({maps.length})</option>
            {states.map((state) => {
              const count = maps.filter((m) => m.state === state).length;
              return (
                <option key={state} value={state}>
                  {state} ({count})
                </option>
              );
            })}
          </select>
        </div>
        <p className="prints-filter-count" role="status">
          {filteredMaps.length} {filteredMaps.length === 1 ? 'print' : 'prints'} available
        </p>
      </div>

      {!query.trim() && selectedState === 'all' && (
        <section className="gift-selection">
          <h2>Six prints to give</h2>
          <div className="prints-grid">
            {featured.map((map) => <PrintCard key={map.id} map={map} startingPrice={startingPrice} />)}
          </div>
        </section>
      )}
      <h2 className="prints-results-title">{query.trim() || selectedState !== 'all' ? 'Search results' : 'All framed prints'}</h2>
      {!filteredMaps.length && <p>Try another city or <button className="prints-reset" onClick={() => { setQuery(''); setSelectedState('all'); }}>show all prints</button>.</p>}
      <div className="prints-grid">
        {filteredMaps.map((map) => (
          <PrintCard key={map.id} map={map} startingPrice={startingPrice} />
        ))}
      </div>
    </>
  );
}
