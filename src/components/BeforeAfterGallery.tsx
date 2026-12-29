import { useState, useRef } from 'react'
import { CATEGORIES, type CompareItem, type Category } from '../gallery'
import { visibleGalleryItems } from '../content'
import { CompareSlider } from './CompareSlider'
import { CompareToggle } from './CompareToggle'
import { SectionLabel } from './SectionLabel'

function Compare({ item }: { item: CompareItem }) {
  return item.mode === 'toggle' ? <CompareToggle {...item} /> : <CompareSlider {...item} />
}

export function Result({ item }: { item: CompareItem }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <figure>
      <Compare item={item} />
      <figcaption className="pair">
        <span>{item.title}</span>
        <button
          type="button"
          className="inline-link"
          aria-label={'Enlarge ' + item.title}
          onClick={() => dialog.current?.showModal()}
        >
          Enlarge ↗
        </button>
      </figcaption>
      <dialog
        aria-label={item.title}
        ref={dialog}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div className="pair">
          <b>{item.title}</b>
          <button type="button" className="inline-link" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        <Compare item={item} />
      </dialog>
    </figure>
  )
}

export function BeforeAfterGallery() {
  const [active, setActive] = useState<Category>('All Results')
  const items = visibleGalleryItems.filter(
    (item) => active === 'All Results' || item.categories.includes(active),
  )
  return (
    <section className="block-section" id="results">
      <div className="page-container">
        <SectionLabel>Our work</SectionLabel>
        <h2 className="section-heading">Before &amp; after</h2>
        <p className="lead">Drag the divider or tap the labels to compare the original photos.</p>
        <div className="filters" role="group" aria-label="Filter results">
          {CATEGORIES.map((name) => (
            <button key={name} onClick={() => setActive(name)} aria-pressed={name === active}>
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {items.length ? (
            <div className="thirds">
              {items.map((item) => (
                <Result key={item.id} item={item} />
              ))}
              {active === 'All Results' && (
                <div className="gallery-contact">
                  <SectionLabel>Your car</SectionLabel>
                  <h3>What would you like to improve?</h3>
                  <p className="lead">
                    Send us a photo on WhatsApp. We’ll help you choose the right treatment.
                  </p>
                  <a className="inline-link" href="#book-advice">
                    Ask for advice →
                  </a>
                </div>
              )}
            </div>
          ) : (
            <p className="fine">
              No {active.toLowerCase()} photos published yet.{' '}
              <a className="inline-link" href={active === 'Paint Protection' ? '#sealant' : '#paint'}>
                Explore the service →
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
