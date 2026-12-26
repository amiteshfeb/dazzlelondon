'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { LOCATIONS_DATA } from '@/data/home';

function CardArrowSvg() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LocationsSection() {
  const [activeArea, setActiveArea] = useState<string>(
    LOCATIONS_DATA.defaultArea
  );

  return (
    <section className="section section--alt" id={LOCATIONS_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{LOCATIONS_DATA.eyebrow}</span>
          <h2>{LOCATIONS_DATA.title}</h2>
          <p>{LOCATIONS_DATA.description}</p>
          <div className="locations-cta-wrap">
            <Link href="/locations" className="card-link">
              View all locations <CardArrowSvg />
            </Link>
          </div>
        </Reveal>

        <Reveal className="district-chips" delay={0.08}>
          {LOCATIONS_DATA.districts.map((district) => {
            const isActive = activeArea === district.area;
            return (
              <button
                key={district.area}
                type="button"
                className={isActive ? 'district-chip active' : 'district-chip'}
                data-area={district.area}
                aria-pressed={isActive}
                onClick={() => setActiveArea(district.area)}
              >
                {district.name}
              </button>
            );
          })}
        </Reveal>

        <Stagger className="districts-grid" staggerDelay={0.05}>
          {LOCATIONS_DATA.districts.map((district) => {
            const isActive = activeArea === district.area;
            return (
              <StaggerItem
                key={district.area}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className={isActive ? 'district-card active' : 'district-card'}
                  data-area={district.area}
                >
                  <h4>{district.name}</h4>
                  <p>{district.description}</p>
                  <Link
                    href={`/locations/${district.slug}`}
                    className="card-link"
                  >
                    Explore area <CardArrowSvg />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
