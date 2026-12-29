import { BeforeAfterGallery } from './components/BeforeAfterGallery'
import { Contact } from './components/Contact'
import { CookieConsent } from './components/CookieConsent'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { GoogleReviews } from './components/GoogleReviews'
import { FAQ } from './components/FAQ'
import { QuoteForm } from './components/QuoteForm'
import { Navbar } from './components/Navbar'
import { Pricing } from './components/Pricing'
import { Services } from './components/Services'
import { StickyMobileCTA } from './components/StickyMobileCTA'
import { WhatsAppButton } from './components/WhatsAppButton'
import { WhyDrivenGloss } from './components/WhyDrivenGloss'
import { Guide } from './components/Guide'
import { Policies } from './components/Policies'
import { guides } from './guides'

function Page({ slug }: { slug: string }) {
  if (slug === 'policies') return <Policies />
  const guide = guides.find((g) => g.slug === slug)
  if (guide) return <Guide guide={guide} />
  if (slug)
    return (
      <div className="page-container block-section guide">
        <p className="stage">404</p>
        <h1>Page not found</h1>
        <p>Find a detailing service or start a new quote.</p>
        <a className="action" href="/#services">
          View services →
        </a>
      </div>
    )
  return (
    <>
      <Hero />
      <Services />
      <Pricing />
      <BeforeAfterGallery />
      <GoogleReviews />
      <QuoteForm />
      <WhyDrivenGloss />
      <FAQ />
      <Contact />
    </>
  )
}

export default function App({ slug = '' }: { slug?: string }) {
  return (
    <>
      <Navbar prefix={slug ? '/' : ''} />
      <main>
        <Page slug={slug} />
      </main>
      <Footer />
      <StickyMobileCTA />
      <aside aria-label="WhatsApp chat">
        <WhatsAppButton />
      </aside>
      <CookieConsent />
    </>
  )
}
