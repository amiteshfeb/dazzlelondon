'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/common';
import { Reveal, Scroll3D, Stagger, StaggerItem } from '@/components/motion';
import { QUOTE_DATA } from '@/data/home';

export function QuoteSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section section--plum" id={QUOTE_DATA.id}>
      <div className="container">
        <div className="quote-grid">
          <Reveal y={18} className="quote-intro-panel">
            <span className="eyebrow">{QUOTE_DATA.eyebrow}</span>
            <h2 className="quote-title">{QUOTE_DATA.title}</h2>
            <p className="quote-desc">{QUOTE_DATA.description}</p>
            <div className="quote-contacts">
              <a href={QUOTE_DATA.phoneHref}>📞 {QUOTE_DATA.phoneDisplay}</a>
              <a href={QUOTE_DATA.emailHref}>✉️ {QUOTE_DATA.emailDisplay}</a>
            </div>
            <Link href="/contactus/" className="quote-contact-page-link">
              Full Contact &amp; Office Details →
            </Link>
          </Reveal>

          <Scroll3D rotateX={6} y={28}>
            <form
              className="quote-form"
              id="quote-form"
              onSubmit={handleSubmit}
            >
              <h3>{QUOTE_DATA.formTitle}</h3>
              <p className="quote-form-sub">{QUOTE_DATA.formSubtitle}</p>

              <div className="form-grid">
                <input
                  className="field"
                  type="text"
                  name="name"
                  aria-label="Your Name"
                  placeholder="Your Name *"
                  required
                />
                <input
                  className="field"
                  type="text"
                  name="company"
                  aria-label="Company"
                  placeholder="Company *"
                  required
                />
                <input
                  className="field"
                  type="email"
                  name="email"
                  aria-label="Email"
                  placeholder="Email *"
                  required
                />
                <input
                  className="field"
                  type="tel"
                  name="phone"
                  aria-label="Phone"
                  placeholder="Phone *"
                  required
                />
                <input
                  className="field full"
                  type="text"
                  name="postcode"
                  aria-label="Postcode or area"
                  placeholder="Postcode / area *"
                  required
                />
                <select
                  className="field full"
                  name="service"
                  aria-label="Service required"
                  defaultValue=""
                  required
                >
                  <option value="">Service required *</option>
                  {QUOTE_DATA.serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <input
                  className="field full"
                  type="text"
                  name="details"
                  aria-label="Approx. size and frequency"
                  placeholder="Approx. size & frequency *"
                  required
                />
              </div>

              <Button type="submit" variant="primary" fullWidth showArrow>
                {QUOTE_DATA.submitLabel}
              </Button>

              <div
                className={submitted ? 'form-msg visible' : 'form-msg'}
                id="form-msg"
                role="status"
                aria-live="polite"
              >
                {QUOTE_DATA.successMessage}
              </div>
            </form>
          </Scroll3D>
        </div>

        <Stagger className="quote-proof-grid" staggerDelay={0.07}>
          {QUOTE_DATA.proofs.map((proof) => {
            const starsClass =
              proof.starsColor === '#34d399'
                ? 'quote-proof-stars quote-proof-stars--emerald'
                : 'quote-proof-stars quote-proof-stars--gold';

            return (
              <StaggerItem key={proof.label}>
                <div className="quote-proof-card">
                  {proof.stars && (
                    <div className={starsClass} aria-hidden="true">
                      {proof.stars}
                    </div>
                  )}
                  <div
                    className={
                      proof.stars
                        ? 'quote-proof-value'
                        : 'quote-proof-value quote-proof-value--spaced'
                    }
                  >
                    {proof.valuePrefix && (
                      <span className="quote-proof-prefix">
                        {proof.valuePrefix}{' '}
                      </span>
                    )}
                    {proof.value}
                    {proof.valueSuffix && (
                      <span
                        className={
                          proof.valueSuffix === 'mins'
                            ? 'quote-proof-suffix--unit'
                            : 'quote-proof-suffix'
                        }
                      >
                        {proof.valueSuffix === 'mins'
                          ? ` ${proof.valueSuffix}`
                          : proof.valueSuffix}
                      </span>
                    )}
                  </div>
                  <div className="quote-proof-label">{proof.label}</div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
