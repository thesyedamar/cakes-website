import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { galleryItems } from '../data.js';

export default function GallerySection({ reducedMotion }) {
  const sectionRef = useRef(null);
  const colRefs = useRef([]);

  // Chunk into 4 vertical columns for the curved tilted reel
  const columns = [0, 1, 2, 3].map((colIdx) =>
    galleryItems.filter((_, itemIdx) => itemIdx % 4 === colIdx)
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;
    const ctx = gsap.context(() => {
      colRefs.current.forEach((col, i) => {
        if (!col) return;
        const offset = i % 2 === 0 ? -24 : 24;
        gsap.fromTo(
          col,
          { y: -offset },
          {
            y: offset,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="section-band section-berry"
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">From Nairobi tables</p>
            <h2 id="gallery-heading" className="section-title">
              Recent bakes &amp; <span className="section-title-accent">celebrations</span>
            </h2>
          </div>
          <p className="section-lead" style={{ margin: 0, maxWidth: '40ch' }}>
            Real parties across Karen, Kilimani, and Westlands alongside studio cut-outs of our six
            flavours.
          </p>
        </div>

        <div className="gallery-stage">
          <div className="gallery-tilted-reel">
            {columns.map((colItems, colIdx) => (
              <div
                key={colIdx}
                ref={(el) => {
                  colRefs.current[colIdx] = el;
                }}
                className="gallery-column"
              >
                {colItems.map((tile) => {
                  const isCutout = tile.type === 'cutout';
                  return (
                    <figure
                      key={tile.id}
                      className={`gallery-tile${isCutout ? ' is-cutout' : ''}`}
                      style={{
                        margin: 0,
                        backgroundColor: isCutout ? tile.tint : '#ffffff',
                      }}
                    >
                      <img
                        src={tile.image640}
                        srcSet={`${tile.image640} 640w, ${tile.image} 1000w`}
                        sizes="(max-width: 760px) 44vw, 24vw"
                        alt={tile.label}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <figcaption className="gallery-tile-caption">{tile.label}</figcaption>
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
