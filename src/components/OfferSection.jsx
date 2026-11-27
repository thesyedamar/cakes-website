import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { formatKSh, offer } from '../data.js';

export default function OfferSection({ onAddToCart, onApplyPromo }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(offer.promoCode).catch(() => {});
    }
    onApplyPromo(offer.promoCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="offer"
      className="section-band section-offer"
      aria-labelledby="offer-heading"
    >
      <div className="container offer-grid">
        <div>
          <p className="offer-eyebrow">{offer.eyebrow}</p>
          <h2 id="offer-heading" className="offer-title">
            {offer.title}
          </h2>
          <p className="offer-subtitle">{offer.subtitle}</p>
          <p className="offer-desc">{offer.description}</p>

          <div className="offer-promo-row">
            <button
              type="button"
              className="offer-code-btn"
              onClick={handleCopyCode}
              aria-label={`Copy and apply promo code ${offer.promoCode}`}
            >
              <span>Code: {offer.promoCode}</span>
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? 'Applied' : 'Copy'}</span>
            </button>

            <div className="offer-price-pair tabular">
              <span className="offer-price-new">{formatKSh(offer.price)}</span>
              <span className="offer-price-old">{formatKSh(offer.originalPrice)}</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-offer-add"
            onClick={() =>
              onAddToCart({
                id: 'offer-cake-of-month',
                name: offer.title,
                price: offer.price,
                image: offer.image640,
              })
            }
          >
            Add Cake of the Month
          </button>
        </div>

        <div className="offer-visual">
          <img
            src={offer.image}
            srcSet={`${offer.image640} 640w, ${offer.image} 1000w`}
            sizes="(max-width: 900px) 82vw, 380px"
            alt={offer.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
