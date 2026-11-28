'use client';

import PrintPurchase from './PrintPurchase';
import Image from 'next/image';
import Link from 'next/link';
import { MapImage } from '@/lib/types';

interface PrintDetailClientProps {
  map: MapImage;
  holidayNote?: React.ReactNode;
}

export default function PrintDetailClient({ map, holidayNote }: PrintDetailClientProps) {



  return (
    <main className="print-page">
      <nav className="print-page-nav">
        <Link href={`/map/${map.id}`} className="back-link">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Map
        </Link>
      </nav>

      <div className="print-page-content">
        {/* Left: Framed mockup */}
        <div className="print-page-image">
          <div className="print-mockup">
            <div className="print-mockup-frame">
              <div className="print-mockup-mat">
                <Image
                  src={map.medium}
                  alt={`Framed print of ${map.city}, ${map.state} (${map.year})`}
                  width={800}
                  height={960}
                  priority
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          </div>
          <p className="print-mockup-note">
            Shown in Gallery Natural frame with single white mat
          </p>
        </div>

        {/* Right: Product details */}
        <div className="print-page-details">
          <header className="print-page-header">
            <p className="print-page-label">Framed Archival Print</p>
            <h1 className="print-page-title">{map.city}, {map.state}</h1>
            <p className="print-page-year">Sanborn Fire Insurance Map, {map.year}</p>
          </header>

          <PrintPurchase map={map} holidayNote={holidayNote} />

          {/* What's included */}
          <div className="print-page-includes">
            <h2 className="print-page-section-label">What&apos;s included</h2>
            <ul className="print-includes-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <strong>Giclée print</strong>
                  <span>100% cotton, acid-free archival paper with fade-resistant inks</span>
                </div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <strong>Hardwood frame</strong>
                  <span>Gallery Natural finish, sustainably sourced</span>
                </div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <strong>Conservation mat</strong>
                  <span>Acid-free, single white mat</span>
                </div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <strong>UV-protective glazing</strong>
                  <span>Crystal-clear acrylic, blocks 99% of UV rays</span>
                </div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <div>
                  <strong>Ready to hang</strong>
                  <span>Includes mounting hardware and dust cover</span>
                </div>
              </li>
            </ul>
          </div>


          {/* Partner info */}
          <div className="print-page-partner">
            <p>
              Each print is custom framed to order by{' '}
              <a href="https://www.simplyframed.com" target="_blank" rel="noopener noreferrer">
                Simply Framed
              </a>
              , a premium framing studio trusted by museums and galleries nationwide.
            </p>
            <p className="print-page-shipping">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              Custom framed to order in the United States.
            </p>
          </div>

          {/* FAQ */}
          <div className="print-page-faq">
            <h3 className="print-page-faq-title">Frequently Asked Questions</h3>
            <details className="print-faq-item">
              <summary>What materials are used?</summary>
              <p>Prints are produced using giclée printing on 100% cotton, acid-free archival paper with fade-resistant inks. Frames are sustainably sourced Gallery Natural hardwood with acid-free conservation matting and crystal-clear, UV-protective acrylic glazing.</p>
            </details>
            <details className="print-faq-item">
              <summary>How long does shipping take?</summary>
              <p>Each print is framed to order. Shipping options and prices depend on the destination and appear at checkout.</p>
            </details>
            <details className="print-faq-item">
              <summary>What sizes are available?</summary>
              <p>Prints are available in three sizes: Small (12&quot; longest edge, $139), Medium (18&quot; longest edge, $299), and Large (24&quot; longest edge, $465). All sizes include the frame, mat, glazing, and mounting hardware.</p>
            </details>
            <details className="print-faq-item">
              <summary>What is your return policy?</summary>
              <p>We accept returns within 30 days of delivery for damaged or defective items. Since each print is custom framed to order, we cannot accept returns for change of mind. Please contact us if your order arrives damaged.</p>
            </details>
            <details className="print-faq-item">
              <summary>Who frames the prints?</summary>
              <p>All prints are custom framed by <a href="https://www.simplyframed.com" target="_blank" rel="noopener noreferrer">Simply Framed</a>, a premium framing studio trusted by museums and galleries nationwide. Each frame is handmade in the USA.</p>
            </details>
          </div>
        </div>
      </div>
    </main>
  );
}
