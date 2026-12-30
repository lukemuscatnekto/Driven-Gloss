export const PHONE_DISPLAY_INTL = '+356 7944 0999'
export const PHONE_TEL = 'tel:+35679440999'
export const INSTAGRAM_HANDLE = '@drivengloss.detailing'
export const INSTAGRAM_URL = 'https://www.instagram.com/drivengloss.detailing/'
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61563137240263'
export const SITE_URL = 'https://www.drivengloss.com'
export const SERVICE_AREA = 'Malta'
export const REWARDS_URL = 'https://stampet.com/join-program/117b4cf4-29a3-4d45-bca9-3e3929472d46'
export const WHATSAPP_BASE_URL = 'https://wa.me/35679440999'
export const WHATSAPP_URL =
  WHATSAPP_BASE_URL +
  '?text=' +
  encodeURIComponent(
    'Hi DrivenGloss! I’d like a detailing quote in Malta. Could you help me choose a service?',
  )
export const SOCIAL_LINK_PROPS = { target: '_blank' as const, rel: 'noopener noreferrer' }
export const LOGO_NAV_PATH = '/assets/driven-gloss-logo-nav.webp'
export const LOGO_FOOTER_PATH = '/assets/driven-gloss-logo-footer.webp'
export const HERO_IMAGE_PATH = '/assets/hero-main-v2.webp'
export const FAVICON_PATH = '/assets/driven-gloss-icon-192.png'
export const OG_IMAGE_PATH = HERO_IMAGE_PATH

// Set the weather notice to active when needed.
export const INDOOR = true
export const WEATHER = {
  active: false,
  text: 'Rain may interrupt outdoor work. Ask us about an indoor appointment before travelling.',
}
export const WORKSPACE = INDOOR
  ? 'Polishing and paint correction need a suitable indoor space. Request our Mosta garage by appointment or ask us to assess your own garage.'
  : 'Polishing and paint correction need a suitable indoor space. Ask us to assess your garage before arranging a visit.'
export const PRICE_NOTE =
  'Starting prices vary with vehicle size, condition, location and any additional requirements. We’ll confirm your final quote on WhatsApp.'

export const RAIN =
  'If it rains, we can work in your garage, use our equipped Mosta garage or reschedule at no additional cost, subject to availability.'
export const CANCELLATION =
  'Please give us at least 24 hours’ notice to cancel or reschedule. Repeated last-minute cancellations or missed appointments may mean we ask for a deposit on future bookings.'
export const WATER =
  'Our mobile van carries its own water and power supply. We just need suitable working space around your vehicle.'
export const TIMES =
  'Allow 1–1.5 hours for Mini Detail, 2–3 hours for Full Detail, 4–5 hours for Deep Detail and 1–2 hours for headlight restoration. Stage 1 takes around 6–8 hours and Stage 2 takes 1–2 days. Times vary with vehicle size and condition.'
