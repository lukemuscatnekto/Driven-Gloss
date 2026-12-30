import { INDOOR, RAIN, WATER, TIMES, CANCELLATION, PRICE_NOTE, WORKSPACE } from '../constants'
import { SectionLabel } from './SectionLabel'

const questions = [
  [
    'Do you cover all of Malta?',
    'Yes. We’re based in Mosta and travel throughout Malta. Tell us your town when requesting a quote.',
  ],
  [
    'Where is your detailing garage?',
    INDOOR
      ? 'Our indoor detailing garage is in Mosta, Malta. We share directions with you when we agree an indoor appointment.'
      : 'Mosta is our base for products and equipment. We come to you across Malta.',
  ],
  [
    'Can you come to my home or workplace?',
    'Yes. We can work at a suitable private location where you have permission for us to detail the car. Tell us about parking and access.',
  ],
  ['Do I need to provide water or electricity?', WATER],
  ['What happens if it rains?', RAIN],
  [
    'How much does car detailing cost?',
    'Mini starts at €35, Full at €55 and Deep at €90. Stage 1 paint enhancement starts at €240. ' +
      PRICE_NOTE,
  ],
  [
    'What’s the difference between Mini, Full and Deep Detail?',
    'Mini covers regular upkeep inside and out. Full adds more thorough interior work and spray wax. Deep includes shampooing, steam cleaning and exterior decontamination.',
  ],
  ['How long does detailing take?', TIMES],
  [
    'How do Stage 1 and Stage 2 differ?',
    'Stage 1 uses a single polish to improve clarity. Stage 2 cuts back more noticeable defects before refining the finish. We inspect your paint to recommend a stage.',
  ],
  [
    'Will polishing remove every scratch?',
    'No. Some marks are too deep to remove safely by polishing. We’ll explain what improvement is realistic after inspection.',
  ],
  [
    'Is clay-bar treatment included in polishing?',
    'Yes. Clay-bar preparation is essential and included in Stage 1 from €240. Stage 2 includes chemical and mechanical decontamination.',
  ],
  [
    'What is ceramic sealant protection?',
    'It adds a glossy, water-repellent layer that helps make routine cleaning easier. Ask which finish suits your paint after polishing.',
  ],
  ['Can I request an indoor appointment?', WORKSPACE],
  [
    'How do I request a quote?',
    'Choose your service and enter your vehicle and locality in the quote form. Continue to WhatsApp to check your message and add photos. Send it when ready. We confirm all prices and appointments personally.',
  ],
  ['How do I cancel or reschedule?', CANCELLATION],
  [
    'How does DrivenGloss Rewards work?',
    'Join through Stampet with your email and save your digital card. Collect five stamps for €15 off your next detail.',
  ],
]

export function Questions({ items }: { items: string[][] }) {
  return (
    <div className="questions">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export function FAQ() {
  return (
    <section id="faq" className="block-section">
      <div className="page-container split faq">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="section-heading">Before we arrive</h2>
          <a href="#book-advice" className="inline-link">
            Ask us to recommend a service →
          </a>
        </div>
        <Questions items={questions} />
      </div>
    </section>
  )
}
