import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { flavours, formatKSh, menu, menuTabs } from '../data.js';

function MenuCard({ item, flavour, onAddToCart, reducedMotion }) {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const sampleCanvasRef = useRef(null);
  const validPixelsRef = useRef([]);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  // Pre-sample non-transparent pixel regions from the cake's own photo
  const buildPhotoSamples = () => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const sampleSize = 64;
    if (!sampleCanvasRef.current) {
      sampleCanvasRef.current = document.createElement('canvas');
      sampleCanvasRef.current.width = sampleSize;
      sampleCanvasRef.current.height = sampleSize;
    }
    const sCtx = sampleCanvasRef.current.getContext('2d', { willReadFrequently: true });
    if (!sCtx) return;

    sCtx.clearRect(0, 0, sampleSize, sampleSize);
    sCtx.drawImage(img, 0, 0, sampleSize, sampleSize);
    try {
      const { data } = sCtx.getImageData(0, 0, sampleSize, sampleSize);
      const pts = [];
      for (let y = 10; y < sampleSize - 10; y += 2) {
        for (let x = 10; x < sampleSize - 10; x += 2) {
          const i = (y * sampleSize + x) * 4;
          const a = data[i + 3];
          if (a > 190) {
            pts.push({
              sx: (x / sampleSize) * img.naturalWidth,
              sy: (y / sampleSize) * img.naturalHeight,
              color: `rgb(${data[i]}, ${data[i + 1]}, ${data[i + 2]})`,
            });
          }
        }
      }
      validPixelsRef.current = pts;
    } catch {
      validPixelsRef.current = [];
    }
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const sprayParticles = () => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (validPixelsRef.current.length === 0) {
      buildPhotoSamples();
    }

    const originX = rect.width * 0.5;
    const originY = rect.height * 0.48;
    const samples = validPixelsRef.current;
    const img = imgRef.current;
    const chunkBase = img ? Math.max(16, Math.round(img.naturalWidth * 0.045)) : 24;

    // 18 cake-photo cut pieces + 18 icing-sugar dust particles
    for (let i = 0; i < 18; i++) {
      const angle = -Math.PI + Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 3.8;
      const sample = samples.length
        ? samples[Math.floor(Math.random() * samples.length)]
        : null;
      particlesRef.current.push({
        kind: 'crumb',
        x: originX + (Math.random() - 0.5) * 60,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.1,
        gravity: 0.14,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        life: 1,
        decay: 0.018 + Math.random() * 0.012,
        sample,
        chunkSize: chunkBase,
        fallbackColor: i % 2 === 0 ? flavour.c1 : flavour.c2,
      });
    }

    for (let i = 0; i < 18; i++) {
      const angle = -Math.PI + Math.random() * Math.PI * 2;
      const speed = 0.7 + Math.random() * 2.2;
      particlesRef.current.push({
        kind: 'sugar',
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 55,
        vx: Math.cos(angle) * speed,
        vy: -0.6 - Math.random() * 1.9,
        gravity: 0.025,
        size: 1.5 + Math.random() * 2.4,
        life: 1,
        decay: 0.014 + Math.random() * 0.012,
      });
    }

    cardRef.current?.classList.add('is-bursting');
    window.setTimeout(() => {
      cardRef.current?.classList.remove('is-bursting');
    }, 380);

    if (rafRef.current) return;

    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const alive = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.life -= p.decay;
        if (p.life <= 0) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        if (p.kind === 'crumb') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          p.rot += p.vRot;
          if (p.sample && img && img.complete && img.naturalWidth > 0) {
            ctx.beginPath();
            ctx.roundRect(-p.size / 2, -p.size / 2, p.size, p.size, 2);
            ctx.clip();
            ctx.drawImage(
              img,
              p.sample.sx,
              p.sample.sy,
              p.chunkSize,
              p.chunkSize,
              -p.size / 2,
              -p.size / 2,
              p.size,
              p.size
            );
          } else {
            ctx.fillStyle = p.fallbackColor;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          }
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alive.push(p);
      }
      particlesRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <article ref={cardRef} className="menu-card">
      <div
        className="menu-card-media-wrap"
        onPointerEnter={sprayParticles}
        onClick={sprayParticles}
      >
        <div
          className="menu-card-bg"
          style={{ backgroundColor: flavour.tint }}
        />
        <img
          ref={imgRef}
          className={`menu-card-photo${item.isRoundCutout ? ' is-cutout' : ''}`}
          src={item.image640}
          srcSet={`${item.image640} 640w, ${item.image} 1000w`}
          sizes="(max-width: 760px) 88vw, 340px"
          alt={item.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={buildPhotoSamples}
        />
        <canvas ref={canvasRef} className="menu-card-canvas" aria-hidden="true" />
      </div>

      <div className="menu-card-meta">
        <span>{item.category}</span>
        <span aria-hidden="true">·</span>
        <span>{item.servings}</span>
        <span aria-hidden="true">·</span>
        <span>{item.weight}</span>
      </div>

      <h3 className="menu-card-title">{item.name}</h3>
      <p className="menu-card-desc">{item.description}</p>

      <div className="menu-card-foot">
        <span className="menu-card-price tabular">{formatKSh(item.price)}</span>
        <button
          type="button"
          className="btn-card-add"
          onClick={() =>
            onAddToCart({
              id: item.id,
              name: item.name,
              price: item.price,
              image: item.image640,
            })
          }
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default function MenuSection({ activeTab, onTabChange, onAddToCart, reducedMotion }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const hasScrolledInRef = useRef(false);

  const visibleItems =
    activeTab === 'All' ? menu : menu.filter((item) => item.category === activeTab);

  const animateCardsFromLeft = () => {
    if (reducedMotion || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.menu-card');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { x: -64, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.65,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform',
      }
    );
  };

  // Slide in from left on scroll
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;
    const trigger = ScrollTrigger.create({
      trigger: gridRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        hasScrolledInRef.current = true;
        animateCardsFromLeft();
      },
    });
    return () => trigger.kill();
  }, [reducedMotion]);

  // Slide in again whenever the tab changes
  useEffect(() => {
    if (!hasScrolledInRef.current) return;
    animateCardsFromLeft();
  }, [activeTab]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="section-band section-chocolate"
      aria-labelledby="menu-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Made to order</p>
            <h2 id="menu-heading" className="section-title">
              Our celebration <span className="section-title-accent">menu</span>
            </h2>
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Cake categories">
            {menuTabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`menu-tab-btn${isActive ? ' is-active' : ''}`}
                  onClick={() => onTabChange(tab)}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div ref={gridRef} className="menu-grid">
          {visibleItems.map((item) => {
            const flavour = flavours.find((f) => f.id === item.flavourId) || flavours[0];
            return (
              <MenuCard
                key={`${activeTab}-${item.id}`}
                item={item}
                flavour={flavour}
                onAddToCart={onAddToCart}
                reducedMotion={reducedMotion}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
