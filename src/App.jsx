import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { flavours } from './data.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import StorySection from './components/StorySection.jsx';
import MenuSection from './components/MenuSection.jsx';
import OccasionsSection from './components/OccasionsSection.jsx';
import IngredientsSection from './components/IngredientsSection.jsx';
import SizesSection from './components/SizesSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import OfferSection from './components/OfferSection.jsx';
import DeliverySection from './components/DeliverySection.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';

gsap.registerPlugin(ScrollTrigger, SplitText);

const CART_STORAGE_KEY = 'zawadi_cakes_cart_v1';

function readStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredCart(items) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function App() {
  // Default flavour: Strawberry (index 0)
  const [activeFlavourIndex, setActiveFlavourIndex] = useState(0);
  const [activeMenuTab, setActiveMenuTab] = useState('All');
  const [cartItems, setCartItems] = useState(readStoredCart);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const lenisRef = useRef(null);
  const curtainStageRef = useRef(null);
  const heroLayerRef = useRef(null);
  const storyLayerRef = useRef(null);
  const cakeSlotRef = useRef(null);
  const cakeWheelRef = useRef(null);
  const cakeImgRef = useRef(null);
  const flyingCakeRef = useRef(null);
  const storyTargetFrameRef = useRef(null);
  const storyTargetImgRef = useRef(null);
  const toastTimerRef = useRef(null);

  const activeFlavour = flavours[activeFlavourIndex];
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Sync reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    writeStoredCart(cartItems);
  }, [cartItems]);

  // Initialize Lenis smooth scroll driven from gsap.ticker + ScrollTrigger.update
  useEffect(() => {
    const onNativeScroll = () => {
      setIsHeaderScrolled(window.scrollY > 36);
    };

    if (reducedMotion) {
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const onLenisScroll = ({ scroll }) => {
      ScrollTrigger.update();
      setIsHeaderScrolled(scroll > 36);
    };
    lenis.on('scroll', onLenisScroll);

    const tickerCb = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onLenisScroll);
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Curtain wipe (Our Story pinned behind Hero) + Scrubbed Cake Flight
  useLayoutEffect(() => {
    const stageEl = curtainStageRef.current;
    const heroEl = heroLayerRef.current;
    const storyEl = storyLayerRef.current;
    const slotEl = cakeSlotRef.current;
    const wheelEl = cakeWheelRef.current;
    const flyEl = flyingCakeRef.current;
    const targetFrameEl = storyTargetFrameRef.current;
    const targetImgEl = storyTargetImgRef.current;

    if (!stageEl || !heroEl || !storyEl) return undefined;

    if (reducedMotion) {
      heroEl.classList.remove('is-absolute-curtain');
      if (targetImgEl) targetImgEl.style.opacity = '1';
      if (flyEl) flyEl.style.opacity = '0';
      return undefined;
    }

    heroEl.classList.add('is-absolute-curtain');

    let heroGeom = { cx: 0, cy: 0, size: 320 };
    let targetGeom = { cx: 0, cy: 0, size: 240 };
    let flightStartAngle = 0;

    const measureGeometries = () => {
      if (!slotEl || !targetFrameEl) return;
      const heroYOffset = Number(gsap.getProperty(heroEl, 'y')) || 0;
      const sRect = slotEl.getBoundingClientRect();
      const tRect = targetFrameEl.getBoundingClientRect();

      heroGeom = {
        cx: sRect.left + sRect.width / 2,
        cy: sRect.top - heroYOffset + sRect.height / 2,
        size: sRect.width,
      };
      targetGeom = {
        cx: tRect.left + tRect.width / 2,
        cy: tRect.top + tRect.height / 2,
        size: Math.max(120, tRect.width - 18),
      };
    };

    const storyItems = storyEl.querySelectorAll('[data-story-item]');
    const ctx = gsap.context(() => {
      measureGeometries();
      gsap.set(storyItems, { y: 42, opacity: 0 });
      if (targetImgEl) gsap.set(targetImgEl, { opacity: 0 });
      if (flyEl) gsap.set(flyEl, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: measureGeometries,
          onUpdate: (self) => {
            const p = self.progress;
            if (!wheelEl || !flyEl || !targetImgEl) return;

            if (p <= 0.01) {
              wheelEl.style.opacity = '1';
              flyEl.style.opacity = '0';
              targetImgEl.style.opacity = '0';
              flightStartAngle = Number(gsap.getProperty(wheelEl, 'rotation')) || 0;
              return;
            }

            if (p >= 0.985) {
              const finalAngle = flightStartAngle + 180;
              wheelEl.style.opacity = '0';
              flyEl.style.opacity = '0';
              targetImgEl.style.opacity = '1';
              targetImgEl.style.transform = `rotate(${finalAngle}deg)`;
              return;
            }

            wheelEl.style.opacity = '0';
            targetImgEl.style.opacity = '0';
            flyEl.style.opacity = '1';

            const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
            const cx = lerp(heroGeom.cx, targetGeom.cx, eased);
            const cy = lerp(heroGeom.cy, targetGeom.cy, eased) - Math.sin(eased * Math.PI) * 32;
            const size =
              lerp(heroGeom.size, targetGeom.size, eased) * (1 + Math.sin(eased * Math.PI) * 0.07);
            const angle = flightStartAngle + eased * 180;

            flyEl.style.width = `${size}px`;
            flyEl.style.height = `${size}px`;
            flyEl.style.transform = `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0) rotate(${angle}deg)`;
          },
        },
      });

      tl.to(heroEl, { yPercent: -100, ease: 'none', duration: 1 }, 0);
      tl.to(
        storyItems,
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.18
      );
    }, stageEl);

    return () => {
      heroEl.classList.remove('is-absolute-curtain');
      ctx.revert();
    };
  }, [reducedMotion]);

  const showToast = (message) => {
    setToastMsg(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('');
    }, 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to your cart`);
  };

  const handleOrderNow = (product) => {
    handleAddToCart(product);
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const scrollToTarget = (selector) => {
    if (selector === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1 });
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      return;
    }
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSelectOccasion = (tabName) => {
    setActiveMenuTab(tabName);
    scrollToTarget('#menu');
  };

  return (
    <>
      <Header
        cartCount={cartCount}
        isScrolled={isHeaderScrolled}
        onOpenCart={() => setIsCartOpen(true)}
        onNavClick={scrollToTarget}
      />

      <main>
        <div ref={curtainStageRef} className="curtain-stage">
          <Hero
            activeFlavourIndex={activeFlavourIndex}
            onSelectFlavour={setActiveFlavourIndex}
            onAddToCart={handleAddToCart}
            onOrderNow={handleOrderNow}
            reducedMotion={reducedMotion}
            heroLayerRef={heroLayerRef}
            cakeSlotRef={cakeSlotRef}
            cakeWheelRef={cakeWheelRef}
            cakeImgRef={cakeImgRef}
          />

          <StorySection
            ref={storyLayerRef}
            activeFlavour={activeFlavour}
            storyTargetFrameRef={storyTargetFrameRef}
            storyTargetImgRef={storyTargetImgRef}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Scrubbed Cake Flight layer */}
        <div ref={flyingCakeRef} className="flying-cake-overlay" aria-hidden="true">
          <img
            src={activeFlavour.image}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>

        <MenuSection
          activeTab={activeMenuTab}
          onTabChange={setActiveMenuTab}
          onAddToCart={handleAddToCart}
          reducedMotion={reducedMotion}
        />

        <OccasionsSection
          onSelectOccasion={handleSelectOccasion}
          reducedMotion={reducedMotion}
        />

        <IngredientsSection
          activeFlavourIndex={activeFlavourIndex}
          onSelectFlavour={(idx) => {
            setActiveFlavourIndex(idx);
            showToast(`${flavours[idx].name} palette selected`);
          }}
        />

        <SizesSection onAddToCart={handleAddToCart} />

        <GallerySection reducedMotion={reducedMotion} />

        <OfferSection
          onAddToCart={handleAddToCart}
          onApplyPromo={(code) => {
            setAppliedPromo(code);
            showToast(`Promo code ${code} applied to your cart`);
          }}
        />

        <DeliverySection />
      </main>

      <Footer onNavClick={scrollToTarget} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        appliedPromo={appliedPromo}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCartItems([])}
      />

      {toastMsg && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
