import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages/industries.css';
import { Button, Footer, Header, HeroSocialLinks } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { PriceCalculator } from '@/components/home';
import { IndustriesDirectory } from '@/components/industries';
import { INDUSTRIES_CATALOG, INDUSTRIES_OVERVIEW_DATA } from '@/data/industries';

export const metadata: Metadata = {
  title: 'Industries & Sectors We Clean in London',
  description:
    'Explore Dazzle London’s specialist commercial cleaning programmes across 9 sectors — from corporate offices and financial services to tech hubs, retail showrooms, schools, theatres, gyms, and embassies.',
  alternates: {
    canonical: '/industries/',
  },
  openGraph: {
    title: 'Industries & Sectors We Clean in London | Dazzle',
    description:
      'Specialist commercial cleaning tailored to the compliance, security, and presentation demands of London’s leading sectors.',
    url: '/industries/',
    images: [
      {
        url: '/assets/london-corporate-office-cleaning.webp',
        alt: 'Modern London corporate office cleaned by Dazzle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries & Sectors We Clean in London | Dazzle',
    description:
      'Tailored commercial cleaning for corporate offices, finance, tech, retail, education, venues, gyms, and embassies in London.',
    images: ['/assets/london-corporate-office-cleaning.webp'],
  },
};

export default function IndustriesPage() {
  const { hero, standards, ctaBanner } = INDUSTRIES_OVERVIEW_DATA;

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero">
          <div className="container hero-grid">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Industries</span>
              </nav>

              <span className="eyebrow">{hero.eyebrow}</span>
              <h1>{hero.title}</h1>
              <p>{hero.lead}</p>

              <div className="in-hero-actions">
                <Button variant="primary" href={hero.primaryCta.href} showArrow>
                  {hero.primaryCta.label}
                </Button>
                <Button variant="outline" href={hero.secondaryCta.href} showArrow>
                  {hero.secondaryCta.label}
                </Button>
              </div>

              <div className="in-hero-trust" aria-label="Sector credentials">
                {hero.trustPills.map((pill) => (
                  <span key={pill} className="in-trust-pill">
                    <span className="in-trust-dot" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
              <HeroSocialLinks />
            </div>
            <PriceCalculator mode="hero" />
          </div>
        </section>

        <IndustriesDirectory industries={INDUSTRIES_CATALOG} />

        <section className="section section--blush in-section" id="sector-standards">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{standards.eyebrow}</span>
              <h2>{standards.title}</h2>
              <p>{standards.lead}</p>
            </div>

            <div className="in-standards-grid">
              {standards.items.map((item) => (
                <article key={item.title} className="in-standard-card">
                  <div className="in-standard-icon" aria-hidden="true">
                    <img src={item.iconSrc} alt="" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--plum in-section" id="industries-cta">
          <div className="container">
            <div className="in-cta-box">
              <div>
                <span className="eyebrow">{ctaBanner.eyebrow}</span>
                <h2>{ctaBanner.title}</h2>
                <p>{ctaBanner.description}</p>
              </div>

              <div className="in-cta-actions">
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
