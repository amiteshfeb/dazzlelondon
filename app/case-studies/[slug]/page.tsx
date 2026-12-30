import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/styles/pages/case-studies.css';
import '@/styles/pages/case-study-detail.css';
import { Button, Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  CASE_STUDIES,
  getAdjacentCaseStudies,
  getCaseStudyBySlug,
  getRelatedCaseStudies,
} from '@/data/case-studies';

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return {
    title: {
      absolute: study.metaTitle,
    },
    description: study.metaDescription,
    alternates: {
      canonical: `/case-studies/${study.slug}/`,
    },
    openGraph: {
      title: study.metaTitle,
      description: study.metaDescription,
      url: `/case-studies/${study.slug}/`,
      siteName: 'Dazzle London',
      locale: 'en_GB',
      type: 'article',
      images: [
        {
          url: study.heroImage.src,
          alt: study.heroImage.alt,
        },
      ],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const related = getRelatedCaseStudies(study.slug);
  const { prev, next } = getAdjacentCaseStudies(study.slug);

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero csd-hero">
          <div className="container">
            <div className="page-hero-content csd-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/case-studies">Case Studies</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{study.shortTitle}</span>
              </nav>

              <div className="csd-hero-meta-top">
                <span className="eyebrow">{study.sector}</span>
                <span className="csd-hero-pill">{study.location}</span>
              </div>

              <h1>{study.cardTitle}</h1>
              <p className="csd-hero-lead">{study.cardSummary}</p>

              <div className="csd-hero-facts">
                <div className="csd-hero-fact">
                  <span className="csd-hero-fact-label">Client</span>
                  <span className="csd-hero-fact-value">{study.client}</span>
                </div>
                <div className="csd-hero-fact">
                  <span className="csd-hero-fact-label">Location</span>
                  <span className="csd-hero-fact-value">{study.location}</span>
                </div>
                <div className="csd-hero-fact">
                  <span className="csd-hero-fact-label">With us for</span>
                  <span className="csd-hero-fact-value">{study.withUsFor}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section csd-section">
          <div className="container">
            <div className="csd-layout">
              <article className="csd-main">
                <div className="csd-gallery">
                  {study.photos.map((photo, index) => (
                    <figure
                      key={photo.src}
                      className={`csd-gallery-item${
                        index === 0 ? ' csd-gallery-item--lead' : ''
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </figure>
                  ))}
                </div>
                <p className="csd-stock-disclaimer">{study.stockPhotoNote}</p>

                <div className="csd-story">
                  {study.story.map((block) => (
                    <section
                      key={block.id}
                      id={block.id}
                      className="csd-story-block"
                    >
                      <h2>{block.heading}</h2>
                      <p>{block.body}</p>
                    </section>
                  ))}
                </div>

                {study.quote ? (
                  <div className="csd-quote-block">
                    <div className="csd-quote-mark" aria-hidden="true">
                      “
                    </div>
                    <blockquote>{study.quote.text}</blockquote>
                    {study.quote.attribution && (
                      <p className="csd-quote-attribution">
                        {study.quote.attribution}
                      </p>
                    )}
                  </div>
                ) : study.pendingQuoteNote ? (
                  <div className="csd-pending-quote">
                    {study.pendingQuoteNote}
                  </div>
                ) : null}

                <section className="csd-highlights" aria-label="Key highlights">
                  <h2>Key highlights</h2>
                  <ul>
                    {study.highlights.map((item) => (
                      <li key={item}>
                        <span
                          className="csd-highlight-dot"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {(prev || next) && (
                  <nav className="csd-nav" aria-label="Case study navigation">
                    {prev && (
                      <Link
                        href={`/case-studies/${prev.slug}`}
                        className="csd-nav-card"
                      >
                        <span className="csd-nav-dir">← Previous story</span>
                        <span className="csd-nav-title">
                          {prev.client}: {prev.cardTitle}
                        </span>
                      </Link>
                    )}
                    {next && (
                      <Link
                        href={`/case-studies/${next.slug}`}
                        className="csd-nav-card csd-nav-card--next"
                      >
                        <span className="csd-nav-dir">Next story →</span>
                        <span className="csd-nav-title">
                          {next.client}: {next.cardTitle}
                        </span>
                      </Link>
                    )}
                  </nav>
                )}
              </article>

              <aside className="csd-sidebar" aria-label="Case study summary">
                <div className="csd-side-card">
                  <h2>At a glance</h2>
                  <dl className="csd-facts-list">
                    {study.facts.map((fact) => (
                      <div key={fact.label} className="csd-fact-row">
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="csd-quote-card">
                  <span className="eyebrow">30-Minute Response SLA</span>
                  <h2>Need a tailored London cleaning quote?</h2>
                  <p>
                    Share your office size and preferred schedule—receive an
                    itemised proposal backed by our 90-Day Performance
                    Guarantee.
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    fullWidth
                    href="/contactus/"
                    showArrow
                  >
                    Get a Free Quote
                  </Button>
                  <Link href="/case-studies" className="csd-quote-secondary">
                    View all case studies
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section
          className="section section--blush csd-section"
          id="related-case-studies"
        >
          <div className="container">
            <div className="csd-related-head">
              <div>
                <span className="eyebrow">More Client Stories</span>
                <h2>Explore other case studies</h2>
              </div>
              <Button variant="outline-dark" href="/case-studies" showArrow>
                All Case Studies
              </Button>
            </div>

            <div className="csd-related-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="cs-card"
                >
                  <div className="cs-card-media">
                    <img
                      src={item.heroImage.src}
                      alt={item.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="cs-card-badge">{item.location}</span>
                  </div>
                  <div className="cs-card-body">
                    <div className="cs-card-meta">
                      {item.client} · {item.sector}
                    </div>
                    <h3 className="cs-card-title">{item.cardTitle}</h3>
                    <p className="cs-card-summary">{item.cardSummary}</p>
                    <div className="cs-card-footer">
                      <span className="cs-card-duration">
                        With us for: <strong>{item.withUsFor}</strong>
                      </span>
                      <span className="cs-card-link">Read story →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--plum csd-section" id="cs-detail-cta">
          <div className="container">
            <div className="cs-cta-box">
              <div>
                <span className="eyebrow">SafeContractor Gold · 100% EV</span>
                <h2>Ready to elevate your London workplace standards?</h2>
                <p>
                  Speak with our London operations team for a free site survey
                  and transparent, Real Living Wage proposal within 30 minutes.
                </p>
              </div>
              <div className="cs-cta-actions">
                <Button variant="primary" href="/contactus/" showArrow>
                  Get a Free Quote
                </Button>
                <Button variant="outline" href="/case-studies" showArrow>
                  All Case Studies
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
