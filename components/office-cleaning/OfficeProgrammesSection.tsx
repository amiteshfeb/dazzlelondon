'use client';

import { useState } from 'react';
import { Reveal } from '@/components/motion';
import { OFFICE_PROGRAMMES_DATA } from '@/data/office-cleaning';
import type { ProgrammeCategory } from '@/types/office-cleaning';

const PROGRAMME_IMAGES: Record<string, string> = {
  'daily-periodic': 'https://dazzle.london/wp-content/uploads/2026/01/person-taking-care-office-cleaning-1200x675.jpg',
  'desk-workstation': 'https://dazzle.london/wp-content/uploads/2026/01/person-taking-care-office-cleaning-1200x675.jpg',
  'kitchen-breakout': 'https://dazzle.london/wp-content/uploads/2026/01/people-taking-care-office-cleaning-1024x681.jpg',
  'washroom-consumables': 'https://dazzle.london/wp-content/uploads/2026/01/Commercial-Office-Retail-School-Cleaning-Professionals-in-London-1024x576.jpg',
  'carpet-upholstery': 'https://dazzle.london/wp-content/uploads/2026/01/Commercial-Office-Retail-School-Cleaning-Professionals-in-London-1024x576.jpg',
  'hard-floor': 'https://dazzle.london/wp-content/uploads/2026/01/people-taking-care-office-cleaning-1024x681.jpg',
  'internal-windows': 'https://dazzle.london/wp-content/uploads/2026/01/Window-Cleaning-Images-768x1151.jpg',
  'waste-recycling': 'https://dazzle.london/wp-content/uploads/2026/01/people-taking-care-office-cleaning-1024x681.jpg',
};

export function OfficeProgrammesSection() {
  const [activeCategory, setActiveCategory] = useState<ProgrammeCategory>('all');

  const visibleProgrammes =
    activeCategory === 'all'
      ? OFFICE_PROGRAMMES_DATA.programmes
      : OFFICE_PROGRAMMES_DATA.programmes.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="section oc-section">
      <div className="container">
        <Reveal className="oc-prog-head">
          <div className="oc-prog-head-copy">
            <span className="eyebrow">{OFFICE_PROGRAMMES_DATA.eyebrow}</span>
            <h2>{OFFICE_PROGRAMMES_DATA.title}</h2>
            <p>{OFFICE_PROGRAMMES_DATA.subtitle}</p>
          </div>
        </Reveal>

        <div
          className="oc-filter-bar"
          role="group"
          aria-label="Filter office cleaning programme areas"
        >
          {OFFICE_PROGRAMMES_DATA.filters.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={
                  isActive ? 'oc-filter-pill is-active' : 'oc-filter-pill'
                }
                aria-pressed={isActive}
                onClick={() => setActiveCategory(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="oc-prog-grid">
          {visibleProgrammes.map((programme) => (
            <article key={programme.id} className="oc-clay-card oc-prog-card">
              <div className="oc-prog-image-wrap">
                <img src={PROGRAMME_IMAGES[programme.id]} alt={`${programme.title} for London offices`} loading="lazy" />
                <span className="oc-prog-image-sparkle" aria-hidden="true">✦</span>
              </div>
              <div className="oc-prog-card-top">
                <span className="oc-prog-tag">{programme.tag}</span>
              </div>
              <h3>{programme.title}</h3>
              <p>{programme.description}</p>
              <span className="oc-prog-cat-label">{programme.categoryLabel}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
