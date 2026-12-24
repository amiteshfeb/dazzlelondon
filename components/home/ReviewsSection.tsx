import { REVIEWS_DATA } from '@/data/home';

export function ReviewsSection() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{REVIEWS_DATA.eyebrow}</span>
          <h2>{REVIEWS_DATA.title}</h2>
        </div>

        <div className="review-badges">
          {REVIEWS_DATA.badges.map((badge) => {
            const starClass =
              badge.starsColor === '#00b67a'
                ? 'review-stars--trustpilot'
                : 'review-stars--google';
            return (
              <div key={badge.caption} className="review-badge">
                <strong>{badge.score}</strong>
                <div>
                  <div className={starClass} aria-hidden="true">
                    ★★★★★
                  </div>
                  <small>{badge.caption}</small>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reviews-grid">
          {REVIEWS_DATA.reviews.map((review) => (
            <div key={review.author} className="review-card">
              <div>
                <div className="case-quote-mark" aria-hidden="true">
                  “
                </div>
                <p>{review.quote}</p>
              </div>
              <div className="reviewer">
                <div className="avatar" aria-hidden="true">
                  {review.avatar}
                </div>
                <strong>{review.author}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
