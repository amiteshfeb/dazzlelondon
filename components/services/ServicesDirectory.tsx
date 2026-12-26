'use client';

import { useState } from 'react';
import { Button } from '@/components/common';
import { SERVICES_CATALOG, SERVICES_OVERVIEW_DATA } from '@/data/services';
import type { ServiceCategory, ServiceEntry } from '@/types/services';

type ServiceFilter = 'all' | ServiceCategory;

export interface ServicesDirectoryProps {
  services?: ServiceEntry[];
}

export function ServicesDirectory({
  services = SERVICES_CATALOG,
}: ServicesDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('all');

  const cleaningCount = services.filter((s) => s.category === 'cleaning').length;
  const auxiliaryCount = services.filter((s) => s.category === 'auxiliary').length;

  const filters: { id: ServiceFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Services', count: services.length },
    { id: 'cleaning', label: 'Core Cleaning', count: cleaningCount },
    { id: 'auxiliary', label: 'Auxiliary & Wellbeing', count: auxiliaryCount },
  ];

  const visibleServices =
    activeFilter === 'all'
      ? services
      : services.filter((service) => service.category === activeFilter);

  return (
    <section className="section sv-section" id="services-directory">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            {SERVICES_OVERVIEW_DATA.directoryHeading.eyebrow}
          </span>
          <h2>{SERVICES_OVERVIEW_DATA.directoryHeading.title}</h2>
          <p>{SERVICES_OVERVIEW_DATA.directoryHeading.description}</p>
        </div>

        <div
          className="sv-filter-row"
          role="group"
          aria-label="Filter cleaning and workplace services"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={isActive ? 'sv-filter-btn is-active' : 'sv-filter-btn'}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="sv-filter-count">{filter.count}</span>
              </button>
            );
          })}
        </div>

        <div className="sv-grid">
          {visibleServices.map((service) => (
            <article key={service.slug} className="sv-card">
              <div className="sv-card-media">
                <img
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="sv-card-badges">
                  <span className="sv-cat-badge">{service.categoryLabel}</span>
                  {service.badge && (
                    <span className="sv-promo-badge">{service.badge}</span>
                  )}
                </div>
              </div>

              <div className="sv-card-body">
                <div className="sv-card-title-row">
                  <span className="sv-card-icon" aria-hidden="true">
                    <img src={service.iconSrc} alt="" />
                  </span>
                  <h3>{service.title}</h3>
                </div>

                <p className="sv-card-summary">{service.summary}</p>

                <div className="sv-card-meta">
                  <span>
                    <span className="sv-meta-dot" aria-hidden="true" />
                    {service.startingFrom}
                  </span>
                  <span>
                    <span className="sv-meta-dot" aria-hidden="true" />
                    {service.mobilisation}
                  </span>
                </div>

                <Button
                  variant="link"
                  href={`/services/${service.slug}`}
                  showArrow
                >
                  Learn More
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
