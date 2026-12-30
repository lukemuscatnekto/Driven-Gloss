import { HERO_IMAGE_PATH, INDOOR } from '../constants'
import { Button } from './Button'
import { PageContainer } from './PageContainer'

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative flex items-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          className="hero-video absolute inset-0 h-full w-full object-cover"
          alt=""
          fetchPriority="high"
          src={HERO_IMAGE_PATH}
        />
        <div className="hero-photo-overlay absolute inset-0" />
        <div className="hero-bottom-fade absolute inset-x-0 bottom-0 md:hidden" />
      </div>
      <PageContainer className="relative z-10 py-16 lg:py-24">
        <div className="hero-copy">
          <p className="kicker">We Come To You. You Drive The Gloss.</p>
          <h1 id="hero-heading" className="mt-5 font-bold uppercase">
            Mobile car
            <br /> detailing <span className="block text-pink-light">across Malta</span>
          </h1>
          <p className="mt-5 max-w-[28rem] text-base leading-relaxed text-white/85 md:text-lg">
            Professional detailing at your home or workplace, anywhere in Malta.
            {INDOOR && ' Prefer to come to us? Indoor appointments are available in Mosta.'}
          </p>
          <div className="hero-rates">
            <a href="#pricing">
              Mobile detailing<strong>from €35</strong>
            </a>
            <a href="#paint">
              Paint enhancement<strong>from €240</strong>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button href="#book" className="max-sm:w-full" size="lg" heroCta trackingSource="hero">
              Get a WhatsApp quote
            </Button>
            <a href="#pricing" className="inline-link max-sm:mx-auto">
              View packages &amp; prices
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
