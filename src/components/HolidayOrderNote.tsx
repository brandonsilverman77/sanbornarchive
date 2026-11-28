import { connection } from 'next/server';
import { featuredPrintIds } from '@/lib/featured-prints';

// The product routes are dynamic. Enable a slug only after the merchant has
// checked its three artwork/frame pairings and can approve holiday orders.
export default async function HolidayOrderNote({ mapId }: { mapId: string }) {
  const confirmed = (process.env.SANBORN_HOLIDAY_2026_CONFIRMED_PRINTS ?? '').split(',').map(id => id.trim());
  if (!confirmed.includes(mapId) || !featuredPrintIds.includes(mapId)) return null;
  await connection();
  // eslint-disable-next-line react-hooks/purity -- This server-only message expires at request time.
  const now = Date.now();
  if (now < Date.parse('2026-11-28T00:00:00-05:00') || now >= Date.parse('2026-12-07T00:00:00-05:00')) return null;
  return <p className="holiday-order-note">Ordering for Christmas? Order by December 6 for expected December 25 delivery within the contiguous U.S.</p>;
}
