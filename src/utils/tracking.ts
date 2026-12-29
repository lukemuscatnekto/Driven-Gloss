import { hasAdvertising, hasAnalytics } from '../constants/analytics'
import { isPaint, SERVICES } from '../pricing'
import { REWARDS_URL } from '../constants'
import { GOOGLE_REVIEWS_URL, WRITE_REVIEW_URL } from '../reviews'

// Only use fixed labels from the UI or the service catalogue. Never pass a URL or form data.
function event(name: string, label = 'site') {
  if (hasAnalytics()) window.gtag?.('event', name, { event_label: label })
  if (hasAdvertising()) window.fbq?.('trackCustom', name, { event_label: label })
}

export function trackQuoteFormSubmit(id: string) {
  if (SERVICES.some((s) => s.id === id)) event('quote_handoff', id)
}

export function trackLinkClick(href: string, options?: { heroCta?: boolean; source?: string }) {
  const label = options?.source
  if (href.startsWith('tel:')) event('call_click', label)
  else if (href.includes('instagram.com')) event('instagram_click', label)
  else if (href.includes('facebook.com')) event('facebook_click', label)
  else if (href.startsWith('https://wa.me/')) event('whatsapp_click', label)
}

// One delegated path for quotation selections and partner links.
export function trackSelection(e: MouseEvent) {
  const href = e.target instanceof Element ? e.target.closest('a')?.getAttribute('href') : null
  if (!href) return
  if (href === REWARDS_URL) return event('rewards_click')
  if (href === GOOGLE_REVIEWS_URL || href === WRITE_REVIEW_URL)
    return event('google_review_click', href === WRITE_REVIEW_URL ? 'write' : 'read')
  const id = href.match(/^\/?#book(?:-([a-z0-9-]+))?$/)?.[1]
  if (href === '#book' || href === '/#book') event('quote_start')
  if (!id) return
  if (id === 'mobile' || id === 'garage') event('appointment_preference', id)
  else if (SERVICES.some((s) => s.id === id))
    event(isPaint(id) || id === 'sealant' ? 'premium_quote_start' : 'service_quote_start', id)
}
