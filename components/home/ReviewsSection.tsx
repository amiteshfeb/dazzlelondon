import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { REVIEWS_DATA } from '@/data/home';

export function ReviewsSection() {
  return (
    <section className="section section--dark">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{REVIEWS_DATA.eyebrow}</span>
          <h2>{REVIEWS_DATA.title}</h2>
        </Reveal>

        <Stagger className="review-badges" staggerDelay={0.08}>
          {REVIEWS_DATA.badges.map((badge) => {
            const starClass =
              badge.starsColor === '#00b67a'
                ? 'review-stars--trustpilot'
                : 'review-stars--google';
            return (
              <StaggerItem key={badge.caption}>
                <div className="review-badge">
                  <strong>{badge.score}</strong>
                  <div>
                    <div className={starClass} aria-hidden="true">
                      ★★★★★
                    </div>
                    <small>{badge.caption}</small>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Stagger className="reviews-grid" staggerDelay={0.09}>
          {REVIEWS_DATA.reviews.map((review) => (
            <StaggerItem
              key={review.author}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="review-card">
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
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
