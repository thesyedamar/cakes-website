import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOB_DROP_PATH, flavours, formatKSh } from '../data.js';
import CakeLogo from './CakeLogo.jsx';

export default function Hero({
  activeFlavourIndex,
  onSelectFlavour,
  onAddToCart,
  onOrderNow,
  reducedMotion,
  heroLayerRef,
  cakeSlotRef,
  cakeWheelRef,
  cakeImgRef,
}) {
  const [displayIndex, setDisplayIndex] = useState(activeFlavourIndex);
  const [thumbsPreloaded, setThumbsPreloaded] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const headlineRef = useRef(null);
  const flavourNameRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const heroStageRef = useRef(null);

  const isLockedRef = useRef(false);
  const lockTimerRef = useRef(null);
  const autoplayPausedByInteractionRef = useRef(false);
  const pointerOverHeroRef = useRef(false);
  const swipeStartXRef = useRef(null);
  const spinTweenRef = useRef(null);
  const wobble1Ref = useRef(null);
  const wobble2Ref = useRef(null);
  const flavourSplitRef = useRef(null);
  const introDoneRef = useRef(false);

  const currentFlavour = flavours[displayIndex];

  // Preload the other 5 cake photos in requestIdleCallback after first cake renders
  useEffect(() => {
    const preloadOthers = () => {
      flavours.forEach((f, idx) => {
        if (idx === 0) return;
        const imgFull = new Image();
        imgFull.src = f.image;
        const imgSmall = new Image();
        imgSmall.src = f.image640;
      });
      setThumbsPreloaded(true);
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(preloadOthers, { timeout: 1800 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(preloadOthers, 450);
    return () => window.clearTimeout(timer);
  }, []);

  // Intro animation + continuous spin & wobble (only when hero is visible)
  useEffect(() => {
    const initial = flavours[activeFlavourIndex];
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--c1', initial.c1);
    rootStyle.setProperty('--c2', initial.c2);
    rootStyle.setProperty('--tint', initial.tint);
    rootStyle.setProperty('--tint2', initial.tint2);
    rootStyle.setProperty('--on-accent', initial.onAccent);

    let headlineSplit;
    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(blob1Ref.current, { attr: { d: initial.blob1 }, scale: 1 });
        gsap.set(blob2Ref.current, { attr: { d: initial.blob2 }, scale: 1 });
        gsap.fromTo(
          [headlineRef.current, flavourNameRef.current, cakeWheelRef.current],
          { opacity: 0 },
          { opacity: 1, duration: 0.25, ease: 'power1.out' }
        );
        introDoneRef.current = true;
        return;
      }

      // Blobs start as small round drops and expand
      gsap.set(blob1Ref.current, { attr: { d: BLOB_DROP_PATH }, scale: 0.25, transformOrigin: '50% 50%' });
      gsap.set(blob2Ref.current, { attr: { d: BLOB_DROP_PATH }, scale: 0.22, transformOrigin: '50% 50%' });

      const tl = gsap.timeline({
        onComplete: () => {
          introDoneRef.current = true;
        },
      });

      tl.to(
        blob2Ref.current,
        { attr: { d: initial.blob2 }, scale: 1, duration: 1.25, ease: 'expo.out' },
        0
      ).to(
        blob1Ref.current,
        { attr: { d: initial.blob1 }, scale: 1, duration: 1.35, ease: 'expo.out' },
        0.06
      );

      if (headlineRef.current) {
        headlineSplit = SplitText.create(headlineRef.current, {
          type: 'lines,chars',
          mask: 'chars',
        });
        tl.from(
          headlineSplit.chars,
          {
            yPercent: 115,
            duration: 0.85,
            stagger: 0.015,
            ease: 'expo.out',
          },
          0.08
        );
      }

      if (flavourNameRef.current) {
        flavourSplitRef.current = SplitText.create(flavourNameRef.current, {
          type: 'chars',
          mask: 'chars',
        });
        tl.from(
          flavourSplitRef.current.chars,
          {
            yPercent: 115,
            duration: 0.9,
            stagger: 0.025,
            ease: 'expo.out',
          },
          0.2
        );
      }

      if (cakeWheelRef.current) {
        tl.fromTo(
          cakeWheelRef.current,
          { opacity: 0, scale: 0.72, rotation: -35 },
          { opacity: 1, scale: 1, rotation: 0, duration: 1.15, ease: 'expo.out' },
          0.12
        );

        spinTweenRef.current = gsap.to(cakeWheelRef.current, {
          rotation: '+=360',
          duration: 42,
          repeat: -1,
          ease: 'none',
          delay: 1.1,
        });
      }

      // Gentle continuous blob wobble
      wobble1Ref.current = gsap.to(blob1Ref.current, {
        rotation: 8,
        scale: 1.035,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      wobble2Ref.current = gsap.to(blob2Ref.current, {
        rotation: -10,
        scale: 0.965,
        duration: 5.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroLayerRef);

    // Pause blob wobble & hero spin when hero leaves viewport
    let observer;
    if (heroLayerRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          if (visible) {
            wobble1Ref.current?.play();
            wobble2Ref.current?.play();
          } else {
            wobble1Ref.current?.pause();
            wobble2Ref.current?.pause();
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(heroLayerRef.current);
    }

    return () => {
      observer?.disconnect();
      headlineSplit?.revert();
      flavourSplitRef.current?.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  // Trigger animated flavour transition whenever activeFlavourIndex changes
  useEffect(() => {
    if (activeFlavourIndex === displayIndex) return;
    const next = flavours[activeFlavourIndex];

    // Lock switching for 950ms so animations cannot overlap
    isLockedRef.current = true;
    setIsLocked(true);
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
      setIsLocked(false);
    }, 950);

    // Tween CSS custom properties
    gsap.to(document.documentElement, {
      '--c1': next.c1,
      '--c2': next.c2,
      '--tint': next.tint,
      '--tint2': next.tint2,
      '--on-accent': next.onAccent,
      duration: reducedMotion ? 0.15 : 0.72,
      ease: 'power2.out',
    });

    if (reducedMotion) {
      gsap.set(blob1Ref.current, { attr: { d: next.blob1 } });
      gsap.set(blob2Ref.current, { attr: { d: next.blob2 } });
      setDisplayIndex(activeFlavourIndex);
      return;
    }

    // Morph blobs
    gsap.to(blob1Ref.current, {
      attr: { d: next.blob1 },
      duration: 0.85,
      ease: 'power3.inOut',
    });
    gsap.to(blob2Ref.current, {
      attr: { d: next.blob2 },
      duration: 0.9,
      ease: 'power3.inOut',
    });

    // Rotate old cake out + animate flavour name letters out
    const outChars = flavourSplitRef.current?.chars;
    if (outChars?.length) {
      gsap.to(outChars, {
        yPercent: -115,
        duration: 0.28,
        stagger: 0.015,
        ease: 'power2.in',
      });
    }

    const currentRot = Number(gsap.getProperty(cakeWheelRef.current, 'rotation')) || 0;
    spinTweenRef.current?.pause();

    gsap.to(cakeWheelRef.current, {
      rotation: currentRot + 85,
      scale: 0.8,
      opacity: 0,
      duration: 0.34,
      ease: 'power2.in',
      onComplete: () => {
        setDisplayIndex(activeFlavourIndex);

        requestAnimationFrame(() => {
          // Split and rise in new flavour name
          flavourSplitRef.current?.revert();
          if (flavourNameRef.current) {
            flavourSplitRef.current = SplitText.create(flavourNameRef.current, {
              type: 'chars',
              mask: 'chars',
            });
            gsap.fromTo(
              flavourSplitRef.current.chars,
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: 0.56,
                stagger: 0.024,
                ease: 'expo.out',
              }
            );
          }

          // Rotate new cake in
          const startRot = currentRot - 75;
          gsap.fromTo(
            cakeWheelRef.current,
            { rotation: startRot, scale: 0.8, opacity: 0 },
            {
              rotation: startRot + 75,
              scale: 1,
              opacity: 1,
              duration: 0.54,
              ease: 'expo.out',
              onComplete: () => {
                spinTweenRef.current?.invalidate().restart();
              },
            }
          );
        });
      },
    });
  }, [activeFlavourIndex, displayIndex, reducedMotion]);

  const requestSwitch = (nextIndex, fromUser = true) => {
    if (isLockedRef.current) return;
    if (fromUser) {
      autoplayPausedByInteractionRef.current = true;
    }
    const normalized = (nextIndex + flavours.length) % flavours.length;
    if (normalized === activeFlavourIndex) return;
    onSelectFlavour(normalized);
  };

  // Autoplay every 7s until first user interaction or while pointer is over hero
  useEffect(() => {
    if (reducedMotion) return undefined;
    const id = window.setInterval(() => {
      if (
        autoplayPausedByInteractionRef.current ||
        pointerOverHeroRef.current ||
        isLockedRef.current
      ) {
        return;
      }
      requestSwitch(activeFlavourIndex + 1, false);
    }, 7000);
    return () => window.clearInterval(id);
  }, [activeFlavourIndex, reducedMotion]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        requestSwitch(activeFlavourIndex + 1, true);
      } else if (e.key === 'ArrowLeft') {
        requestSwitch(activeFlavourIndex - 1, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeFlavourIndex]);

  // Touch / pointer swipe on hero visual
  const handlePointerDown = (e) => {
    swipeStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartXRef.current === null) return;
    const dx = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(dx) > 42) {
      requestSwitch(dx < 0 ? activeFlavourIndex + 1 : activeFlavourIndex - 1, true);
    }
  };

  return (
    <section
      id="top"
      ref={heroLayerRef}
      className="hero-curtain-layer"
      aria-label="Featured handmade tortes"
      onPointerEnter={() => {
        pointerOverHeroRef.current = true;
      }}
      onPointerLeave={() => {
        pointerOverHeroRef.current = false;
      }}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-wordmark-row">
            <CakeLogo />
            <span>Zawadi Cakes · Nairobi, Kenya</span>
          </div>

          <h1 ref={headlineRef} className="hero-headline">
            Handmade tortes, <br />
            <span className="hero-headline-em">baked like a gift</span> every morning.
          </h1>

          <div className="hero-flavour-wrap">
            <h2 ref={flavourNameRef} className="hero-flavour-name">
              {currentFlavour.name}
            </h2>
          </div>

          <p className="hero-swahili">{currentFlavour.swahiliName}</p>

          <p className="hero-description">{currentFlavour.description}</p>

          <div className="hero-price-row">
            <span className="hero-price tabular">{formatKSh(currentFlavour.price)}</span>
            <span className="hero-price-meta">8-inch whole torte · 12–15 slices</span>
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                onAddToCart({
                  id: `hero-${currentFlavour.id}`,
                  name: `${currentFlavour.name} Torte (${currentFlavour.swahiliName})`,
                  price: currentFlavour.price,
                  image: currentFlavour.image640,
                })
              }
            >
              Add to cart
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() =>
                onOrderNow({
                  id: `hero-${currentFlavour.id}`,
                  name: `${currentFlavour.name} Torte (${currentFlavour.swahiliName})`,
                  price: currentFlavour.price,
                  image: currentFlavour.image640,
                })
              }
            >
              Order now
            </button>
          </div>
        </div>

        <div
          ref={heroStageRef}
          className="hero-visual-col"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div className="hero-blob-stage">
            <svg className="hero-blobs-svg" viewBox="0 0 600 600" aria-hidden="true">
              <path ref={blob2Ref} className="hero-blob-secondary" d={BLOB_DROP_PATH} />
              <path ref={blob1Ref} className="hero-blob-primary" d={BLOB_DROP_PATH} />
            </svg>

            <div ref={cakeSlotRef} className="hero-cake-slot">
              <div ref={cakeWheelRef} className="hero-cake-wheel">
                <img
                  ref={cakeImgRef}
                  className="hero-cake-img"
                  src={currentFlavour.image}
                  srcSet={`${currentFlavour.image640} 640w, ${currentFlavour.image} 1000w`}
                  sizes="(max-width: 959px) 72vw, 38vw"
                  alt={`${currentFlavour.name} torte (${currentFlavour.swahiliName})`}
                  width="1000"
                  height="1000"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hero-switcher-bar" role="region" aria-label="Choose a cake flavour">
          <div className="switcher-thumbs">
            {flavours.map((flavour, idx) => {
              const shouldLoadImg = idx === 0 || thumbsPreloaded;
              const isSelected = idx === activeFlavourIndex;
              return (
                <button
                  key={flavour.id}
                  type="button"
                  disabled={isLocked}
                  aria-pressed={isSelected}
                  className={`switcher-thumb-btn${isSelected ? ' is-active' : ''}`}
                  onClick={() => requestSwitch(idx, true)}
                >
                  <span
                    className="switcher-thumb-media"
                    style={{ backgroundColor: flavour.tint2 }}
                  >
                    {shouldLoadImg && (
                      <img
                        src={flavour.image640}
                        alt=""
                        width="32"
                        height="32"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </span>
                  <span className="switcher-thumb-label">{flavour.name}</span>
                </button>
              );
            })}
          </div>

          <div className="switcher-arrows">
            <button
              type="button"
              className="icon-arrow-btn"
              disabled={isLocked}
              aria-label="Previous flavour"
              onClick={() => requestSwitch(activeFlavourIndex - 1, true)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-arrow-btn"
              disabled={isLocked}
              aria-label="Next flavour"
              onClick={() => requestSwitch(activeFlavourIndex + 1, true)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
