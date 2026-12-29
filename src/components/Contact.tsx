import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY_INTL,
  PHONE_TEL,
  SOCIAL_LINK_PROPS,
  WHATSAPP_URL,
} from '../constants'
import { trackLinkClick } from '../utils/tracking'
import { Button } from './Button'
import { PageContainer } from './PageContainer'
import { SectionLabel } from './SectionLabel'

export function Contact() {
  return (
    <section
      id="contact"
      className="section-padding-compact border-y border-white/10 bg-surface-secondary"
      aria-labelledby="contact-heading"
    >
      <PageContainer className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-12">
        <div>
          <SectionLabel>Contact DrivenGloss</SectionLabel>
          <h2 id="contact-heading" className="section-heading mt-3">
            Where can we meet you?
          </h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-white/75">
            We travel to homes and workplaces across Malta. Our Mosta garage is available by appointment.
            Share your locality and a photo of your car. We’ll confirm the price and arrange a time with you
            on WhatsApp.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 text-base text-blue-light">
            <a
              className="inline-flex min-h-11 items-center"
              href={PHONE_TEL}
              onClick={() => trackLinkClick(PHONE_TEL, { source: 'contact-call' })}
            >
              Call {PHONE_DISPLAY_INTL}
            </a>
            <a
              className="inline-flex min-h-11 items-center"
              href={INSTAGRAM_URL}
              {...SOCIAL_LINK_PROPS}
              onClick={() => trackLinkClick(INSTAGRAM_URL, { source: 'contact-instagram' })}
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 md:ml-auto md:max-w-sm">
          <Button href="#book" size="lg" className="btn-mobile-rounded text-center">
            Get a WhatsApp quote
          </Button>
          <Button
            href={WHATSAPP_URL}
            variant="secondary"
            size="lg"
            className="btn-mobile-rounded"
            trackingSource="contact-whatsapp"
            {...SOCIAL_LINK_PROPS}
          >
            Ask on WhatsApp
          </Button>
        </div>
      </PageContainer>
    </section>
  )
}
