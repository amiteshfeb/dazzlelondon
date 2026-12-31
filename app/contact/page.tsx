import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages/contact.css';
import { Button, Footer, Header, HeroSocialLinks } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { ContactForm } from '@/components/contact';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { CONTACT_PAGE_DATA } from '@/data/contact';

export const metadata: Metadata = {
  title: CONTACT_PAGE_DATA.metaTitle,
  description: CONTACT_PAGE_DATA.metaDescription,
  alternates: {
    canonical: '/contactus/',
  },
  openGraph: {
    title: `${CONTACT_PAGE_DATA.metaTitle} | Dazzle`,
    description: CONTACT_PAGE_DATA.metaDescription,
    url: '/contactus/',
    siteName: 'Dazzle London',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONTACT_PAGE_DATA.metaTitle} | Dazzle`,
    description: CONTACT_PAGE_DATA.metaDescription,
  },
};

function pickSingleParam(value: string | string[] | undefined): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return undefined;
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawService = pickSingleParam(resolvedSearchParams.service);
  const rawLocation = pickSingleParam(resolvedSearchParams.location);

  const initialService =
    rawService &&
    CONTACT_PAGE_DATA.form.serviceOptions.some((opt) => opt.value === rawService)
      ? rawService
      : '';

  const initialLocation =
    rawLocation &&
    CONTACT_PAGE_DATA.form.locationOptions.some((opt) => opt.value === rawLocation)
      ? rawLocation
      : '';

  return (
    <>
      <Header variant="solid" ctaHref="#quote" />
      <main id="top">
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Contact Us</span>
              </nav>
              <span className="eyebrow">{CONTACT_PAGE_DATA.hero.eyebrow}</span>
              <h1>{CONTACT_PAGE_DATA.hero.title}</h1>
              <p>{CONTACT_PAGE_DATA.hero.lead}</p>

              <div className="contact-hero-actions">
                <a
                  href={CONTACT_PAGE_DATA.channels.phoneHref}
                  className="contact-hero-pill"
                >
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path
                      d="M4.2 2.5H6.8L8 5.7L6.3 6.8C7.1 8.5 8.5 9.9 10.2 10.7L11.3 9L14.5 10.2V12.8C14.5 13.7 13.8 14.5 12.8 14.5C7.6 14.2 3.8 10.4 3.5 5.2C3.5 4.2 3.3 2.5 4.2 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{CONTACT_PAGE_DATA.channels.phoneDisplay}</span>
                </a>

                <a
                  href={CONTACT_PAGE_DATA.channels.emailHref}
                  className="contact-hero-pill"
                >
                  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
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
                  <span>{CONTACT_PAGE_DATA.channels.emailDisplay}</span>
                </a>
              </div>
              <HeroSocialLinks />
            </div>
          </div>
        </section>

        <section className="section section--alt" id="quote">
          <div className="container">
            <div className="contact-main-grid">
              <Reveal className="contact-info-stack" y={18}>
                <div className="contact-panel contact-panel--plum">
                  <h2 className="contact-panel-title">Speak with our London team</h2>
                  <p className="contact-panel-sub">
                    Direct access to operations &amp; quoting specialists — no call centres.
                  </p>

                  <div className="contact-channel-list">
                    <a
                      href={CONTACT_PAGE_DATA.channels.phoneHref}
                      className="contact-channel-item"
                    >
                      <span className="contact-channel-icon" aria-hidden="true">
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
                      <span className="contact-channel-meta">
                        <span className="contact-channel-label">Phone</span>
                        <span className="contact-channel-value">
                          {CONTACT_PAGE_DATA.channels.phoneDisplay}
                        </span>
                      </span>
                    </a>

                    <a
                      href={CONTACT_PAGE_DATA.channels.emailHref}
                      className="contact-channel-item"
                    >
                      <span className="contact-channel-icon" aria-hidden="true">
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
                      <span className="contact-channel-meta">
                        <span className="contact-channel-label">Email</span>
                        <span className="contact-channel-value">
                          {CONTACT_PAGE_DATA.channels.emailDisplay}
                        </span>
                      </span>
                    </a>
                  </div>

                  <div className="contact-sla-bar">
                    <span>
                      <strong>Quote SLA:</strong> {CONTACT_PAGE_DATA.channels.responseSla}
                    </span>
                    <span>
                      <strong>Operations:</strong> {CONTACT_PAGE_DATA.channels.serviceHours}
                    </span>
                  </div>
                </div>

                <div className="contact-panel">
                  <h2 className="contact-panel-title">Our UK offices</h2>
                  <p className="contact-panel-sub">
                    Headquartered in Shoreditch with regional hubs supporting Manchester, Leeds,
                    and Birmingham.
                  </p>

                  <div className="contact-offices-grid">
                    {CONTACT_PAGE_DATA.offices.map((office) => (
                      <div key={office.id} className="contact-office-card">
                        <span className="contact-office-badge">{office.badge}</span>
                        <h3>{office.title}</h3>
                        <p className="contact-office-address">{office.address}</p>
                        <p className="contact-office-hours">{office.hours}</p>
                        <p className="contact-office-note">{office.coverageNote}</p>
                      </div>
                    ))}
                  </div>

                  <div className="contact-quick-links">
                    <Button variant="outline-dark" size="sm" href="/services" showArrow>
                      Explore Services
                    </Button>
                    <Button variant="outline-dark" size="sm" href="/locations" showArrow>
                      View Locations
                    </Button>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08} y={18}>
                <ContactForm
                  key={`${initialService}:${initialLocation}`}
                  initialService={initialService}
                  initialLocation={initialLocation}
                />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section section--plum">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">Trusted Across London</span>
              <h2>Why 500+ businesses choose Dazzle</h2>
              <p>
                Real Living Wage teams, SafeContractor Gold governance, and transparent monthly
                quotes backed by our 90-Day Performance Guarantee.
              </p>
            </Reveal>

            <Stagger className="contact-proof-grid" staggerDelay={0.06}>
              {CONTACT_PAGE_DATA.proofs.map((proof) => {
                const starsClass =
                  proof.starsColor === '#34d399'
                    ? 'contact-proof-stars contact-proof-stars--emerald'
                    : 'contact-proof-stars contact-proof-stars--gold';

                return (
                  <StaggerItem key={proof.label}>
                    <div className="contact-proof-card">
                      {proof.stars && (
                        <div className={starsClass} aria-hidden="true">
                          {proof.stars}
                        </div>
                      )}
                      <div
                        className={
                          proof.stars
                            ? 'contact-proof-value'
                            : 'contact-proof-value contact-proof-value--spaced'
                        }
                      >
                        {proof.valuePrefix && (
                          <span className="contact-proof-prefix">{proof.valuePrefix} </span>
                        )}
                        {proof.value}
                        {proof.valueSuffix && (
                          <span
                            className={
                              proof.valueSuffix === 'mins'
                                ? 'contact-proof-suffix--unit'
                                : 'contact-proof-suffix'
                            }
                          >
                            {proof.valueSuffix === 'mins'
                              ? ` ${proof.valueSuffix}`
                              : proof.valueSuffix}
                          </span>
                        )}
                      </div>
                      <div className="contact-proof-label">{proof.label}</div>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>

        <section className="section section--blush">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">{CONTACT_PAGE_DATA.faqs.eyebrow}</span>
              <h2>{CONTACT_PAGE_DATA.faqs.title}</h2>
            </Reveal>

            <div className="contact-faq-list">
              {CONTACT_PAGE_DATA.faqs.items.map((item, idx) => (
                <details
                  key={item.question}
                  className="contact-faq-item"
                  open={idx === 0}
                >
                  <summary className="contact-faq-q">{item.question}</summary>
                  <div className="contact-faq-a">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer showTrustStrip={false} />
      <ScrollReveal />
    </>
  );
}
