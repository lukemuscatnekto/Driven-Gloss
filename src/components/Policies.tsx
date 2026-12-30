import { PHONE_DISPLAY_INTL, PHONE_TEL, CANCELLATION, PRICE_NOTE, RAIN } from '../constants'
import { PreferencesButton } from './CookieConsent'
import { trackLinkClick } from '../utils/tracking'

export function Policies() {
  return (
    <article className="block-section guide policies">
      <div className="page-container">
        <p className="stage">Draft for review</p>
        <h1>Privacy &amp; service policies</h1>
        <h2 id="privacy">Privacy policy</h2>
        <p>
          DrivenGloss Detailing uses the details you share to answer enquiries, assess your vehicle, quote and
          arrange appointments. For questions or to ask about accessing, correcting or deleting your
          information, call{' '}
          <a href={PHONE_TEL} onClick={() => trackLinkClick(PHONE_TEL, { source: 'privacy' })}>
            {PHONE_DISPLAY_INTL}
          </a>
          .
        </p>
        <p>
          The estimate runs in your browser. Continuing to WhatsApp opens a link containing your selections
          and any details you typed, which WhatsApp receives to prepare a draft. The link may remain in your
          browser history. The message reaches us only if you send it. Use a locality rather than a full
          address, and avoid sending sensitive details or identifiable bystanders in photos.
        </p>
        <p>
          Vercel hosts this website and may process technical request information such as IP addresses.
          Following links to WhatsApp, Instagram, Facebook, Google or Stampet opens an external service
          subject to its own privacy practices. Stampet handles rewards registration. Google publishes reviews
          under your Google profile.
        </p>
        <h2 id="cookies">Cookie policy</h2>
        <p>
          We use local storage to remember your preferences until you change them or clear site data. Optional
          tracking starts only with your permission. You can decline both purposes and still request a quote.
        </p>
        <p>
          Google Analytics uses identifiers such as _ga to measure page visits and interactions. Meta Pixel
          uses identifiers such as _fbp to measure advertising performance. These providers may receive
          browser, device and page information. Our custom events use page actions and service labels,
          excluding your contact details and WhatsApp draft.
        </p>
        <p>
          Changing your choice affects future tracking in this browser. You can also clear saved cookies in
          your browser settings.
        </p>
        <PreferencesButton />
        <h2 id="terms">Terms &amp; conditions</h2>
        <p>
          {PRICE_NOTE} Service durations are estimates. We inspect paint before recommending a correction
          stage. Results depend on the surface and its condition.
        </p>
        <h2 id="appointments">Bookings &amp; cancellations</h2>
        <p>
          A quote request leaves your date and time unreserved. We confirm arrangements individually on
          WhatsApp. Contact us there to change an appointment.
        </p>
        <p>{RAIN}</p>
        <p>{CANCELLATION}</p>
        <a className="inline-link" href="/#contact">
          Contact DrivenGloss →
        </a>
      </div>
    </article>
  )
}
