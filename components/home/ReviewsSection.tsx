'use client';

import { useEffect, useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { REVIEWS_DATA } from '@/data/home';

export function ReviewsSection() {
  const reviews = REVIEWS_DATA.reviews;
  const total = reviews.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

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

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ position: 'relative' }}
        >
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                display: 'flex',
                gap: '20px',
                transform: `translateX(calc(-${activeIndex} * (100% / 4 + 5px)))`,
                transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {[...reviews, ...reviews].map((review, idx) => (
                <div
                  key={`${review.author}-${idx}`}
                  style={{
                    flex: '0 0 calc((100% - 60px) / 4)',
                    minWidth: '240px',
                    boxSizing: 'border-box',
                  }}
                >
                  <div className="review-card" style={{ height: '100%' }}>
                    <div>
                      <div className="case-quote-mark" aria-hidden="true">
                        “
                      </div>
                      <p>{review.quote}</p>
                    </div>
                    <div className="reviewer">
                      <strong>{review.author}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '18px',
                  lineHeight: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ←
              </button>

              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                role="tablist"
                aria-label="Select testimonial"
              >
                {reviews.map((review, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={review.author}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show testimonial from ${review.author}`}
                      onClick={() => setActiveIndex(idx)}
                      style={{
                        width: isActive ? '24px' : '8px',
                        height: '8px',
                        borderRadius: '999px',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        background: isActive ? '#e91e63' : 'rgba(255, 255, 255, 0.28)',
                        transition: 'width 0.25s ease, background 0.25s ease',
                      }}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  background: 'rgba(255, 255, 255, 0.06)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: '18px',
                  lineHeight: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
