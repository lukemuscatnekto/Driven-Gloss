export const GA_MEASUREMENT_ID = 'G-N8XL6MSWGS'
export const META_PIXEL_ID = '1350084887218581'
export const CONSENT_STORAGE_KEY = 'driven-gloss-cookie-consent-v2'
export const choices = ['none', 'analytics', 'advertising', 'both'] as const
export type Choice = (typeof choices)[number]

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    _fbq?: (...args: unknown[]) => void
  }
}

export function readConsent(): Choice | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY) as Choice
    return choices.includes(value) ? value : null
  } catch {
    return null
  }
}

const allowGA = (choice: Choice | null) => choice === 'analytics' || choice === 'both'
const allowPixel = (choice: Choice | null) => choice === 'advertising' || choice === 'both'
export const hasAnalytics = () => allowGA(readConsent())
export const hasAdvertising = () => allowPixel(readConsent())

function removeCookies(pattern: RegExp) {
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim()
    if (!pattern.test(name)) continue
    for (const suffix of ['', ';domain=' + location.hostname, ';domain=.drivengloss.com']) {
      document.cookie = name + '=;max-age=0;path=/' + suffix
    }
  }
}

export function syncAnalytics(choice: Choice | null) {
  // Don't mix preview traffic with customer events.
  if (location.hostname !== 'www.drivengloss.com') return
  const ga = allowGA(choice)
  const meta = allowPixel(choice)
  Object.assign(window, { ['ga-disable-' + GA_MEASUREMENT_ID]: !ga })
  if (!ga) {
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
    removeCookies(/^_ga($|_)|^_gid$/)
  }
  if (!meta) {
    window.fbq?.('consent', 'revoke')
    removeCookies(/^_fb[pc]$/)
  }
  if (ga && readConsent() === choice) {
    if (!window.gtag) {
      window.dataLayer = []
      window.gtag = function gtag() {
        // Google tag expects the original arguments object on the data layer.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments)
      }
      window.gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
      window.gtag('js', new Date())
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_location: location.origin + location.pathname,
        page_referrer: document.referrer.split(/[?#]/)[0],
        allow_google_signals: false,
      })
      const script = document.createElement('script')
      script.async = true
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID
      document.head.appendChild(script)
    } else window.gtag('consent', 'update', { analytics_storage: 'granted' })
  }
  if (meta && readConsent() === choice) {
    if (!window.fbq) {
      const boot = document.createElement('script')
      boot.textContent = `
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
        t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('set','autoConfig',false,'${META_PIXEL_ID}');
        fbq('init','${META_PIXEL_ID}');
        fbq('track','PageView');
      `
      document.head.appendChild(boot)
    } else window.fbq('consent', 'grant')
  }
}
