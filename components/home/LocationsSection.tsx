'use client';

import { useState } from 'react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { LOCATIONS_DATA } from '@/data/home';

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
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
