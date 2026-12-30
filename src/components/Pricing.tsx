import { PRICE_NOTE, WORKSPACE } from '../constants'
import { EXTRA_SERVICES, PRICING_PACKAGES, PAINT } from '../pricing'
import { SectionLabel } from './SectionLabel'
import { AnimateIn } from './AnimateIn'

function Features({ items }: { items: string[] }) {
  return (
    <ul className="features">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  )
}

export function Pricing() {
  return (
    <>
      <section className="block-section" id="pricing">
        <div className="page-container">
          <AnimateIn>
            <SectionLabel>Packages &amp; prices</SectionLabel>
            <h2 className="section-heading">Choose your detail</h2>
          </AnimateIn>
          <div className="thirds">
            {PRICING_PACKAGES.map((item) => (
              <article className={'panel package' + (item.popular ? ' popular' : '')} key={item.id}>
                {item.popular && <span className="tag">Most popular</span>}
                <h3>{item.name}</h3>
                <p className="rate">
                  From <b>€{item.amount}</b>
                </p>
                <p className="duration">Allow {item.duration}</p>
                <p>{item.description}</p>
                <Features items={item.features} />
                <a
                  className={'action' + (item.popular ? '' : ' outline')}
                  href={'#book-' + item.id}
                  aria-label={item.name + ' WhatsApp quote'}
                >
                  WhatsApp quote →
                </a>
              </article>
            ))}
          </div>
          <p className="fine">{PRICE_NOTE} Times vary with vehicle size and condition.</p>
          <details className="extra-list">
            <summary>Extras &amp; individual treatments</summary>
            <div className="extras-grid">
              {EXTRA_SERVICES.map((extra) => (
                <a key={extra.id} className="pair" href={'#book-' + extra.id}>
                  <span>{extra.name}</span>
                  <b>{extra.price} ↗</b>
                </a>
              ))}
            </div>
            <p className="fine">
              Choose one treatment above or add several extras to your package in the quote form.
            </p>
          </details>
        </div>
      </section>
      <section id="paint" className="block-section paint">
        <div className="page-container">
          <AnimateIn>
            <SectionLabel>Premium paint care</SectionLabel>
            <h2 className="section-heading">
              Paint enhancement <span>&amp; correction</span>
            </h2>
            <p className="lead">
              Swirls in the sun, dull reflections or deeper marks? We inspect the paint before recommending a
              stage. Some scratches may be too deep to polish out safely.
            </p>
          </AnimateIn>
          <div className="split">
            {PAINT.map((item, i) => (
              <article className="panel package" key={item.id}>
                <p className="stage">Stage 0{i + 1}</p>
                <h3>{item.name.slice(8)}</h3>
                <p className="rate">
                  {item.amount ? (
                    <>
                      From <b>€{item.amount}</b>
                    </>
                  ) : (
                    'Price on quotation'
                  )}
                </p>
                <p className="duration">Allow {item.duration}</p>
                <p>{item.description}</p>
                {!i && (
                  <p className="notice">
                    Clay-bar preparation is essential and included in the €240 starting price.
                  </p>
                )}
                <details>
                  <summary>What’s involved</summary>
                  <Features items={item.features} />
                </details>
                <a className="inline-link" href={i ? '/paint-correction-malta/' : '/car-polishing-malta/'}>
                  Explore Stage {i + 1} ↗
                </a>
                <a className="action" href={'#book-' + item.id}>
                  Stage {i + 1} WhatsApp quote →
                </a>
              </article>
            ))}
          </div>
          <table>
            <caption>Which stage suits my paint?</caption>
            <thead>
              <tr>
                <th>Compare</th>
                <th>Stage 1</th>
                <th>Stage 2</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Best for</th>
                <td>Light swirls or dullness</td>
                <td>More pronounced defects</td>
              </tr>
              <tr>
                <th>Process</th>
                <td>One polishing stage</td>
                <td>Cut, then refine</td>
              </tr>
              <tr>
                <th>Price</th>
                <td>From €240</td>
                <td>After inspection</td>
              </tr>
            </tbody>
          </table>
          <p className="fine">{WORKSPACE}</p>
          <div className="sealant" id="sealant">
            <div>
              <SectionLabel>Protection</SectionLabel>
              <h3>Ceramic sealant</h3>
              <a className="inline-link" href="/ceramic-paint-protection-malta/">
                Compare protection options ↗
              </a>
            </div>
            <div>
              <p>
                A ceramic sealant adds gloss and a water-repellent layer that makes routine washing easier.
                Ask about applying it after polishing.
              </p>
              <p>
                The €20 ceramic spray is a separate add-on. A professional ceramic coating is a different
                treatment. We’ll agree the finish with you after inspection.
              </p>
              <a className="action outline" href="#book-sealant">
                Sealant WhatsApp quote →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
