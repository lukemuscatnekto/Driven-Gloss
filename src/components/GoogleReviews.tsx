import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, REVIEWS, WRITE_REVIEW_URL } from '../reviews'
import { SOCIAL_LINK_PROPS } from '../constants'
import { SectionLabel } from './SectionLabel'

export function GoogleReviews() {
  return (
    <section id="reviews" className="block-section tint">
      <div className="page-container">
        <div className="row-head">
          <div>
            <SectionLabel>Google reviews</SectionLabel>
            <h2 className="section-heading">Hear from our customers</h2>
            {GOOGLE_RATING && (
              <p>
                {GOOGLE_RATING.score} / 5 · {GOOGLE_RATING.count} Google reviews · {GOOGLE_RATING.verifiedOn}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-6">
            <a className="action outline" href={GOOGLE_REVIEWS_URL} {...SOCIAL_LINK_PROPS}>
              Read more reviews ↗
            </a>
            <a className="inline-link" href={WRITE_REVIEW_URL} {...SOCIAL_LINK_PROPS}>
              Leave a review ↗
            </a>
          </div>
        </div>
        {!!REVIEWS.length && (
          <div className="thirds">
            {REVIEWS.map((review) => (
              <blockquote className="panel" key={review.url}>
                {review.text}
                <br />
                <a href={review.url} {...SOCIAL_LINK_PROPS}>
                  {review.author} on Google
                </a>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
