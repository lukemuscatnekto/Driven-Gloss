import { INDOOR, WEATHER, WORKSPACE } from '../constants'
import { guides } from '../guides'
import { AnimateIn } from './AnimateIn'
import { SectionLabel } from './SectionLabel'

export function Services() {
  return (
    <section className="block-section tint" id="services">
      <div className="page-container">
        <AnimateIn>
          <SectionLabel>Car detailing services</SectionLabel>
          <h2 className="section-heading">Where would you like your detail?</h2>
        </AnimateIn>
        {WEATHER.active && <p className="notice">{WEATHER.text}</p>}
        <div className="split locations">
          <article>
            <h3>We come to you</h3>
            <p>
              Keep your day moving. We bring our own water, power and professional equipment to your home,
              workplace or another suitable private space anywhere in Malta.
            </p>
            <a className="inline-link" href="#book-mobile">
              Request a mobile appointment →
            </a>
          </article>
          <article>
            <h3>{INDOOR ? 'Visit our Mosta garage' : 'Indoor paint care'}</h3>
            <p>
              {INDOOR
                ? 'Choose a controlled indoor space for polishing, protection or a detail on a rainy day. Visits are by appointment only.'
                : WORKSPACE}
            </p>
            <a className="inline-link" href={INDOOR ? '#book-garage' : '#paint'}>
              {INDOOR ? 'Request a garage appointment →' : 'Explore paint care →'}
            </a>
          </article>
        </div>
        <div className="row-head" id="all-services">
          <h3>Explore our services</h3>
          <a href="#pricing" className="inline-link">
            View prices ↓
          </a>
        </div>
        <div className="service-grid">
          {guides.map((guide, i) => (
            <a key={guide.slug} href={'/' + guide.slug + '/'}>
              <span>0{i + 1}</span>
              {guide.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
