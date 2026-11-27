import { useState } from 'react';
import { X } from 'lucide-react';
import { formatKSh } from '../data.js';

export default function CartDrawer({
  isOpen,
  items,
  appliedPromo,
  onClose,
  onUpdateQty,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = appliedPromo === 'ZAWADI15' ? Math.round(subtotal * 0.15) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || items.length === 0) return;
    setOrderConfirmed({
      ref: `ZWD-${Math.floor(1000 + Math.random() * 9000)}`,
      name: customerName.trim(),
      total,
    });
    onClearCart();
    setCustomerName('');
    setCustomerPhone('');
  };

  return (
    <div
      className="cart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setOrderConfirmed(null);
          onClose();
        }
      }}
    >
      <div className="cart-drawer">
        <div className="cart-drawer-head">
          <h2 id="cart-title" className="cart-drawer-title">
            Your Cake Box
          </h2>
          <button
            type="button"
            className="cart-close-btn"
            aria-label="Close cart"
            onClick={() => {
              setOrderConfirmed(null);
              onClose();
            }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-items">
          {orderConfirmed ? (
            <div style={{ paddingBlock: '1rem' }}>
              <p style={{ fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.5rem' }}>
                Asante, {orderConfirmed.name}!
              </p>
              <p style={{ color: 'var(--ink-muted)', margin: '0 0 0.75rem' }}>
                Order <strong>{orderConfirmed.ref}</strong> ({formatKSh(orderConfirmed.total)}) has
                been logged for our Kilimani baking schedule. We will call or WhatsApp to confirm
                your delivery slot.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setOrderConfirmed(null);
                  onClose();
                }}
              >
                Back to cakes
              </button>
            </div>
          ) : items.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', marginTop: '1rem' }}>
              Your cake box is empty. Pick a signature torte or celebration size to begin.
            </p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item-row">
                <img
                  className="cart-item-img"
                  src={item.image}
                  alt={item.name}
                  width="60"
                  height="60"
                  referrerPolicy="no-referrer"
                />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price tabular">{formatKSh(item.price)}</p>
                </div>
                <div className="cart-qty-controls">
                  <button
                    type="button"
                    className="cart-qty-btn"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="tabular" style={{ minWidth: '1.4rem', textAlign: 'center' }}>
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    className="cart-qty-btn"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => onUpdateQty(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderConfirmed && (
          <form className="cart-drawer-foot" onSubmit={handleCheckout}>
            {discount > 0 && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.9rem',
                  color: 'var(--c1)',
                }}
              >
                <span>Promo ({appliedPromo} · 15%)</span>
                <span className="tabular">−{formatKSh(discount)}</span>
              </div>
            )}
            <div className="cart-total-row">
              <span>Total</span>
              <span className="tabular">{formatKSh(total)}</span>
            </div>

            <input
              type="text"
              required
              placeholder="Your name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              style={{
                minHeight: '42px',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--line)',
              }}
            />
            <input
              type="tel"
              required
              placeholder="M-Pesa / WhatsApp number (+254...)"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              style={{
                minHeight: '42px',
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--line)',
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Confirm cake order
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
