'use client';

import { useState } from 'react';
import { Button } from '@/components/common';
import { Reveal } from '@/components/motion';
import { OFFICE_PROGRAMMES_DATA } from '@/data/office-cleaning';
import type { ProgrammeCategory } from '@/types/office-cleaning';
import { Programme3DIcon } from './OfficeCleaning3DArt';

export function OfficeProgrammesSection() {
  const [activeCategory, setActiveCategory] = useState<ProgrammeCategory>('all');
  const [activeProgrammeId, setActiveProgrammeId] = useState<string>(
    OFFICE_PROGRAMMES_DATA.programmes[0].id
  );

  const visibleProgrammes =
    activeCategory === 'all'
      ? OFFICE_PROGRAMMES_DATA.programmes
      : OFFICE_PROGRAMMES_DATA.programmes.filter(
          (item) => item.category === activeCategory
        );

  const activeProgramme =
    visibleProgrammes.find((item) => item.id === activeProgrammeId) ??
    visibleProgrammes[0];

  const handleCategoryChange = (category: ProgrammeCategory) => {
    setActiveCategory(category);
    const nextList =
      category === 'all'
        ? OFFICE_PROGRAMMES_DATA.programmes
        : OFFICE_PROGRAMMES_DATA.programmes.filter(
            (item) => item.category === category
          );

    if (
      nextList.length > 0 &&
      !nextList.some((item) => item.id === activeProgrammeId)
    ) {
      setActiveProgrammeId(nextList[0].id);
    }
  };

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
                onClick={() => handleCategoryChange(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="oc-studio-grid">
          <div
            className="oc-studio-list"
            role="group"
            aria-label="Select an office cleaning programme"
          >
            {visibleProgrammes.map((programme) => {
              const isSelected = programme.id === activeProgramme.id;
              return (
                <button
                  key={programme.id}
                  type="button"
                  className={
                    isSelected ? 'oc-studio-chip is-active' : 'oc-studio-chip'
                  }
                  aria-pressed={isSelected}
                  onClick={() => setActiveProgrammeId(programme.id)}
                >
                  <span className="oc-studio-chip-icon" aria-hidden="true">
                    <Programme3DIcon iconKey={programme.iconKey} size="sm" />
                  </span>
                  <span className="oc-studio-chip-copy">
                    <span className="oc-studio-chip-title">
                      {programme.title}
                    </span>
                    <span className="oc-studio-chip-meta">
                      {programme.categoryLabel}
                    </span>
                  </span>
                  <span className="oc-studio-chip-tag">{programme.tag}</span>
                </button>
              );
            })}
          </div>

          <article className="oc-studio-preview" aria-live="polite">
            <div className="oc-studio-preview-top">
              <div className="oc-studio-badges">
                <span className="oc-prog-tag">{activeProgramme.tag}</span>
                <span className="oc-prog-tag oc-prog-tag--plum">
                  {activeProgramme.categoryLabel}
                </span>
              </div>
            </div>

            <figure className="oc-photo-frame oc-photo-frame--clay oc-studio-photo">
              <div className="oc-photo-media">
                <img
                  src={activeProgramme.image.src}
                  alt={activeProgramme.image.alt}
                  width={activeProgramme.image.width}
                  height={activeProgramme.image.height}
                  loading="lazy"
                  decoding="async"
                  className={
                    activeProgramme.image.focal === 'portrait'
                      ? 'oc-photo-img oc-photo-img--portrait'
                      : 'oc-photo-img'
                  }
                />
              </div>
              {activeProgramme.image.caption && (
                <figcaption className="oc-photo-caption">
                  {activeProgramme.image.caption}
                </figcaption>
              )}
            </figure>

            <h3>{activeProgramme.title}</h3>
            <p className="oc-studio-desc">{activeProgramme.description}</p>

            <ul className="oc-studio-highlights">
              {activeProgramme.highlights.map((highlight) => (
                <li key={highlight}>
                  <span className="oc-studio-check" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <path
                        d="M2.5 6.8L5.3 9.5L10.5 3.8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="oc-studio-footer">
              <Button variant="primary" href="#quote" showArrow>
                Include in my quote
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
