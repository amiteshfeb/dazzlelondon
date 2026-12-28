'use client';

import { useState } from 'react';
import { Button } from '@/components/common';
import { INDUSTRIES_CATALOG, INDUSTRIES_OVERVIEW_DATA } from '@/data/industries';
import type { IndustryCategory, IndustryEntry } from '@/types/industries';

type IndustryFilter = 'all' | IndustryCategory;

export interface IndustriesDirectoryProps {
  industries?: IndustryEntry[];
}

export function IndustriesDirectory({
  industries = INDUSTRIES_CATALOG,
}: IndustriesDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<IndustryFilter>('all');

  const corporateCount = industries.filter((i) => i.category === 'corporate').length;
  const publicRetailCount = industries.filter(
    (i) => i.category === 'public-retail'
  ).length;
  const specialistCount = industries.filter(
    (i) => i.category === 'specialist'
  ).length;

  const filters: { id: IndustryFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Sectors', count: industries.length },
    { id: 'corporate', label: 'Corporate & Workspace', count: corporateCount },
    { id: 'public-retail', label: 'Public & Retail', count: publicRetailCount },
    { id: 'specialist', label: 'Specialist & High-Security', count: specialistCount },
  ];

  const visibleIndustries =
    activeFilter === 'all'
      ? industries
      : industries.filter((industry) => industry.category === activeFilter);

  return (
    <section className="section in-section" id="industries-directory">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">
            {INDUSTRIES_OVERVIEW_DATA.directoryHeading.eyebrow}
          </span>
          <h2>{INDUSTRIES_OVERVIEW_DATA.directoryHeading.title}</h2>
          <p>{INDUSTRIES_OVERVIEW_DATA.directoryHeading.description}</p>
        </div>

        <div
          className="in-filter-row"
          role="group"
          aria-label="Filter industries and sectors"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={isActive ? 'in-filter-btn is-active' : 'in-filter-btn'}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="in-filter-count">{filter.count}</span>
              </button>
            );
          })}
        </div>

        <div className="in-grid">
          {visibleIndustries.map((industry) => (
            <article key={industry.slug} className="in-card">
              <div className="in-card-media">
                <img
                  src={industry.heroImage.src}
                  alt={industry.heroImage.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="in-card-badges">
                  <span className="in-cat-badge">{industry.categoryLabel}</span>
                  {industry.badge && (
                    <span className="in-promo-badge">{industry.badge}</span>
                  )}
                </div>
              </div>

              <div className="in-card-body">
                <div className="in-card-title-row">
                  <span className="in-card-icon" aria-hidden="true">
                    <img src={industry.iconSrc} alt="" />
                  </span>
                  <h3>{industry.title}</h3>
                </div>

                <p className="in-card-summary">{industry.summary}</p>

                <div className="in-card-meta">
                  <span>
                    <span className="in-meta-dot" aria-hidden="true" />
                    {industry.complianceLevel}
                  </span>
                  <span>
                    <span className="in-meta-dot" aria-hidden="true" />
                    {industry.mobilisation}
                  </span>
                </div>

                <Button
                  variant="link"
                  href={`/industries/${industry.slug}`}
                  showArrow
                >
                  Explore Sector
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
