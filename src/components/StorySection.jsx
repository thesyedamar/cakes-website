import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { story } from '../data.js';

const StorySection = forwardRef(function StorySection(
  { activeFlavour, storyTargetFrameRef, storyTargetImgRef, reducedMotion },
  ref
) {
  const statsContainerRef = useRef(null);
  const statNumberRefs = useRef([]);

  // Count up the three stats from 0 once when scrolled into view
  useEffect(() => {
    if (reducedMotion || !statsContainerRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      trigger: statsContainerRef.current,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        story.stats.forEach((stat, index) => {
          const el = statNumberRefs.current[index];
          if (!el) return;
          const counter = { val: 0 };
          gsap.to(counter, {
            val: stat.value,
            duration: 1.4,
            ease: 'expo.out',
            onUpdate: () => {
              el.textContent = `${stat.prefix}${Math.round(counter.val)}${stat.suffix}`;
            },
          });
        });
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  return (
    <section
      id="story"
      ref={ref}
      className="section-mango story-layer"
      aria-labelledby="story-heading"
    >
      <div className="container story-grid">
        <div className="story-media-cluster" data-story-item>
          <div className="story-kitchen-backdrop">
            <img
              src={story.image}
              srcSet={`${story.image640} 640w, ${story.image} 1200w`}
              sizes="(max-width: 959px) 92vw, 42vw"
              alt="Pastry chefs glazing mango and strawberry tortes inside the Zawadi Cakes Kilimani kitchen"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </div>

          <div
            ref={storyTargetFrameRef}
            className="story-cake-target-frame"
            aria-label={`Landed ${activeFlavour.name} torte showcase`}
          >
            <div className="story-cake-target-inner">
              <img
                ref={storyTargetImgRef}
                className="story-cake-target-img"
                src={activeFlavour.image}
                srcSet={`${activeFlavour.image640} 640w, ${activeFlavour.image} 1000w`}
                sizes="(max-width: 959px) 46vw, 290px"
                alt={`${activeFlavour.name} torte from Zawadi Cakes`}
                width="640"
                height="640"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        <div className="story-copy-col">
          <p className="section-eyebrow" data-story-item>
            {story.eyebrow}
          </p>
          <h2 id="story-heading" className="section-title" data-story-item>
            Baked at dawn in Kilimani,{' '}
            <span className="section-title-accent">wrapped like a gift.</span>
          </h2>
          <p className="section-lead" data-story-item>
            {story.lead}
          </p>

          <ul className="story-points">
            {story.points.map((point) => (
              <li key={point.title} className="story-point" data-story-item>
                <h3 className="story-point-title">{point.title}</h3>
                <p className="story-point-body">{point.body}</p>
              </li>
            ))}
          </ul>

          <div ref={statsContainerRef} className="story-stats" data-story-item>
            {story.stats.map((stat, idx) => (
              <div key={stat.label}>
                <span
                  ref={(el) => {
                    statNumberRefs.current[idx] = el;
                  }}
                  className="story-stat-num tabular"
                >
                  {reducedMotion ? `${stat.prefix}${stat.value}${stat.suffix}` : '0'}
                </span>
                <span className="story-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export default StorySection;
