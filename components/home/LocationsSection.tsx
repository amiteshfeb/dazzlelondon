'use client';

import { useState } from 'react';
import { LOCATIONS_DATA } from '@/data/home';

export function LocationsSection() {
  const [activeArea, setActiveArea] = useState<string>(
    LOCATIONS_DATA.defaultArea
  );

  return (
    <section className="section section--alt" id={LOCATIONS_DATA.id}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{LOCATIONS_DATA.eyebrow}</span>
          <h2>{LOCATIONS_DATA.title}</h2>
          <p>{LOCATIONS_DATA.description}</p>
        </div>

        <div className="district-chips">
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
        </div>

        <div className="districts-grid">
          {LOCATIONS_DATA.districts.map((district) => {
            const isActive = activeArea === district.area;
            return (
              <div
                key={district.area}
                className={isActive ? 'district-card active' : 'district-card'}
                data-area={district.area}
              >
                <h4>{district.name}</h4>
                <p>{district.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
