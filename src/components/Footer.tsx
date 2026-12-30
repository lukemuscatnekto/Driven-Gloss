import { PHONE_TEL, PHONE_DISPLAY_INTL } from '../constants'
import { guides } from '../guides'
import { Logo } from './Logo'
import { SocialIconRow } from './SocialIcons'
import { PreferencesButton } from './CookieConsent'
import { trackLinkClick } from '../utils/tracking'

export function Footer() {
  return (
    <footer className="site-end">
      <div className="page-container">
        <div className="foot-columns">
          <div>
            <Logo variant="nav" />
            <p>We Come To You. You Drive The Gloss.</p>
            <a href={PHONE_TEL} onClick={() => trackLinkClick(PHONE_TEL, { source: 'footer' })}>
              {PHONE_DISPLAY_INTL}
            </a>
            <SocialIconRow />
          </div>
          <nav aria-label="Service guides">
            {guides.map((g) => (
              <a key={g.slug} href={'/' + g.slug + '/'}>
                {g.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Policies">
            <a href="/policies/#privacy">Privacy policy</a>
            <a href="/policies/#cookies">Cookie policy</a>
            <PreferencesButton />
            <a href="/policies/#terms">Terms &amp; conditions</a>
            <a href="/policies/#appointments">Bookings &amp; cancellations</a>
          </nav>
        </div>
        <div className="row-head">
          <p>© {new Date().getFullYear()} DrivenGloss Detailing · Malta</p>
          <a href="https://form-and-signal.vercel.app/" rel="noopener noreferrer" target="_blank">
            Design by Form &amp; Signal
          </a>
          <a href="#root">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
