'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/common';
import {
  LOCATIONS_CATALOG,
  LOCATIONS_OVERVIEW_DATA,
  LONDON_AREAS_DIRECTORY,
  getLocationHref,
  LONDON_AREA_REGIONS,
} from '@/data/locations';
import type {
  LocationEntry,
  LocationKind,
  LondonSubRegionId,
} from '@/types/locations';

type LocationFilter = 'all' | LocationKind;

const AREA_BATCH_SIZE = 3;
const AUTO_LOAD_COOLDOWN_MS = 300;

export interface LocationsDirectoryProps {
  locations?: LocationEntry[];
}

export function LocationsDirectory({
  locations = LOCATIONS_CATALOG,
}: LocationsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<LocationFilter>('all');
  const [activeRegion, setActiveRegion] = useState<LondonSubRegionId>('all');
  const [visibleAreaCount, setVisibleAreaCount] = useState<number>(AREA_BATCH_SIZE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const scrolledSinceResetRef = useRef<boolean>(false);
  const isIntersectingRef = useRef<boolean>(false);
  const wasIntersectingRef = useRef<boolean>(false);
  const lastAutoLoadAtRef = useRef<number>(0);
  const lastAutoLoadScrollYRef = useRef<number>(0);

  const ukHubs = useMemo(
    () => locations.filter((loc) => loc.kind === 'uk-hub'),
    [locations]
  );
  const londonDistricts = useMemo(
    () => locations.filter((loc) => loc.kind === 'london-district'),
    [locations]
  );

  const filteredAreas = useMemo(() => {
    if (activeRegion === 'all') {
      return LONDON_AREAS_DIRECTORY;
    }
    return LONDON_AREAS_DIRECTORY.filter(
      (area) => area.regionId === activeRegion
    );
  }, [activeRegion]);

  const visibleAreas = useMemo(
    () => filteredAreas.slice(0, visibleAreaCount),
    [filteredAreas, visibleAreaCount]
  );

  const hasMoreAreas = visibleAreas.length < filteredAreas.length;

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

  const handleLoadMoreAreas = useCallback(() => {
    lastAutoLoadAtRef.current = Date.now();
    lastAutoLoadScrollYRef.current =
      typeof window !== 'undefined' ? window.scrollY : 0;
    wasIntersectingRef.current = true;
    setVisibleAreaCount((count) =>
      Math.min(count + AREA_BATCH_SIZE, filteredAreas.length)
    );
  }, [filteredAreas.length]);

  const handleFilterChange = (filterId: LocationFilter) => {
    setActiveFilter(filterId);
    scrolledSinceResetRef.current = false;
    isIntersectingRef.current = false;
    wasIntersectingRef.current = false;
    lastAutoLoadScrollYRef.current =
      typeof window !== 'undefined' ? window.scrollY : 0;
  };

  const handleRegionChange = (regionId: LondonSubRegionId) => {
    setActiveRegion(regionId);
    setVisibleAreaCount(AREA_BATCH_SIZE);
    scrolledSinceResetRef.current = false;
    isIntersectingRef.current = false;
    wasIntersectingRef.current = false;
    lastAutoLoadScrollYRef.current =
      typeof window !== 'undefined' ? window.scrollY : 0;
  };

  useEffect(() => {
    if (!showDistricts || !hasMoreAreas) {
      isIntersectingRef.current = false;
      wasIntersectingRef.current = false;
      return;
    }

    lastAutoLoadScrollYRef.current =
      typeof window !== 'undefined' ? window.scrollY : 0;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const triggerAutoLoad = () => {
      const now = Date.now();
      if (now - lastAutoLoadAtRef.current < AUTO_LOAD_COOLDOWN_MS) {
        return;
      }
      lastAutoLoadAtRef.current = now;
      lastAutoLoadScrollYRef.current =
        typeof window !== 'undefined' ? window.scrollY : 0;
      wasIntersectingRef.current = true;
      setVisibleAreaCount((count) =>
        Math.min(count + AREA_BATCH_SIZE, filteredAreas.length)
      );
    };

    const handleScroll = () => {
      scrolledSinceResetRef.current = true;
      if (
        isIntersectingRef.current &&
        (!wasIntersectingRef.current ||
          window.scrollY > lastAutoLoadScrollYRef.current + 60)
      ) {
        triggerAutoLoad();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    if (typeof IntersectionObserver === 'undefined') {
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const intersecting = Boolean(entry?.isIntersecting);
        isIntersectingRef.current = intersecting;

        if (!intersecting) {
          wasIntersectingRef.current = false;
          return;
        }

        if (scrolledSinceResetRef.current && !wasIntersectingRef.current) {
          triggerAutoLoad();
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showDistricts, hasMoreAreas, filteredAreas.length, activeRegion]);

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
                onClick={() => handleFilterChange(filter.id)}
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
                      href={getLocationHref(location.slug)}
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
                      href={getLocationHref(location.slug)}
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

        {showDistricts && (
          <div className="lc-group lc-areas-group" id="london-areas">
            <div className="lc-group-head">
              <span className="eyebrow">Complete Greater London Coverage</span>
              <h2>All 49 London &amp; Surrounding Areas</h2>
              <p>
                Browse every London and commuter-belt commercial area served by
                our district supervisors. Filter by sub-region or scroll to load
                areas three at a time.
              </p>
            </div>

            <div
              className="lc-areas-filter-row"
              role="group"
              aria-label="Filter London areas by sub-region"
            >
              {LONDON_AREA_REGIONS.map((region) => {
                const isActive = activeRegion === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    className={
                      isActive
                        ? 'lc-areas-filter-btn is-active'
                        : 'lc-areas-filter-btn'
                    }
                    aria-pressed={isActive}
                    onClick={() => handleRegionChange(region.id)}
                  >
                    <span>
                      {region.label} ({region.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lc-areas-grid">
              {visibleAreas.map((area) => (
                <article key={area.slug} className="lc-area-card">
                  <div className="lc-area-card-top">
                    <span className="lc-area-region-tag">
                      {area.regionLabel}
                    </span>
                    <span className="lc-area-postcode">
                      {area.postcodeHint}
                    </span>
                  </div>

                  <h3>{area.name}</h3>

                  <div className="lc-area-actions">
                    <Link href={area.href} className="lc-area-link">
                      <span>District Hub</span>
                      <svg
                        width="14"
                        height="14"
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
                    <Link href={area.quoteHref} className="lc-area-quote-link">
                      Get Quote
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="lc-load-more-wrap">
              <p className="lc-areas-status" role="status" aria-live="polite">
                Showing {visibleAreas.length} of {filteredAreas.length} London
                areas
              </p>

              {hasMoreAreas && (
                <>
                  <div
                    ref={sentinelRef}
                    className="lc-areas-sentinel"
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    className="btn btn--outline-dark lc-load-more-btn"
                    onClick={handleLoadMoreAreas}
                  >
                    Load 3 more areas
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
