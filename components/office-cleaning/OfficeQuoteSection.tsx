'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_QUOTE_DATA } from '@/data/office-cleaning';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function OfficeQuoteSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [postcode, setPostcode] = useState('');
  const [scope, setScope] = useState(OFFICE_QUOTE_DATA.defaultScope);
  const [details, setDetails] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    const requiredValues = [
      name.trim(),
      company.trim(),
      trimmedEmail,
      phone.trim(),
      postcode.trim(),
      scope.trim(),
      details.trim(),
    ];

    if (requiredValues.some((value) => value.length === 0)) {
      setSubmitted(false);
      setErrorMessage(OFFICE_QUOTE_DATA.validationErrorMessage);
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setSubmitted(false);
      setErrorMessage(OFFICE_QUOTE_DATA.emailErrorMessage);
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  return (
    <section
      className="section section--plum oc-section"
      id={OFFICE_QUOTE_DATA.id}
    >
      <div className="container">
        <div className="oc-quote-grid">
          <Reveal y={18}>
            <span className="eyebrow">{OFFICE_QUOTE_DATA.eyebrow}</span>
            <h2 className="oc-quote-title">{OFFICE_QUOTE_DATA.title}</h2>
            <p className="oc-quote-desc">{OFFICE_QUOTE_DATA.description}</p>

            <div className="oc-quote-contacts">
              <a
                href={OFFICE_QUOTE_DATA.phoneHref}
                className="oc-quote-contact-link"
              >
                <span className="oc-quote-contact-badge" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                      d="M4.2 2.5H6.8L8 5.7L6.3 6.8C7.1 8.5 8.5 9.9 10.2 10.7L11.3 9L14.5 10.2V12.8C14.5 13.7 13.8 14.5 12.8 14.5C7.6 14.2 3.8 10.4 3.5 5.2C3.5 4.2 3.3 2.5 4.2 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{OFFICE_QUOTE_DATA.phoneDisplay}</span>
              </a>

              <a
                href={OFFICE_QUOTE_DATA.emailHref}
                className="oc-quote-contact-link"
              >
                <span className="oc-quote-contact-badge" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect
                      x="2.5"
                      y="4"
                      width="13"
                      height="10"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M3 5L9 9.5L15 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{OFFICE_QUOTE_DATA.emailDisplay}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form
              className="oc-quote-card"
              id="office-quote-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <h3>{OFFICE_QUOTE_DATA.formTitle}</h3>
              <p className="oc-quote-card-sub">
                {OFFICE_QUOTE_DATA.formSubtitle}
              </p>

              <div className="oc-form-grid">
                <input
                  className="oc-field"
                  type="text"
                  name="name"
                  aria-label="Your Name"
                  placeholder="Your Name *"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <input
                  className="oc-field"
                  type="text"
                  name="company"
                  aria-label="Company"
                  placeholder="Company *"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  required
                />
                <input
                  className="oc-field"
                  type="email"
                  name="email"
                  aria-label="Work Email"
                  placeholder="Work Email *"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <input
                  className="oc-field"
                  type="tel"
                  name="phone"
                  aria-label="Phone"
                  placeholder="Phone *"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                />
                <input
                  className="oc-field oc-form-full"
                  type="text"
                  name="postcode"
                  aria-label="London Postcode or area"
                  placeholder="London Postcode / area *"
                  value={postcode}
                  onChange={(event) => setPostcode(event.target.value)}
                  required
                />
                <select
                  className="oc-field oc-form-full"
                  name="scope"
                  aria-label="Office cleaning scope"
                  value={scope}
                  onChange={(event) => setScope(event.target.value)}
                  required
                >
                  {OFFICE_QUOTE_DATA.scopeOptions.map((option) => (
                    <option
                      key={option}
                      value={option}
                      style={{ color: '#1c0a26', backgroundColor: '#ffffff' }}
                    >
                      {option}
                    </option>
                  ))}
                </select>
                <input
                  className="oc-field oc-form-full"
                  type="text"
                  name="details"
                  aria-label="Approximate size and frequency"
                  placeholder="Approx. size & frequency (e.g. 3,500 sq ft, 5 days/wk) *"
                  value={details}
                  onChange={(event) => setDetails(event.target.value)}
                  required
                />
              </div>

              <Button type="submit" variant="primary" fullWidth showArrow>
                {OFFICE_QUOTE_DATA.submitLabel}
              </Button>

              {errorMessage && (
                <div className="oc-form-error" role="alert">
                  {errorMessage}
                </div>
              )}

              {submitted && (
                <div
                  className="oc-form-msg"
                  role="status"
                  aria-live="polite"
                >
                  {OFFICE_QUOTE_DATA.successMessage}
                </div>
              )}
            </form>
          </Reveal>
        </div>

        <Stagger className="oc-proof-grid" staggerDelay={0.07}>
          {OFFICE_QUOTE_DATA.proofs.map((proof) => {
            const starsClass =
              proof.starsColor === 'emerald'
                ? 'oc-proof-stars oc-proof-stars--emerald'
                : 'oc-proof-stars oc-proof-stars--gold';

            return (
              <StaggerItem key={proof.label}>
                <div className="oc-proof-card">
                  {proof.stars && (
                    <div className={starsClass} aria-hidden="true">
                      {proof.stars}
                    </div>
                  )}
                  <div
                    className={
                      proof.stars
                        ? 'oc-proof-value'
                        : 'oc-proof-value oc-proof-value--spaced'
                    }
                  >
                    {proof.valuePrefix && (
                      <span className="oc-proof-prefix">
                        {proof.valuePrefix}{' '}
                      </span>
                    )}
                    {proof.value}
                    {proof.valueSuffix && (
                      <span
                        className={
                          proof.valueSuffix === 'mins'
                            ? 'oc-proof-suffix--unit'
                            : 'oc-proof-suffix'
                        }
                      >
                        {proof.valueSuffix === 'mins'
                          ? ` ${proof.valueSuffix}`
                          : proof.valueSuffix}
                      </span>
                    )}
                  </div>
                  <div className="oc-proof-label">{proof.label}</div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
