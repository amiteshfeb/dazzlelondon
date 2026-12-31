import type { Metadata } from 'next';
import Link from 'next/link';
import '@/styles/home.css';
import '@/styles/pages/locations.css';
import { Button, Footer, Header, HeroSocialLinks } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { PriceCalculator } from '@/components/home';
import { LocationsDirectory } from '@/components/locations';
import { LOCATIONS_CATALOG, LOCATIONS_OVERVIEW_DATA } from '@/data/locations';

export const metadata: Metadata = {
  title: 'Commercial Cleaning Locations | London & UK Hubs',
  description:
    'Discover Dazzle’s commercial and office cleaning coverage across 8 central London districts and 4 UK regional hubs—London HQ, Manchester, Leeds, and Birmingham.',
  alternates: {
    canonical: '/locations/',
  },
  openGraph: {
    title: 'Commercial Cleaning Locations | London & UK Hubs | Dazzle',
    description:
      'Headquartered in Shoreditch EC2A with dedicated supervisors across London commercial districts and regional UK hubs.',
    url: '/locations/',
    images: [
      {
        url: '/assets/img_1e766c26.webp',
        alt: 'Modern London commercial workspace served by Dazzle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Cleaning Locations | London & UK Hubs | Dazzle',
    description:
      'Headquartered in Shoreditch EC2A with dedicated supervisors across London commercial districts and regional UK hubs.',
    images: ['/assets/img_1e766c26.webp'],
  },
};

export default function LocationsPage() {
  const { hero, multiSiteBanner } = LOCATIONS_OVERVIEW_DATA;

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
                <span aria-current="page">Locations</span>
              </nav>

              <span className="eyebrow">{hero.eyebrow}</span>
              <h1>{hero.title}</h1>
              <p>{hero.lead}</p>

              <div className="lc-hero-actions">
                <Button variant="primary" href={hero.primaryCta.href} showArrow>
                  {hero.primaryCta.label}
                </Button>
                <Button variant="outline" href={hero.secondaryCta.href} showArrow>
                  {hero.secondaryCta.label}
                </Button>
              </div>

              <div className="lc-hero-trust" aria-label="Regional coverage highlights">
                {hero.trustPills.map((pill) => (
                  <span key={pill} className="lc-trust-pill">
                    <span className="lc-trust-dot" aria-hidden="true" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
              <HeroSocialLinks />
            </div>
            <PriceCalculator mode="hero" />
          </div>
        </section>

        <LocationsDirectory locations={LOCATIONS_CATALOG} />

        <section className="section section--dark lc-section" id="multi-site">
          <div className="container">
            <div className="lc-multisite-grid">
              <div className="lc-multisite-copy">
                <span className="eyebrow">{multiSiteBanner.eyebrow}</span>
                <h2>{multiSiteBanner.title}</h2>
                <p>{multiSiteBanner.description}</p>
                <div className="lc-multisite-actions">
                  <Button
                    variant="primary"
                    href={multiSiteBanner.primaryCta.href}
                    showArrow
                  >
                    {multiSiteBanner.primaryCta.label}
                  </Button>
                  <Button
                    variant="outline"
                    href={multiSiteBanner.secondaryCta.href}
                    showArrow
                  >
                    {multiSiteBanner.secondaryCta.label}
                  </Button>
                </div>
              </div>

              <div className="lc-multisite-panel">
                <ul className="lc-multisite-list">
                  {multiSiteBanner.highlights.map((item) => (
                    <li key={item}>
                      <span className="lc-check-badge" aria-hidden="true">
                        <svg
                          width="14"
                          height="14"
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
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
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
