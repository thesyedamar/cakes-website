import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { occasions } from '../data.js';

export default function OccasionsSection({ onSelectOccasion, reducedMotion }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const marqueeRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !trackRef.current) return undefined;

    const firstSeven = Array.from(trackRef.current.children).slice(0, occasions.length);
    const ctx = gsap.context(() => {
      gsap.set(firstSeven, { y: 48, opacity: 0 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(firstSeven, {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'expo.out',
            onComplete: () => {
              if (!trackRef.current) return;
              marqueeRef.current = gsap.to(trackRef.current, {
                xPercent: -50,
                duration: 38,
                repeat: -1,
                ease: 'none',
              });
            },
          });
        },
      });
    }, sectionRef);

    return () => {
      marqueeRef.current?.kill();
      ctx.revert();
    };
  }, [reducedMotion]);

  const cards = reducedMotion ? occasions : [...occasions, ...occasions];

  return (
    <section
      id="occasions"
      ref={sectionRef}
      className="section-band section-strawberry"
      aria-labelledby="occasions-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Every Kenyan gathering</p>
            <h2 id="occasions-heading" className="section-title">
              Cakes shaped for <span className="section-title-accent">your occasion</span>
            </h2>
          </div>
          <p className="section-lead" style={{ margin: 0, maxWidth: '38ch' }}>
            Tap any celebration below to filter our menu and find your size.
          </p>
        </div>
      </div>

      <div
        className="occasions-marquee-viewport"
        onMouseEnter={() => marqueeRef.current?.pause()}
        onMouseLeave={() => marqueeRef.current?.resume()}
        onFocus={() => marqueeRef.current?.pause()}
        onBlur={() => marqueeRef.current?.resume()}
      >
        <div ref={trackRef} className="occasions-marquee-track">
          {cards.map((occ, idx) => {
            const isDuplicate = idx >= occasions.length;
            return (
              <button
                key={`${occ.id}-${idx}`}
                type="button"
                className="occasion-card"
                aria-hidden={isDuplicate ? 'true' : undefined}
                tabIndex={isDuplicate ? -1 : 0}
                onClick={() => onSelectOccasion(occ.tab)}
              >
                <img
                  src={occ.image640}
                  srcSet={`${occ.image640} 640w, ${occ.image} 1000w`}
                  sizes="300px"
                  alt={`${occ.title} cake in Nairobi`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="occasion-card-scrim">
                  <span className="occasion-swahili">{occ.swahili}</span>
                  <h3 className="occasion-title">{occ.title}</h3>
                  <p className="occasion-caption">{occ.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
