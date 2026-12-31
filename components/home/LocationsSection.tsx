import Link from 'next/link';
import { Button } from '@/components/common';
import { LOCATIONS_DATA } from '@/data/home';

const LOCATION_LINKS = [
  { name: 'City of London', href: '/locations/london/city-of-london/' },
  { name: 'Shoreditch & Old Street', href: '/locations/london/shoreditch/' },
  { name: 'West End & Mayfair', href: '/locations/london/west-end/' },
  { name: 'Canary Wharf & Docklands', href: '/locations/london/canary-wharf/' },
  { name: 'South London & Victoria', href: '/locations/london/south-london/' },
  { name: 'Holborn & Midtown', href: '/locations/london/holborn/' },
  { name: 'King’s Cross & Euston', href: '/locations/london/kings-cross-euston/' },
  { name: 'Stratford & East London', href: '/locations/london/stratford-olympic-park/' },
];

export function LocationsSection() {
  return (
    <section
      className="section dazzle-locations"
      id={LOCATIONS_DATA.id}
      aria-labelledby="dazzle-locations-heading"
    >
      <div className="container dazzle-locations__inner">
        <header className="dazzle-locations__heading">
          <span className="eyebrow">Our locations</span>
          <h2 className="dazzle-locations__title" id="dazzle-locations-heading">
            Commercial &amp; office cleaning{' '}
            <span>Across London and the UK.</span>
          </h2>
          <p className="dazzle-locations__sub">
            Local expertise. Nationwide coverage.
          </p>
        </header>

        <div className="dazzle-locations__body">
          <ul
            className="dazzle-locations__grid"
            aria-label="London cleaning locations"
          >
            {LOCATION_LINKS.map((loc) => (
              <li key={loc.href}>
                <Link className="dazzle-locations__link" href={loc.href}>
                  <svg
                    className="dazzle-locations__pin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.25" />
                  </svg>
                  <span>{loc.name}</span>
                  <svg
                    className="dazzle-locations__arrow"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 12h16m-7-7 7 7-7 7" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          <div className="dazzle-locations__coverage">
            <p className="dazzle-locations__strap">
              London roots.
              <span>National reach.</span>
            </p>
          </div>
        </div>

        <figure
          className="dazzle-locations__map"
          aria-label="Illustrative UK coverage map with London headquarters highlighted"
        >
          <img
            src="/assets/locations/uk-coverage.svg"
            width={380}
            height={620}
            alt=""
            aria-hidden="true"
          />
          <div
            className="dazzle-locations__hq"
            role="img"
            aria-label="London headquarters"
          >
            <span className="dazzle-locations__hq-ring" aria-hidden="true" />
            <span className="dazzle-locations__hq-ring" aria-hidden="true" />
            <span className="dazzle-locations__hq-ring" aria-hidden="true" />
            <span className="dazzle-locations__hq-label" aria-hidden="true">
              London HQ
            </span>
          </div>
        </figure>

        <div className="dazzle-locations__actions">
          <Button variant="primary" href="/locations/" showArrow>
            Explore all UK locations
          </Button>
        </div>
      </div>
    </section>
  );
}
