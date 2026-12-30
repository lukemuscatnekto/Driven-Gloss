import { useState, useEffect, type FormEvent } from 'react'
import { INDOOR, PRICE_NOTE, WHATSAPP_BASE_URL, WHATSAPP_URL, WORKSPACE } from '../constants'
import { EXTRA_SERVICES, SERVICES, estimate, exclusion, isPaint } from '../pricing'
import { trackQuoteFormSubmit } from '../utils/tracking'
import { SectionLabel } from './SectionLabel'

const mobile = 'Mobile service'
const garage = 'Mosta garage'
const indoor = 'Mobile service at my garage'
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Malta' }).format(new Date())

export function QuoteForm() {
  const [service, setService] = useState('')
  const [extras, setExtras] = useState<string[]>([])
  const [seats, setSeats] = useState(1)
  const [appointment, setAppointment] = useState(mobile)
  const [minDate, setMinDate] = useState('')
  const paint = isPaint(service)
  const quote = estimate(service, extras, seats)
  const needsSeats = service === 'seat-shampoo' || extras.includes('seat-shampoo')

  function choose(id: string) {
    setService(id)
    setExtras((prev) => prev.filter((extra) => !exclusion(id, extra)))
  }

  useEffect(() => {
    function applyLink() {
      const hash = window.location.hash
      if (!hash.startsWith('#book-')) return
      const id = hash.slice(6)
      if (id === 'mobile' || (INDOOR && id === 'garage')) setAppointment(id === 'garage' ? garage : mobile)
      else if (SERVICES.some((s) => s.id === id)) choose(id)
      else return
      history.replaceState(null, '', '#book')
      document.getElementById('book')?.scrollIntoView()
      document.getElementById('quote-heading')?.focus({ preventScroll: true })
    }
    const init = window.requestAnimationFrame(() => {
      setMinDate(today())
      applyLink()
    })
    window.addEventListener('hashchange', applyLink)
    return () => {
      window.cancelAnimationFrame(init)
      window.removeEventListener('hashchange', applyLink)
    }
  }, [])

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const read = (id: string) =>
      form.querySelector<HTMLInputElement | HTMLTextAreaElement>('#' + id)!.value.trim()
    const date = read('date')
    const message = [
      'Hi DrivenGloss! 👋 I’d like to request a quotation.',
      read('customer') && 'Name: ' + read('customer'),
      'Vehicle: ' + read('vehicle') + ' (' + read('category') + ')',
      'Location in Malta: ' + read('location'),
      'Service: ' + quote.service,
      service === 'stage-1' && 'Clay-bar treatment included',
      quote.lines.length > 0 && 'Extras: ' + quote.lines.map((line) => line.name).join(', '),
      'Appointment: ' + (paint && appointment === mobile ? indoor : appointment),
      date && 'Preferred date: ' + date.split('-').reverse().join('/'),
      read('time') && 'Preferred time: ' + read('time'),
      read('notes') && 'Notes: ' + read('notes'),
      quote.base == null ? quote.price : 'Estimated starting price: ' + quote.price,
      'Could you please confirm the final price and your availability? Thank you!',
    ]
      .filter(Boolean)
      .join('\n')
    trackQuoteFormSubmit(service)
    window.location.assign(WHATSAPP_BASE_URL + '?text=' + encodeURIComponent(message))
  }

  return (
    <section className="block-section" id="book" aria-labelledby="quote-heading">
      <div className="page-container">
        <div aria-hidden="true" className="quote-targets">
          {[...SERVICES.map((item) => item.id), 'garage', 'mobile'].map((id) => (
            <span key={id} id={'book-' + id} />
          ))}
        </div>
        <SectionLabel>WhatsApp quotation</SectionLabel>
        <h2 className="section-heading" tabIndex={-1} id="quote-heading">
          Tell us about your car
        </h2>
        <p className="lead">
          Choose a service to see your starting price. Leave the date open if you’re flexible.
        </p>
        <form className="booking-form quote-grid" onSubmit={submit} autoComplete="on">
          <fieldset disabled={!minDate} className="fields">
            <legend className="sr-only">Service and vehicle details</legend>
            <label className="wide">
              Preferred service
              <select id="service" value={service} onChange={(e) => choose(e.target.value)} required>
                <option value="">Select a service</option>
                {SERVICES.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Vehicle make and model
              <input id="vehicle" placeholder="e.g. BMW 3 Series" maxLength={90} required pattern=".*\S.*" />
            </label>
            <label>
              Vehicle size
              <select id="category" required defaultValue="">
                <option value="">Choose category</option>
                {[
                  'Small car',
                  'Medium car',
                  'Large car / estate',
                  'SUV / 4×4',
                  'Van / MPV',
                  'Other / unsure',
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Location in Malta
              <input
                id="location"
                autoComplete="address-level2"
                placeholder="Town or locality"
                maxLength={90}
                required
                pattern=".*\S.*"
              />
            </label>
            <label>
              Appointment preference
              <select id="appointment" value={appointment} onChange={(e) => setAppointment(e.target.value)}>
                <option value={mobile}>{paint ? indoor : mobile}</option>
                {INDOOR && <option>{garage}</option>}
              </select>
            </label>
            {paint && <p className="wide notice">{WORKSPACE}</p>}
            <details className="wide add-ons">
              <summary>Optional extras ({extras.length})</summary>
              {EXTRA_SERVICES.map((extra) => {
                const reason = exclusion(service, extra.id)
                return (
                  <label key={extra.id}>
                    <input
                      type="checkbox"
                      value={extra.id}
                      checked={extras.includes(extra.id)}
                      disabled={Boolean(reason)}
                      onChange={(e) =>
                        setExtras(
                          e.target.checked ? [...extras, extra.id] : extras.filter((id) => id !== extra.id),
                        )
                      }
                    />
                    {extra.name}
                    <small>{reason || extra.price}</small>
                  </label>
                )
              })}
            </details>
            {needsSeats && (
              <label className="wide">
                Number of seats to shampoo
                <select id="seats" value={seats} onChange={(e) => setSeats(Number(e.target.value))}>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i}>{i + 1}</option>
                  ))}
                </select>
              </label>
            )}
            <label>
              Preferred date (optional)
              <input type="date" id="date" min={minDate} onFocus={() => setMinDate(today())} />
            </label>
            <label>
              Preferred time (optional)
              <input id="time" type="time" />
            </label>
            <label className="wide">
              Your name (optional)
              <input id="customer" autoComplete="given-name" maxLength={60} />
            </label>
            <label className="wide">
              Additional notes (optional)
              <textarea
                id="notes"
                rows={2}
                maxLength={500}
                placeholder="Areas of concern, access or parking details"
              />
            </label>
          </fieldset>
          <div className="panel estimate" aria-label="Quotation summary">
            <SectionLabel>Your estimate</SectionLabel>
            <div aria-live="polite" aria-atomic="true">
              <p className="pair">
                <span>{quote.service || 'Choose a service'}</span>
                <b>{quote.base != null && '€' + quote.base}</b>
              </p>
              {service === 'stage-1' && <p className="notice">Clay-bar treatment included</p>}
              {service === 'deep-detail' && (
                <p className="notice">Seat, carpet and mat shampooing included</p>
              )}
              {quote.lines.map((line) => (
                <p className="pair" key={line.name}>
                  <span>{line.name}</span>
                  <b>€{line.cost}</b>
                </p>
              ))}
              <p className="total">
                Estimated starting total<strong>{service ? quote.price : '—'}</strong>
              </p>
            </div>
            <p>{PRICE_NOTE}</p>
            <button type="submit" className="action" disabled={!minDate}>
              Continue to WhatsApp ↗
            </button>
            <p>
              Review your message and attach photos in WhatsApp. You choose when to send it. Your appointment
              is only confirmed when we agree it with you.
            </p>
            <a className="inline-link" href="/policies/#privacy">
              How we use your details
            </a>
          </div>
        </form>
        <noscript>
          <a href={WHATSAPP_URL}>Request a quote on WhatsApp</a>
        </noscript>
      </div>
    </section>
  )
}
