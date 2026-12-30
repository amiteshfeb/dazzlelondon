'use client';

import { useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { REVIEWS_DATA } from '@/data/home';

export function ReviewsSection() {
  const reviews = REVIEWS_DATA.reviews;
  const total = reviews.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleReviews = Array.from({length: Math.min(3,total)}, (_,i) => reviews[(activeIndex+i)%total]);

  return (
    <section className="section section--dark reviews-modern">
      <div className="container">
        <Reveal className="section-head"><span className="eyebrow">{REVIEWS_DATA.eyebrow}</span><h2>{REVIEWS_DATA.title}</h2></Reveal>
        <Stagger className="review-badges" staggerDelay={0.08}>
          {REVIEWS_DATA.badges.map((badge) => (
            <StaggerItem key={badge.caption}><div className="review-badge">
              <strong>{badge.score}</strong><div><div className={badge.starsColor === '#00b67a' ? 'review-stars--trustpilot':'review-stars--google'} aria-hidden="true">★★★★★</div><small>{badge.caption}</small></div>
            </div></StaggerItem>
          ))}
        </Stagger>
        <div role="region" aria-roledescription="carousel" aria-label="Client testimonials">
          <div className="review-carousel-grid" aria-live="polite">
            {visibleReviews.map((review) => (
              <article className="review-card" key={review.author}>
                <div><div className="review-stars" aria-hidden="true">★★★★★</div><div className="case-quote-mark" aria-hidden="true">&ldquo;</div><p>{review.quote}</p></div>
                <div className="reviewer"><span className="review-avatar" aria-hidden="true">{review.author.split(' ').slice(0,2).map(w=>w[0]).join('')}</span><strong>{review.author}</strong></div>
              </article>
            ))}
          </div>
          {total > 1 && <div className="review-controls">
            <button type="button" onClick={() => setActiveIndex(i=>(i-1+total)%total)} aria-label="Previous testimonial">&larr;</button>
            <span>{activeIndex+1} / {total}</span>
            <button type="button" onClick={() => setActiveIndex(i=>(i+1)%total)} aria-label="Next testimonial">&rarr;</button>
          </div>}
        </div>
      </div>
    </section>
  );
}
