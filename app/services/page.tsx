import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/pages/services.css';
import { Button, Footer, Header, SocialIcon } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { ServicesDirectory } from '@/components/services';
import { SOCIAL_LINKS } from '@/data/navigation';
import { SERVICES_CATALOG, SERVICES_OVERVIEW_DATA } from '@/data/services';

export const metadata: Metadata = {
  title: 'Commercial & Office Cleaning Services in London',
  description:
    'Explore Dazzle London’s 12 core commercial cleaning and auxiliary workplace services—from daily office cleaning and daytime porters to washroom consumables, reception management, and office wellbeing.',
  alternates: {
    canonical: '/services/',
  },
  openGraph: {
    title: 'Commercial & Office Cleaning Services in London | Dazzle',
    description:
      'A fully managed suite of core cleaning and workplace wellbeing solutions tailored to London offices, commercial spaces, and multi-site portfolios.',
    url: '/services/',
    images: [
      {
        url: '/assets/office-cleaning-london-stock.jpg',
        alt: 'Spotless modern London office cleaned by Dazzle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial & Office Cleaning Services in London | Dazzle',
    description:
      'A fully managed suite of core cleaning and workplace wellbeing solutions tailored to London offices and commercial spaces.',
    images: ['/assets/office-cleaning-london-stock.jpg'],
  },
};

export default function ServicesPage() {
  const { hero, standards, ctaBanner } = SERVICES_OVERVIEW_DATA;

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero">
          <div className="container">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Services</span>
              </nav>

              <span className="eyebrow">{hero.eyebrow}</span>
              <h1>{hero.title}</h1>
              <p>{hero.lead}</p>

              <div className="sv-hero-actions">
                <Button variant="primary" href={hero.primaryCta.href} showArrow>
                  {hero.primaryCta.label}
                </Button>
                <Button variant="outline" href={hero.secondaryCta.href} showArrow>
                  {hero.secondaryCta.label}
                </Button>
              </div>

              <div className="sv-hero-trust" aria-label="Service guarantees">
                {hero.trustPills.map((pill) => (
                  <span key={pill} className="sv-trust-pill">
                    <span className="sv-trust-dot" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>

              <div className="sv-hero-socials">
                <span className="sv-hero-socials-label">Follow &amp; connect:</span>
                <nav className="sv-hero-social-list" aria-label="Dazzle London social profiles">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sv-hero-social-link"
                      aria-label={`Dazzle London on ${social.label}`}
                    >
                      <SocialIcon iconKey={social.iconKey} size={16} />
                      <span className="sv-hero-social-text">{social.label}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </section>

        <ServicesDirectory services={SERVICES_CATALOG} />

        <section className="section section--blush sv-section" id="delivery-standards">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{standards.eyebrow}</span>
              <h2>{standards.title}</h2>
              <p>{standards.lead}</p>
            </div>

            <div className="sv-standards-grid">
              {standards.items.map((item) => (
                <article key={item.title} className="sv-standard-card">
                  <div className="sv-standard-icon" aria-hidden="true">
                    <img src={item.iconSrc} alt="" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--plum sv-section" id="services-cta">
          <div className="container">
            <div className="sv-cta-box">
              <div>
                <span className="eyebrow">{ctaBanner.eyebrow}</span>
                <h2>{ctaBanner.title}</h2>
                <p>{ctaBanner.description}</p>
              </div>

              <div className="sv-cta-actions">
                <Button variant="primary" href={ctaBanner.primaryCta.href} showArrow>
                  {ctaBanner.primaryCta.label}
                </Button>
                <Button variant="outline" href={ctaBanner.secondaryCta.href} showArrow>
                  {ctaBanner.secondaryCta.label}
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
