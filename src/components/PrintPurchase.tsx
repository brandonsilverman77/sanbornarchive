'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { getPrintSizes, getVariantId, type PrintSizeId } from '@/lib/shopify-products';
import { trackPrintEvent } from '@/lib/print-analytics';
import type { MapImage } from '@/lib/types';

export default function PrintPurchase({ map, holidayNote }: { map: MapImage; holidayNote?: React.ReactNode }) {
  const { addToCart, openCart, isLoading } = useCart();
  const [selected, setSelected] = useState<PrintSizeId>('small');
  const [failed, setFailed] = useState(false);
  const sizes = getPrintSizes(map.aspectRatio, map.id);
  const size = sizes.find((option) => option.id === selected)!;
  const name = `${map.city}, ${map.state} (${map.year})`;

  useEffect(() => {
    const id = getVariantId(map.id, 'small');
    const small = getPrintSizes(map.aspectRatio, map.id)[0];
    if (id) trackPrintEvent('view_item', [{ item_id: id, item_name: name, price: small.price, quantity: 1 }]);
  }, [map.id, map.aspectRatio, name]);

  async function add() {
    const id = getVariantId(map.id, selected);
    if (!id) { setFailed(true); return; }
    setFailed(false);
    try {
      await addToCart(id);
    } catch {
      setFailed(true);
      return;
    }
    openCart();
    trackPrintEvent('add_to_cart', [{ item_id: id, item_name: name, price: size.price, quantity: 1 }]);
  }

  return (
    <div className="print-page-sizes">
      <h2 className="print-page-section-label">Choose your print size</h2>
      <div className="print-size-cards">
        {sizes.map((option) => (
          <button key={option.id} aria-pressed={selected === option.id}
            className={`print-size-card ${selected === option.id ? 'selected' : ''}`}
            onClick={() => { setSelected(option.id); setFailed(false); }}>
            <span className="print-size-name">{option.name}</span>
            <span className="print-size-dimensions">{option.description}</span>
            <span className="print-size-price">${option.price}</span>
          </button>
        ))}
      </div>
      <p className="print-order-note">Artwork dimensions shown. Frame and mat included. Free Economy shipping in the contiguous U.S. Other shipping options appear at checkout.</p>
      {holidayNote}
      <button className="print-page-cart-btn" disabled={isLoading} onClick={add}>
        {isLoading ? 'Adding…' : `Add to Cart · $${size.price}`}
      </button>
      {failed && <p role="alert">We couldn’t add this print. Please try again or <a href="/contact">contact us</a>.</p>}
    </div>
  );
}
