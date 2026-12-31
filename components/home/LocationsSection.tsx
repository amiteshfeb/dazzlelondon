'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/common';
import { Reveal } from '@/components/motion';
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

const DISTRICT_SEO: Record<string, { postcodes: string; blurb: string; highlights: string[] }> = {
  city: {
    postcodes: 'EC1, EC2, EC3, EC4',
    blurb:
      'Our teams clean law firms, banks, and multi-tenant offices around Bank, Moorgate, and Liverpool Street every day. Most sites run early morning or evening shifts, with daytime porters available if you need cover during office hours.',
    highlights: ['Daily office cleaning', 'Daytime porters', 'Security-vetted teams'],
  },
  shoreditch: {
    postcodes: 'EC1V, EC2A, E1, E2',
    blurb:
      'We look after tech offices, creative studios, and co-working spaces across Shoreditch and Old Street. Shifts are timed around hybrid working days so your space is spotless before people come in.',
    highlights: ['Eco-friendly products', 'Co-working & studios', 'Evening & weekend cleans'],
  },
  'west-end': {
    postcodes: 'W1, WC2, SW1Y',
    blurb:
      'From Mayfair head offices to Soho agencies and retail showrooms, we keep front-of-house areas, meeting rooms, and glass partitions clean before you open for the day.',
    highlights: ['Flagship retail care', 'Window & glass care', 'Dedicated account manager'],
  },
  'canary-wharf': {
    postcodes: 'E14, E16',
    blurb:
      'For larger floors and Grade-A buildings in Canary Wharf and Docklands, we provide full-time cleaning crews, washroom restocking, and live attendance tracking so facilities teams always know who is on site.',
    highlights: ['Multi-floor towers', 'Live SLA reporting', 'Washroom consumables'],
  },
  south: {
    postcodes: 'SE1, SW1, SW8',
    blurb:
      'We cover offices across Victoria, London Bridge, Bermondsey, Vauxhall, and Nine Elms. Contracts are straightforward, with regular spot checks and the same reliable team each week.',
    highlights: ['Carpet & floor care', 'Flexible contracts', 'ISO-compliant standards'],
  },
  holborn: {
    postcodes: 'WC1, WC2',
    blurb:
      'Chambers, consultancies, and accountancy firms around Holborn and Chancery Lane rely on us for quiet, thorough out-of-hours cleaning and quick boardroom turnarounds between client meetings.',
    highlights: ['Legal & advisory offices', 'Boardroom turnarounds', 'Vetted local operatives'],
  },
  'kings-cross': {
    postcodes: 'N1C, NW1',
    blurb:
      'Busy offices near King’s Cross, St Pancras, and Euston get daily desk and kitchen cleaning, regular washroom checks, and monthly walkthrough reports with your account manager.',
    highlights: ['Corporate HQs', 'Touchpoint sanitisation', 'Monthly quality audits'],
  },
  stratford: {
    postcodes: 'E15, E20',
    blurb:
      'Our East London team cleans offices, retail units, and shared building areas around Stratford, Westfield, and Olympic Park, with fast cover whenever you need an extra clean.',
    highlights: ['East London coverage', 'Communal & reception care', 'Rapid mobilisation'],
  },
};

export function LocationsSection() {
  const [activeArea, setActiveArea] = useState<string>(
    LOCATIONS_DATA.defaultArea
  );

  const activeDistrict =
    LOCATIONS_DATA.districts.find((d) => d.area === activeArea) ??
    LOCATIONS_DATA.districts[0];
  const activeSeo = DISTRICT_SEO[activeDistrict.area] ?? DISTRICT_SEO.city;

  const getDistrictHref = (slug: string) =>
    `/locations/london/${
      slug === 'kings-cross'
        ? 'kings-cross-euston'
        : slug === 'stratford'
          ? 'stratford-olympic-park'
          : slug
    }/`;

  return (
    <section className="section section--alt locations-modern" id={LOCATIONS_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{LOCATIONS_DATA.eyebrow}</span>
          <h2>Commercial &amp; office cleaning across <span className="pink-text">London and the UK</span></h2>
          <p>{LOCATIONS_DATA.description}</p>
        </Reveal>

        <div className="loc2-split">
          <Reveal className="loc2-list" delay={0.05}>
            {LOCATIONS_DATA.districts.map((district, idx) => {
              const isActive = activeArea === district.area;
              return (
                <button
                  key={district.area}
                  type="button"
                  className={isActive ? 'loc2-row active' : 'loc2-row'}
                  aria-pressed={isActive}
                  onClick={() => setActiveArea(district.area)}
                >
                  <span className="loc2-row-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="loc2-row-copy">
                    <span className="loc2-row-name">{district.name}</span>
                    <span className="loc2-row-sub">
                      {DISTRICT_SEO[district.area]?.postcodes}
                    </span>
                  </span>
                  <span className="loc2-row-arrow" aria-hidden="true">
                    <CardArrowSvg />
                  </span>
                </button>
              );
            })}
          </Reveal>

          <Reveal className="loc2-spotlight" delay={0.1}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="loc2-eyebrow">London service area · {activeSeo.postcodes}</span>
              <h3>{activeDistrict.name}</h3>
              <p>{activeDistrict.description}</p>
              <p className="loc2-seo-blurb">{activeSeo.blurb}</p>
              <div className="loc2-seo-chips">
                {activeSeo.highlights.map((tag) => (
                  <span key={tag} className="loc2-seo-chip">{tag}</span>
                ))}
              </div>
              <Button variant="primary" href={getDistrictHref(activeDistrict.slug)} showArrow>
                Explore {activeDistrict.name}
              </Button>
            </div>

            <div className="loc2-spotlight-meta">
              {[
                ['UK-wide coverage', 'M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],
                ['Dedicated local teams', 'M2 21v-2a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'],
                ['Consistent high standards', 'M12 3 3 7v5c0 5 4 8 9 10 5-2 9-5 9-10V7l-9-4ZM8 12l3 3 5-6'],
              ].map(([label, path]) => (
                <div key={label} className="loc2-meta-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={path} />
                  </svg>
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <svg className="loc2-spotlight-map" viewBox="0 0 110 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {[
                [56,14],[62,14],[52,20],[58,20],[64,20],[48,26],[54,26],[60,26],[66,26],
                [46,32],[52,32],[58,32],[64,32],[48,38],[54,38],[60,38],
                [50,44],[56,44],[62,44],[68,44],[48,50],[54,50],[60,50],[66,50],[72,50],
                [46,56],[52,56],[58,56],[64,56],[70,56],[76,56],[44,62],[50,62],[56,62],[62,62],[68,62],[74,62],[80,62],
                [48,68],[54,68],[60,68],[66,68],[72,68],[78,68],[84,68],
                [38,68],[42,74],[48,74],[54,74],[60,74],[66,74],[72,74],[78,74],[82,74],
                [38,80],[44,80],[50,80],[56,80],[62,80],[68,80],[74,80],[80,80],
                [34,86],[40,86],[46,86],[52,86],[58,86],[64,86],[70,86],[76,86],
                [28,92],[34,92],[40,92],[46,92],[52,92],[58,92],[64,92],[70,92],
                [24,98],[30,98],[36,98],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="2.2" fill="#d8a8ff" />
              ))}
              <circle cx="71" cy="83" r="5" fill="#ff4fa3" />
            </svg>
          </Reveal>
        </div>

        <Reveal className="loc2-uk-strip" delay={0.12}>
          <strong>Nationwide coverage <span>across the UK</span> — trusted commercial cleaning wherever you are.</strong>
          <Link href="/locations/" className="card-link">
            Explore all UK locations <CardArrowSvg />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
