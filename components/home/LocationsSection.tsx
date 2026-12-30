'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/common';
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
    <section className="section section--alt locations-modern" id={LOCATIONS_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{LOCATIONS_DATA.eyebrow}</span>
          <h2>Commercial &amp; office cleaning across <span className="pink-text">London and the UK</span></h2>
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
                  <Link
                    href={`/locations/london/${district.slug === "kings-cross" ? "kings-cross-euston" : district.slug === "stratford" ? "stratford-olympic-park" : district.slug}/`}
                    className="card-link"
                  >
                    Explore area <CardArrowSvg />
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <Reveal className="nationwide-banner">
          <div className="nationwide-icon" aria-hidden="true">
            <svg viewBox="0 0 110 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '92px', height: '100px' }}>
              <defs>
                <radialGradient id="londonGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff4fa3" stopOpacity="1" />
                  <stop offset="45%" stopColor="#ee2679" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ee2679" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Stylized dotted UK & Ireland silhouette */}
              {[
                // Scotland
                [56,14],[62,14],[52,20],[58,20],[64,20],[48,26],[54,26],[60,26],[66,26],
                [46,32],[52,32],[58,32],[64,32],[48,38],[54,38],[60,38],
                // Northern England & North Wales
                [50,44],[56,44],[62,44],[68,44],[48,50],[54,50],[60,50],[66,50],[72,50],
                // Midlands & East Anglia
                [46,56],[52,56],[58,56],[64,56],[70,56],[76,56],[44,62],[50,62],[56,62],[62,62],[68,62],[74,62],[80,62],
                [48,68],[54,68],[60,68],[66,68],[72,68],[78,68],[84,68],
                // Wales & South England
                [38,68],[42,74],[48,74],[54,74],[60,74],[66,74],[72,74],[78,74],[82,74],
                [38,80],[44,80],[50,80],[56,80],[62,80],[68,80],[74,80],[80,80],
                [34,86],[40,86],[46,86],[52,86],[58,86],[64,86],[70,86],[76,86],
                [28,92],[34,92],[40,92],[46,92],[52,92],[58,92],[64,92],[70,92],
                [24,98],[30,98],[36,98],
                // Ireland
                [22,52],[28,52],[18,58],[24,58],[30,58],[16,64],[22,64],[28,64],
                [16,70],[22,70],[28,70],[18,76],[24,76],[20,82]
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="1.9" fill="#d8a8ff" fillOpacity="0.82" />
              ))}
              {/* Glowing London beacon */}
              <circle cx="71" cy="83" r="14" fill="url(#londonGlow)" />
              <circle cx="71" cy="83" r="4" fill="#ffffff" />
              <circle cx="71" cy="83" r="6.5" stroke="#ff66b2" strokeWidth="1.2" opacity="0.8" />
            </svg>
          </div>
          <div className="nationwide-copy"><h3>Nationwide coverage <span>across the UK</span></h3><p>Trusted commercial &amp; office cleaning services in cities and towns nationwide, with the same high standards, dedicated teams and responsive support, wherever you are.</p></div>
          <div className="nationwide-benefits">
            {[
              ['UK-wide coverage','M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],
              ['Dedicated local teams','M2 21v-2a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'],
              ['Consistent high standards','M12 3 3 7v5c0 5 4 8 9 10 5-2 9-5 9-10V7l-9-4ZM8 12l3 3 5-6'],
            ].map(([label,path])=><div key={label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg><strong>{label}</strong></div>)}
          </div>
        </Reveal>
        <div className="locations-cta-wrap"><Button variant="primary" href="/locations/" showArrow>Explore all UK locations</Button></div>

      </div>
    </section>
  );
}
