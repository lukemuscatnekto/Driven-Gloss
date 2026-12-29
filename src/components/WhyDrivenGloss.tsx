import { INDOOR, REWARDS_URL, SOCIAL_LINK_PROPS, LOGO_NAV_PATH } from '../constants'
import { SectionLabel } from './SectionLabel'

export function WhyDrivenGloss() {
  return (
    <>
      <section className="block-section tint" id="about">
        <div className="page-container">
          <SectionLabel>Why DrivenGloss Detailing?</SectionLabel>
          <h2 className="section-heading">Distinction in Every Detail.</h2>
          <div className="thirds">
            <article>
              <h3>On your schedule</h3>
              <p>
                We bring our professional equipment to you across Malta.
                {INDOOR && ' Our Mosta garage also gives you an indoor option by appointment.'}
              </p>
            </article>
            <article>
              <h3>Care for every surface</h3>
              <p>
                From safe washing techniques to machine polishing, we choose premium products to suit your
                car. <a href="#results">Compare our work.</a>
              </p>
            </article>
            <article>
              <h3>A personal quote</h3>
              <p>
                Start with clear prices. Tell us what matters to you and we’ll agree the details before work
                starts. <a href="#rewards">Earn digital rewards.</a>
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="block-section" id="rewards">
        <div className="page-container split">
          <div>
            <SectionLabel>DrivenGloss Rewards</SectionLabel>
            <h2 className="section-heading">Every detail gets you closer to your next reward.</h2>
            <p className="lead">
              Collect five stamps and get €15 off your next detail. Join by email and save your digital card
              to your wallet. No separate app needed.
            </p>
            <a href={REWARDS_URL} {...SOCIAL_LINK_PROPS} className="action">
              Join DrivenGloss Rewards ↗
            </a>
          </div>
          <div className="loyalty" aria-label="DrivenGloss digital loyalty card">
            <div>
              <img loading="lazy" src={LOGO_NAV_PATH} alt="" width="58" height="58" />
              DrivenGloss <span>Rewards</span>
            </div>
            <div className="stamps" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            <p>5 stamps · €15 off</p>
            <a href={REWARDS_URL} {...SOCIAL_LINK_PROPS} className="qr">
              <img
                loading="lazy"
                src="/rewards-qr.svg"
                alt="Scan to join DrivenGloss Rewards on Stampet"
                width="128"
                height="128"
              />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
