import { useEffect, useState } from 'react'
import { PHONE_TEL, WHATSAPP_URL, SOCIAL_LINK_PROPS } from '../constants'
import { markCtaInteraction } from '../utils/ctaInteraction'
import { trackLinkClick } from '../utils/tracking'

export function StickyMobileCTA() {
  const [bookingVisible, setBookingVisible] = useState(false)
  useEffect(() => {
    const form = document.querySelector('.booking-form')
    if (!form) return
    const observer = new IntersectionObserver(([entry]) => setBookingVisible(entry.isIntersecting), {
      rootMargin: '-70px 0px -60px',
    })
    observer.observe(form)
    return () => observer.disconnect()
  }, [])

  if (bookingVisible) return null

  return (
    <div
      className="sticky-mobile-cta fixed right-0 bottom-0 left-0 z-50 border-t border-white/10 bg-charcoal/95 backdrop-blur-md print:hidden md:hidden"
      role="region"
      aria-label="Quick contact actions"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="grid min-h-[54px] grid-cols-2 gap-px bg-white/10">
        <a
          href={PHONE_TEL}
          onClick={() => {
            markCtaInteraction()
            trackLinkClick(PHONE_TEL, { source: 'sticky-call' })
          }}
          className="flex min-h-[54px] items-center justify-center bg-pink text-sm font-semibold tracking-widest text-white uppercase transition-colors hover:bg-pink-light focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-light"
        >
          Call
        </a>
        <a
          href={WHATSAPP_URL}
          {...SOCIAL_LINK_PROPS}
          onClick={() => trackLinkClick(WHATSAPP_URL, { source: 'mobile-chat' })}
          className="flex min-h-[54px] items-center justify-center bg-blue text-sm font-semibold tracking-widest text-charcoal uppercase transition-colors hover:bg-blue-light focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-light"
        >
          WhatsApp
        </a>
      </div>
    </div>
  )
}
