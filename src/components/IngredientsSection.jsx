import { flavours } from '../data.js';

export default function IngredientsSection({ activeFlavourIndex, onSelectFlavour }) {
  const activeFlavour = flavours[activeFlavourIndex];

  return (
    <section
      id="ingredients"
      className="section-band section-ingredients"
      aria-labelledby="ingredients-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-eyebrow">
              Flavours &amp; ingredients · Currently showcasing {activeFlavour.name}
            </p>
            <h2 id="ingredients-heading" className="section-title">
              Every layer, <span className="section-title-accent">traced to the farm</span>
            </h2>
          </div>
          <p className="section-lead" style={{ margin: 0, maxWidth: '42ch' }}>
            From Limuru strawberry fields to Kilifi mango groves — see what builds each of our six
            signature tortes.
          </p>
        </div>

        <div className="ingredients-grid">
          {flavours.map((flavour, idx) => {
            const isCurrent = idx === activeFlavourIndex;
            return (
              <article
                key={flavour.id}
                className={`ingredient-card${isCurrent ? ' is-current-flavour' : ''}`}
              >
                <div className="ingredient-head">
                  <div
                    className="ingredient-thumb"
                    style={{ backgroundColor: flavour.tint2 }}
                  >
                    <img
                      src={flavour.image640}
                      alt={`${flavour.name} torte`}
                      width="68"
                      height="68"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="ingredient-name">{flavour.name}</h3>
                    <p className="ingredient-swahili">{flavour.swahiliName}</p>
                  </div>
                </div>

                <dl className="ingredient-list">
                  <div className="ingredient-row">
                    <dt>Crust &amp; sponge</dt>
                    <dd>{flavour.ingredients.crust}</dd>
                  </div>
                  <div className="ingredient-row">
                    <dt>Cream &amp; mousse</dt>
                    <dd>{flavour.ingredients.cream}</dd>
                  </div>
                  <div className="ingredient-row">
                    <dt>Fruit &amp; finish</dt>
                    <dd>{flavour.ingredients.fruit}</dd>
                  </div>
                  <div className="ingredient-row">
                    <dt>Where it comes from</dt>
                    <dd>{flavour.ingredients.origin}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="ingredient-select-btn"
                  onClick={() => onSelectFlavour(idx)}
                >
                  {isCurrent ? 'Active palette' : `Preview ${flavour.name}`}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
