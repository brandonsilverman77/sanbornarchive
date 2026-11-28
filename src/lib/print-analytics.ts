import type { Cart } from './shopify';

type Item = { item_id: string; item_name: string; price: number; quantity: number };

export function trackPrintEvent(event: 'view_item' | 'add_to_cart' | 'begin_checkout', items: Item[]) {
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.('event', event, {
    currency: 'USD',
    value: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    items,
  });
}

export function trackCheckout(cart: Cart) {
  trackPrintEvent('begin_checkout', cart.lines.edges.map(({ node }) => ({
    item_id: node.merchandise.id,
    item_name: node.merchandise.product.title,
    quantity: node.quantity,
    price: Number(node.merchandise.price.amount),
  })));
}

// Keep only our own campaign labels. The Shopify order retains the line attribute.
export function holidayAdSource() {
  const query = new URLSearchParams(window.location.search);
  const city = query.get('utm_content');
  if (query.get('utm_campaign') !== 'sanborn_holiday_2026' ||
      query.get('utm_source') !== 'meta' || query.get('utm_medium') !== 'paid_social' ||
      (city !== 'charleston' && city !== 'richmond')) return [];
  return [{ key: '_sanborn_campaign', value: 'holiday_2026_meta_' + city }];
}
