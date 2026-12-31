import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/styles/home.css';
import '@/styles/pages/industry-detail.css';
import { Button, EstimateSection, Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  DYNAMIC_INDUSTRY_SLUGS,
  getIndustryBySlug,
  getRelatedIndustries,
} from '@/data/industries';

export const dynamicParams = false;

export function generateStaticParams() {
  return DYNAMIC_INDUSTRY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: {
      canonical: `/industries/${industry.slug}/`,
    },
    openGraph: {
      title: `${industry.metaTitle} | Dazzle`,
      description: industry.metaDescription,
      url: `/industries/${industry.slug}/`,
      images: [
        {
          url: industry.heroImage.src,
          alt: industry.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${industry.metaTitle} | Dazzle`,
      description: industry.metaDescription,
      images: [industry.heroImage.src],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  const relatedIndustries = getRelatedIndustries(industry.slug);
  const quoteHref = `/contactus/?industry=${industry.slug}`;

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero ind-section">
          <div className="container">
            <div className="ind-hero-grid">
              <div className="page-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/industries">Industries</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{industry.shortTitle}</span>
                </nav>

                <span className="eyebrow">{industry.heroEyebrow}</span>
                <h1>{industry.title}</h1>
                <p>{industry.lead}</p>

                <div className="ind-hero-actions">
                  <Button variant="primary" href={quoteHref} showArrow>
                    Get a Free Quote
                  </Button>
                  <Button variant="outline" href="/industries" showArrow>
                    All Industries
                  </Button>
                </div>

                <div className="ind-trust-row" aria-label="Sector credentials">
                  {industry.trustPills.map((pill) => (
                    <span key={pill} className="ind-trust-pill">
                      <span className="ind-trust-dot" aria-hidden="true" />
                      <span>{pill}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="ind-hero-media">
                <figure className="ind-hero-frame">
                  <div className="ind-hero-img-wrap">
                    <img
                      src={industry.heroImage.src}
                      alt={industry.heroImage.alt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </figure>

                <div className="ind-metrics-strip">
                  <div className="ind-metric-card">
                    <span className="ind-metric-label">Schedule</span>
                    <span className="ind-metric-value">
                      {industry.scheduleFlexibility}
                    </span>
                  </div>
                  <div className="ind-metric-card">
                    <span className="ind-metric-label">Compliance</span>
                    <span className="ind-metric-value">
                      {industry.complianceLevel}
                    </span>
                  </div>
                  <div className="ind-metric-card">
                    <span className="ind-metric-label">Mobilisation</span>
                    <span className="ind-metric-value">
                      {industry.mobilisation}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section ind-section" id="challenges">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Sector Challenges &amp; Approach</span>
              <h2>How we care for {industry.shortTitle.toLowerCase()} environments</h2>
              <p>{industry.summary}</p>
            </div>

            <div className="ind-inclusions-grid">
              {industry.challenges.map((item, idx) => (
                <article key={item.title} className="ind-inclusion-card">
                  <span className="ind-inclusion-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="ind-split-card">
              <div>
                <h3>Standard Sector Deliverables</h3>
                <ul className="ind-checklist">
                  {industry.deliverables.map((deliverable) => (
                    <li key={deliverable}>
                      <span className="ind-check-icon" aria-hidden="true">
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
                <h3>Recommended Services</h3>
                <div className="ind-sectors-wrap">
                  {industry.recommendedServices.map((svc) => (
                    <Link
                      key={svc.label}
                      href={svc.href}
                      className="ind-sector-pill ind-sector-pill--link"
                    >
                      <span>{svc.label}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--blush ind-section" id="process">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">How It Works</span>
              <h2>From survey to live service in four clear steps</h2>
              <p>
                Structured onboarding with full RAMS, vetted teams, and zero
                disruption to your operations.
              </p>
            </div>

            <div className="ind-steps-grid">
              {industry.processSteps.map((step) => (
                <article key={step.num} className="ind-step-card">
                  <span className="ind-step-num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ind-section" id="faqs">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Sector FAQs</span>
              <h2>Frequently asked questions</h2>
              <p>
                Key operational details for {industry.title.toLowerCase()} across
                London and UK commercial estates.
              </p>
            </div>

            <div className="ind-faq-list">
              {industry.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="ind-faq-item"
                  open={idx === 0}
                >
                  <summary className="ind-faq-summary">
                    <span>{faq.question}</span>
                    <span className="ind-faq-chevron" aria-hidden="true">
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
                  <div className="ind-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="ind-related-head">
              <div>
                <span className="eyebrow">Related Industries</span>
                <h2>Explore other sectors we support</h2>
              </div>
              <Button variant="outline-dark" href="/industries" showArrow>
                View All Industries
              </Button>
            </div>

            <div className="ind-related-grid">
              {relatedIndustries.map((rel) => (
                <article key={rel.slug} className="ind-related-card">
                  <div className="ind-related-media">
                    <img
                      src={rel.heroImage.src}
                      alt={rel.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ind-related-body">
                    <span className="ind-related-cat">{rel.categoryLabel}</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.summary}</p>
                    <Button
                      variant="link"
                      href={`/industries/${rel.slug}`}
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
          title={`Estimate your ${industry.shortTitle.toLowerCase()} cleaning cost`}
          subtitle="Adjust your office size, weekly cleaning visits, and optional extras for a transparent monthly estimate."
        />

        <section className="section section--plum ind-section" id="industry-cta">
          <div className="container">
            <div className="ind-cta-box">
              <div>
                <span className="eyebrow">30-Minute Response SLA</span>
                <h2>
                  Ready for a tailored {industry.shortTitle.toLowerCase()} cleaning
                  proposal?
                </h2>
                <p>
                  Share your building size, security needs, and preferred schedule —
                  our London team will arrange a site survey and itemised quote.
                </p>
              </div>
              <div className="ind-cta-actions">
                <Button variant="primary" href={quoteHref} showArrow>
                  Request a Quote
                </Button>
                <Button variant="outline" href="/services" showArrow>
                  Explore Services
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
