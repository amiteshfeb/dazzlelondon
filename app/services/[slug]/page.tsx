import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/styles/home.css';
import '@/styles/pages/service-detail.css';
import { Button, EstimateSection, Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  DYNAMIC_SERVICE_SLUGS,
  getRelatedServices,
  getServiceBySlug,
} from '@/data/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return DYNAMIC_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || service.slug === 'office-cleaning-london') {
    notFound();
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}/`,
    },
    openGraph: {
      title: `${service.metaTitle} | Dazzle`,
      description: service.metaDescription,
      url: `/services/${service.slug}/`,
      images: [
        {
          url: service.heroImage.src,
          alt: service.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.metaTitle} | Dazzle`,
      description: service.metaDescription,
      images: [service.heroImage.src],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || service.slug === 'office-cleaning-london') {
    notFound();
  }

  const relatedServices = getRelatedServices(service.slug);
  const quoteHref = `/contactus/?service=${service.slug}`;

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero sd-section">
          <div className="container">
            <div className="sd-hero-grid">
              <div className="page-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/services">Services</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{service.shortTitle}</span>
                </nav>

                <span className="eyebrow">{service.heroEyebrow}</span>
                <h1>{service.title}</h1>
                <p>{service.lead}</p>

                <div className="sd-hero-actions">
                  <Button variant="primary" href={quoteHref} showArrow>
                    Get a Free Quote
                  </Button>
                  <Button variant="outline" href="/services" showArrow>
                    All Services
                  </Button>
                </div>

                <div className="sd-trust-row" aria-label="Service credentials">
                  {service.trustPills.map((pill) => (
                    <span key={pill} className="sd-trust-pill">
                      <span className="sd-trust-dot" aria-hidden="true" />
                      <span>{pill}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="sd-hero-media">
                <figure className="sd-hero-frame">
                  <div className="sd-hero-img-wrap">
                    <img
                      src={service.heroImage.src}
                      alt={service.heroImage.alt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </figure>

                <div className="sd-metrics-strip">
                  <div className="sd-metric-card">
                    <span className="sd-metric-label">Pricing</span>
                    <span className="sd-metric-value">{service.startingFrom}</span>
                  </div>
                  <div className="sd-metric-card">
                    <span className="sd-metric-label">Quote SLA</span>
                    <span className="sd-metric-value">{service.responseSla}</span>
                  </div>
                  <div className="sd-metric-card">
                    <span className="sd-metric-label">Mobilisation</span>
                    <span className="sd-metric-value">{service.mobilisation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section sd-section" id="inclusions">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Scope &amp; Deliverables</span>
              <h2>What&apos;s included in {service.shortTitle}</h2>
              <p>{service.summary}</p>
            </div>

            <div className="sd-inclusions-grid">
              {service.inclusions.map((item, idx) => (
                <article key={item.title} className="sd-inclusion-card">
                  <span className="sd-inclusion-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="sd-split-card">
              <div>
                <h3>Standard Contract Deliverables</h3>
                <ul className="sd-checklist">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <span className="sd-check-icon" aria-hidden="true">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3.2 8.4L6.4 11.6L12.8 4.8"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Sectors We Serve</h3>
                <div className="sd-sectors-wrap">
                  {service.sectorsServed.map((sector) => (
                    <span key={sector} className="sd-sector-pill">
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--blush sd-section" id="process">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">How It Works</span>
              <h2>From survey to live service in four clear steps</h2>
              <p>
                Structured onboarding with full RAMS, vetted teams, and zero
                disruption to your workplace.
              </p>
            </div>

            <div className="sd-steps-grid">
              {service.processSteps.map((step) => (
                <article key={step.num} className="sd-step-card">
                  <span className="sd-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section sd-section" id="faqs">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Service FAQs</span>
              <h2>Frequently asked questions</h2>
              <p>
                Key operational details for {service.title.toLowerCase()} across
                London and UK commercial estates.
              </p>
            </div>

            <div className="sd-faq-list">
              {service.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="sd-faq-item"
                  open={idx === 0}
                >
                  <summary className="sd-faq-summary">
                    <span>{faq.question}</span>
                    <span className="sd-faq-chevron" aria-hidden="true">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </summary>
                  <div className="sd-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="sd-related-head">
              <div>
                <span className="eyebrow">Related Services</span>
                <h2>Combine with other Dazzle solutions</h2>
              </div>
              <Button variant="outline-dark" href="/services" showArrow>
                View All Services
              </Button>
            </div>

            <div className="sd-related-grid">
              {relatedServices.map((rel) => (
                <article key={rel.slug} className="sd-related-card">
                  <div className="sd-related-media">
                    <img
                      src={rel.heroImage.src}
                      alt={rel.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="sd-related-body">
                    <span className="sd-related-cat">{rel.categoryLabel}</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.summary}</p>
                    <Button
                      variant="link"
                      href={`/services/${rel.slug}`}
                      showArrow
                    >
                      Explore {rel.shortTitle}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <EstimateSection
          id="pricing"
          title={`Estimate your ${service.shortTitle.toLowerCase()} cost`}
          subtitle="Adjust your office size, weekly cleaning visits, and optional extras for a transparent monthly estimate."
        />

        <section className="section section--plum sd-section" id="service-cta">
          <div className="container">
            <div className="sd-cta-box">
              <div>
                <span className="eyebrow">30-Minute Response SLA</span>
                <h2>Ready for a tailored {service.shortTitle.toLowerCase()} proposal?</h2>
                <p>
                  Share your building size and preferred schedule—our London team
                  will arrange a site survey and itemised quote promptly.
                </p>
              </div>
              <div className="sd-cta-actions">
                <Button variant="primary" href={quoteHref} showArrow>
                  Request a Quote
                </Button>
                <Button variant="outline" href="/locations" showArrow>
                  Explore Locations
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
