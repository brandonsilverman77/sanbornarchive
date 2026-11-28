import Link from 'next/link';

export default function HomePrints() {
  // eslint-disable-next-line react-hooks/purity -- Evaluated when the server regenerates the homepage.
  const now = Date.now();
  const showHolidayGift = now >= Date.parse('2026-11-28T00:00:00-05:00')
    && now < Date.parse('2026-12-26T00:00:00-05:00');

  if (showHolidayGift) {
    return (
      <section aria-labelledby="home-prints-title">
        <Link href="/prints" className="holiday-banner">
          <span className="holiday-banner-label">Holiday gifts</span>
          <h2 id="home-prints-title">Your hometown, <em>framed.</em></h2>
          <span className="holiday-banner-action">
            Shop prints from $199 <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>
    );
  }

  return (
    <section className="home-prints" aria-labelledby="home-prints-title">
      <div>
        <h2 id="home-prints-title">Framed prints from the archive</h2>
        <p>Historic atlas title pages, reproduced on matte paper and framed in natural hardwood.</p>
      </div>
      <Link href="/prints" className="home-prints-link">Find a framed print of your hometown →</Link>
    </section>
  );
}
