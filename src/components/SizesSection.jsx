import { formatKSh, sizes } from '../data.js';

export default function SizesSection({ onAddToCart }) {
  return (
    <section
      id="sizes"
      className="section-band section-lemon"
      aria-labelledby="sizes-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">Sizes &amp; servings</p>
            <h2 id="sizes-heading" className="section-title">
              Pick the <span className="section-title-accent">right table size</span>
            </h2>
          </div>
          <p className="section-lead" style={{ margin: 0, maxWidth: '40ch' }}>
            Every size is available in any of our six signature flavours. Tiered cakes allow a
            different flavour on each tier.
          </p>
        </div>

        <div className="sizes-grid">
          {sizes.map((size) => {
            const isRound = size.image.includes('cake-lemon') || size.image.includes('cake-strawberry') || size.image.includes('cake-mango');
            return (
              <article key={size.id} className="size-card">
                <div className="size-card-photo">
                  <img
                    className={isRound ? 'is-round' : undefined}
                    src={size.image640}
                    srcSet={`${size.image640} 640w, ${size.image} 1000w`}
                    sizes="(max-width: 760px) 88vw, 260px"
                    alt={size.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="size-badge-num tabular">{size.size}</div>
                <h3 className="size-title">{size.title}</h3>
                <div className="size-meta tabular">
                  <span>{size.servings}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{size.weight}</span>
                </div>
                <p className="size-note">{size.note}</p>

                <div className="size-foot">
                  <span className="size-price tabular">{formatKSh(size.price)}</span>
                  <button
                    type="button"
                    className="btn-lemon-add"
                    onClick={() =>
                      onAddToCart({
                        id: size.id,
                        name: size.title,
                        price: size.price,
                        image: size.image640,
                      })
                    }
                  >
                    Add size
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
