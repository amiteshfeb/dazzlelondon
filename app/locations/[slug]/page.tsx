import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/styles/pages/location-detail.css';
import { Button, Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  getLocationBySlug,
  getRelatedLocations,
  LOCATIONS_CATALOG,
  LONDON_KEY_AREA_HREFS,
} from '@/data/locations';
import { getServiceBySlug } from '@/data/services';
import type { ServiceEntry } from '@/types/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS_CATALOG.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `/locations/${location.slug}`,
    },
    openGraph: {
      title: `${location.metaTitle} | Dazzle`,
      description: location.metaDescription,
      url: `/locations/${location.slug}`,
      images: [
        {
          url: location.heroImage.src,
          alt: location.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${location.metaTitle} | Dazzle`,
      description: location.metaDescription,
      images: [location.heroImage.src],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const popularServices = location.popularServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is ServiceEntry => Boolean(item));

  const nearbyLocations = getRelatedLocations(location.slug);
  const quoteHref = `/contact?location=${location.slug}`;

  return (
    <>
      <Header variant="solid" ctaHref="/contact" />
      <main id="top">
        <section className="page-hero ld-section">
          <div className="container">
            <div className="ld-hero-grid">
              <div className="page-hero-content">
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/locations">Locations</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{location.name}</span>
                </nav>

                <span className="eyebrow">
                  {location.regionLabel} · {location.postcodes}
                </span>
                <h1>Commercial &amp; Office Cleaning in {location.name}</h1>
                <p>{location.lead}</p>

                <div className="ld-hero-actions">
                  <Button variant="primary" href={quoteHref} showArrow>
                    Get a Free Quote
                  </Button>
                  <Button variant="outline" href="/locations" showArrow>
                    All Locations
                  </Button>
                </div>
              </div>

              <div className="ld-hero-media">
                <figure className="ld-hero-frame">
                  <div className="ld-hero-img-wrap">
                    <img
                      src={location.heroImage.src}
                      alt={location.heroImage.alt}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </figure>

                <div className="ld-stats-strip">
                  <div className="ld-stat-card">
                    <span className="ld-stat-label">Local Capacity</span>
                    <span className="ld-stat-value">{location.localTeamCount}</span>
                  </div>
                  <div className="ld-stat-card">
                    <span className="ld-stat-label">Response SLA</span>
                    <span className="ld-stat-value">{location.responseTime}</span>
                  </div>
                  <div className="ld-stat-card">
                    <span className="ld-stat-label">Mobilisation</span>
                    <span className="ld-stat-value">{location.mobilisation}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section ld-section" id="local-coverage">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{location.heroEyebrow}</span>
              <h2>Local coverage &amp; workplace standards</h2>
              <p>{location.summary}</p>
            </div>

            <div className="ld-coverage-layout">
              <aside className="ld-areas-panel">
                <div>
                  <h3>Key Neighbourhoods &amp; Postcodes</h3>
                  <div className="ld-areas-pills" style={{ marginTop: '14px' }}>
                    {location.keyAreas.map((area) => {
                      const areaHref =
                        location.slug === 'london'
                          ? LONDON_KEY_AREA_HREFS[area]
                          : undefined;

                      return areaHref ? (
                        <Link
                          key={area}
                          href={areaHref}
                          className="ld-area-pill ld-area-pill--link"
                        >
                          <span>{area}</span>
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Link>
                      ) : (
                        <span key={area} className="ld-area-pill">
                          {area}
                        </span>
                      );
                    })}
                  </div>
                  {location.slug === 'london' && (
                    <Link
                      href="/locations#london-areas"
                      className="ld-areas-cta"
                    >
                      Browse all 49 London areas →
                    </Link>
                  )}
                </div>

                {location.officeAddress && (
                  <div className="ld-office-box">
                    <span className="ld-office-eyebrow">
                      {location.hq ? 'Dazzle Headquarters' : 'Regional Office Hub'}
                    </span>
                    <p className="ld-office-address">{location.officeAddress}</p>
                  </div>
                )}

                <div className="ld-sectors-block">
                  <h4>Sectors Supported in {location.name}</h4>
                  <div className="ld-areas-pills">
                    {location.sectors.map((sector) => (
                      <span key={sector} className="ld-area-pill">
                        {sector}
                      </span>
                    ))}
                  </div>
                </div>
              </aside>

              <div className="ld-highlights-grid">
                {location.localHighlights.map((highlight, idx) => (
                  <article key={highlight.title} className="ld-highlight-card">
                    <span className="ld-highlight-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--blush ld-section" id="available-services">
          <div className="container">
            <div className="ld-services-head">
              <div>
                <span className="eyebrow">Tailored Services</span>
                <h2>Available services in {location.name}</h2>
                <p>
                  Combine daily office cleaning with daytime porters, washroom
                  consumables, glazing, and workplace wellbeing under one account.
                </p>
              </div>
              <Button variant="outline-dark" href="/services" showArrow>
                View all services
              </Button>
            </div>

            <div className="ld-services-grid">
              {popularServices.map((svc) => (
                <article key={svc.slug} className="ld-service-card">
                  <div className="ld-service-media">
                    <img
                      src={svc.heroImage.src}
                      alt={svc.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ld-service-body">
                    <span className="ld-service-cat">{svc.categoryLabel}</span>
                    <h3>{svc.title}</h3>
                    <p>{svc.summary}</p>
                    <Button
                      variant="link"
                      href={`/services/${svc.slug}`}
                      showArrow
                    >
                      Explore {svc.shortTitle}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ld-section" id="location-faqs">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Local FAQs</span>
              <h2>Questions about {location.name} coverage</h2>
              <p>
                Operational details, mobilisation timelines, and local support
                for {location.name} workplaces.
              </p>
            </div>

            <div className="ld-faq-list">
              {location.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="ld-faq-item"
                  open={idx === 0}
                >
                  <summary className="ld-faq-summary">
                    <span>{faq.question}</span>
                    <span className="ld-faq-chevron" aria-hidden="true">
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
                  <div className="ld-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="ld-nearby-head">
              <div>
                <span className="eyebrow">Nearby Areas</span>
                <h2>Other districts &amp; regional hubs</h2>
              </div>
              <Button variant="outline-dark" href="/locations" showArrow>
                All Locations
              </Button>
            </div>

            <div className="ld-nearby-grid">
              {nearbyLocations.map((nearby) => (
                <article key={nearby.slug} className="ld-nearby-card">
                  <div className="ld-nearby-media">
                    <img
                      src={nearby.heroImage.src}
                      alt={nearby.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ld-nearby-body">
                    <span className="ld-nearby-region">{nearby.regionLabel}</span>
                    <h3>{nearby.name}</h3>
                    <p>{nearby.summary}</p>
                    <Button
                      variant="link"
                      href={`/locations/${nearby.slug}`}
                      showArrow
                    >
                      Explore {nearby.name}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--plum ld-section" id="location-cta">
          <div className="container">
            <div className="ld-cta-box">
              <div>
                <span className="eyebrow">Complimentary Site Survey</span>
                <h2>Book a workspace survey in {location.name}</h2>
                <p>
                  Speak with our team for a fast estimate within 30 minutes and
                  a tailored cleaning specification for your building.
                </p>
              </div>
              <div className="ld-cta-actions">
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
