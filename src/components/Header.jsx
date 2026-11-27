import { ShoppingBag } from 'lucide-react';
import CakeLogo from './CakeLogo.jsx';

export default function Header({ cartCount, isScrolled, onOpenCart, onNavClick }) {
  const navItems = [
    { label: 'Our story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Occasions', href: '#occasions' },
    { label: 'Sizes', href: '#sizes' },
    { label: 'Delivery', href: '#delivery' },
  ];

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#top"
          className="brand-wordmark"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('#top');
          }}
        >
          <CakeLogo className="brand-logo-svg" />
          <span>Zawadi Cakes</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="header-cart-btn"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <ShoppingBag size={17} aria-hidden="true" />
          <span className="tabular">Cart ({cartCount})</span>
        </button>
      </div>
    </header>
  );
}
