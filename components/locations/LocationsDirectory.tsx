'use client';

import { useState } from 'react';
import { Button } from '@/components/common';
import { LOCATIONS_CATALOG, LOCATIONS_OVERVIEW_DATA } from '@/data/locations';
import type { LocationEntry, LocationKind } from '@/types/locations';

type LocationFilter = 'all' | LocationKind;

export interface LocationsDirectoryProps {
  locations?: LocationEntry[];
}

export function LocationsDirectory({
  locations = LOCATIONS_CATALOG,
}: LocationsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<LocationFilter>('all');

  const ukHubs = locations.filter((loc) => loc.kind === 'uk-hub');
  const londonDistricts = locations.filter(
    (loc) => loc.kind === 'london-district'
  );

  const filters: { id: LocationFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Locations', count: locations.length },
    { id: 'uk-hub', label: 'UK Regional Hubs', count: ukHubs.length },
    {
      id: 'london-district',
      label: 'London Districts',
      count: londonDistricts.length,
    },
  ];

  const showUkHubs = activeFilter === 'all' || activeFilter === 'uk-hub';
  const showDistricts =
    activeFilter === 'all' || activeFilter === 'london-district';

  return (
    <section className="section lc-section" id="locations-directory">
      <div className="container">
        <div
          className="lc-filter-row"
          role="group"
          aria-label="Filter locations by UK hubs or London districts"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className={
                  isActive ? 'lc-filter-btn is-active' : 'lc-filter-btn'
                }
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="lc-filter-count">{filter.count}</span>
              </button>
            );
          })}
        </div>

        {showUkHubs && (
          <div className="lc-group">
            <div className="lc-group-head">
              <span className="eyebrow">
                {LOCATIONS_OVERVIEW_DATA.ukHubsSection.eyebrow}
              </span>
              <h2>{LOCATIONS_OVERVIEW_DATA.ukHubsSection.title}</h2>
              <p>{LOCATIONS_OVERVIEW_DATA.ukHubsSection.description}</p>
            </div>

            <div className="lc-hubs-grid">
              {ukHubs.map((location) => (
                <article key={location.slug} className="lc-card">
                  <div className="lc-card-media">
                    <img
                      src={location.heroImage.src}
                      alt={location.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    {location.hq && <span className="lc-hq-pill">HQ</span>}
                    <span className="lc-postcode-pill">
                      {location.postcodes}
                    </span>
                  </div>

                  <div className="lc-card-body">
                    <span className="lc-card-region">
                      {location.regionLabel}
                    </span>
                    <h3>{location.name}</h3>
                    <p className="lc-card-summary">{location.summary}</p>
                    {location.officeAddress && (
                      <p className="lc-card-address">{location.officeAddress}</p>
                    )}
                    <div className="lc-card-meta">
                      <span className="lc-meta-dot" aria-hidden="true" />
                      <span>{location.localTeamCount}</span>
                    </div>
                    <Button
                      variant="link"
                      href={`/locations/${location.slug}`}
                      showArrow
                    >
                      Explore {location.name}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {showDistricts && (
          <div className="lc-group">
            <div className="lc-group-head">
              <span className="eyebrow">
                {LOCATIONS_OVERVIEW_DATA.londonDistrictsSection.eyebrow}
              </span>
              <h2>{LOCATIONS_OVERVIEW_DATA.londonDistrictsSection.title}</h2>
              <p>
                {LOCATIONS_OVERVIEW_DATA.londonDistrictsSection.description}
              </p>
            </div>

            <div className="lc-districts-grid">
              {londonDistricts.map((location) => (
                <article key={location.slug} className="lc-card">
                  <div className="lc-card-media">
                    <img
                      src={location.heroImage.src}
                      alt={location.heroImage.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="lc-postcode-pill">
                      {location.postcodes}
                    </span>
                  </div>

                  <div className="lc-card-body">
                    <span className="lc-card-region">
                      {location.regionLabel}
                    </span>
                    <h3>{location.name}</h3>
                    <p className="lc-card-summary">{location.summary}</p>
                    <div className="lc-card-meta">
                      <span className="lc-meta-dot" aria-hidden="true" />
                      <span>{location.localTeamCount}</span>
                    </div>
                    <Button
                      variant="link"
                      href={`/locations/${location.slug}`}
                      showArrow
                    >
                      View {location.name}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
