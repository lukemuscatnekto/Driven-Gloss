import { guides } from '../guides'
import { visibleGalleryItems } from '../content'
import { PRICE_NOTE } from '../constants'
import { Result } from './BeforeAfterGallery'
import { Questions } from './FAQ'

export function Guide({ guide }: { guide: (typeof guides)[number] }) {
  const item = visibleGalleryItems.find((item) => item.id === guide.photo)
  const premium = ['stage-1', 'stage-2', 'sealant'].includes(guide.service)
  return (
    <article className="block-section guide">
      <div className="page-container">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="/#services">Services</a> / {guide.label}
        </nav>
        <div className="split">
          <div>
            <h1>{guide.title}</h1>
            <p className="stage">{guide.price}</p>
            <p>{guide.intro}</p>
            <a className="action" href={'/#book-' + guide.service}>
              Get a WhatsApp quote →
            </a>
            <p className="fine">{PRICE_NOTE}</p>
            <h2>{guide.heading}</h2>
            <p>{guide.advice}</p>
            <a className="inline-link" href={premium ? '/#paint' : '/#pricing'}>
              Compare services and prices →
            </a>
          </div>
          <div>
            {item && <Result item={item} />}
            {premium && (
              <p className="fine">
                This example shows our exterior cleaning work. No polishing or sealant result is claimed for
                this car.
              </p>
            )}
            <a className="inline-link" href="/#results">
              See more customer vehicles ↗
            </a>
          </div>
        </div>
        <h2>Common questions</h2>
        <Questions items={guide.questions} />
        <h2>Related services</h2>
        <div className="flex flex-wrap gap-x-6">
          {guides
            .filter((g) => guide.related.includes(g.slug))
            .map((g) => (
              <a className="inline-link" key={g.slug} href={'/' + g.slug + '/'}>
                {g.label} ↗
              </a>
            ))}
        </div>
      </div>
    </article>
  )
}
