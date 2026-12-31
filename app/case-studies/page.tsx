import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages/case-studies.css';
import { Button, Footer, Header, HeroSocialLinks } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { CASE_STUDIES } from '@/data/case-studies';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'See how Dazzle London delivers reliable office and commercial cleaning for Sony, Vitabiotics, and Lovable across London.',
  alternates: {
    canonical: '/case-studies/',
  },
  openGraph: {
    title: 'Case Studies | Dazzle London',
    description:
      'Real cleaning partnerships with Sony, Vitabiotics, and Lovable across London.',
    url: '/case-studies/',
    siteName: 'Dazzle London',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/assets/case-studies/sony-1-office-building.jpg',
        alt: 'Dazzle London office cleaning case studies',
      },
    ],
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero cs-hero">
          <div className="container">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Case Studies</span>
              </nav>

              <span className="eyebrow">Client Stories</span>
              <h1>Trusted by London’s leading workplaces</h1>
              <p>
                Explore how our dedicated cleaning teams and proactive account
                managers support global brands, growing head offices, and new
                AI workspaces across London.
              </p>

              <div className="cs-hero-actions">
                <Button variant="primary" href="/contactus/" showArrow>
                  Get a Free Quote
                </Button>
                <Button variant="outline" href="#case-studies-list" showArrow>
                  Browse Case Studies
                </Button>
              </div>
              <HeroSocialLinks />
            </div>
          </div>
        </section>

        <section className="section cs-section" id="case-studies-list">
          <div className="container">
            <div className="cs-intro">
              <span className="eyebrow">Featured Partnerships</span>
              <h2>Real results, reliable teams</h2>
              <p>
                Select a client story below to read the brief, what our teams
                deliver each week, and the outcomes achieved.
              </p>
            </div>

            <div className="cs-grid">
              {CASE_STUDIES.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className="cs-card"
                >
                  <div className="cs-card-media">
                    <img
                      src={study.heroImage.src}
                      alt={study.heroImage.alt}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="cs-card-badge">{study.location}</span>
                  </div>
                  <div className="cs-card-body">
                    <div className="cs-card-meta">
                      {study.client} · {study.sector}
                    </div>
                    <h3 className="cs-card-title">{study.cardTitle}</h3>
                    <p className="cs-card-summary">{study.cardSummary}</p>
                    <div className="cs-card-footer">
                      <span className="cs-card-duration">
                        With us for: <strong>{study.withUsFor}</strong>
                      </span>
                      <span className="cs-card-link">Read story →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <p className="cs-stock-note">
              Stock photos are used for illustration only and do not show the
              clients’ real offices.
            </p>
          </div>
        </section>

        <section className="section section--plum cs-section" id="cs-cta">
          <div className="container">
            <div className="cs-cta-box">
              <div>
                <span className="eyebrow">90-Day Performance Guarantee</span>
                <h2>Want the same reliability for your London office?</h2>
                <p>
                  Tell us about your workspace and receive a transparent,
                  itemised proposal within 30 minutes—with mobilisation in 7
                  working days or less.
                </p>
              </div>
              <div className="cs-cta-actions">
                <Button variant="primary" href="/contactus/" showArrow>
                  Get a Free Quote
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
