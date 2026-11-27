import { useState } from 'react';
import { delivery, footerData } from '../data.js';

export default function Footer({ onNavClick }) {
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setFeedback('Please enter a valid email address.');
      return;
    }
    setFeedback(`Karibu! ${trimmed} is on our seasonal bake list.`);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-ig-header">
          <span className="footer-ig-handle">{footerData.handle}</span>
          <span style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.72)' }}>
            Fresh out of our Kilimani ovens every morning
          </span>
        </div>

        <div className="footer-ig-strip">
          {footerData.instagram.map((item, idx) => (
            <div key={idx} className="footer-ig-tile">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        <div className="footer-main-grid">
          <div>
            <h2 className="footer-brand">Zawadi Cakes</h2>
            <p className="footer-tagline">{footerData.tagline}</p>

            <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for seasonal flavours
              </label>
              <input
                id="newsletter-email"
                type="email"
                className="newsletter-input"
                placeholder="you@example.co.ke"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter-submit">
                Join bake list
              </button>
            </form>
            {feedback && (
              <p className="newsletter-feedback" role="status">
                {feedback}
              </p>
            )}
          </div>

          <div>
            <h3 className="footer-col-title">Explore</h3>
            <ul className="footer-links">
              {footerData.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-col-title">Kilimani Kitchen</h3>
            <ul className="footer-contact-list">
              <li>{delivery.pickup.address}</li>
              <li>{delivery.pickup.phone}</li>
              <li>{delivery.pickup.email}</li>
              <li>Mon–Sat: 7:30am – 6:30pm · Sun: 9:00am – 4:00pm</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Zawadi Cakes Nairobi. Baked by hand.</span>
          <span>Prices in Kenyan Shillings (KSh)</span>
        </div>
      </div>
    </footer>
  );
}
