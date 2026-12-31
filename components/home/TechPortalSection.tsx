import { TECH_PORTAL_DATA } from '@/data/home';

export function TechPortalSection() {
  return (
    <section
      className="section section--plum dz-tech"
      id={TECH_PORTAL_DATA.id}
      aria-labelledby="dz-tech-heading"
    >
      <div className="container dz-tech__inner">
        <header className="dz-tech__header">
          <span className="eyebrow">{TECH_PORTAL_DATA.eyebrow}</span>
          <h2 id="dz-tech-heading">
            Powered by technology.
            <br />
            <span className="dz-tech__accent">Delivered by people.</span>
          </h2>
          <p>
            We combine intelligent workflow automation, advanced recruitment
            systems and real-time operational monitoring to empower our people,
            maintain higher standards and deliver a seamless customer
            experience.
          </p>
        </header>

        <figure
          className="dz-dashboard"
          aria-label="Illustrative overview of Dazzle's connected operations platform"
        >
          <div className="dz-dashboard__top">
            <span className="dz-brand">dazzle</span>
            <div
              className="dz-dashboard__nav"
              aria-label="Illustrated dashboard sections"
            >
              <span className="dz-dashboard__selected">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1V9.5Z" />
                </svg>
                Overview
              </span>
              <span>Sites</span>
              <span>People</span>
              <span>Clients</span>
              <span>Reports</span>
            </div>
            <span className="dz-live">
              <i aria-hidden="true" /> Overview
            </span>
          </div>

          <div className="dz-dashboard__body">
            <div className="dz-systems dz-systems--left">
              <div className="dz-system">
                <span className="dz-system__icon dz-orange" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="5" r="2.5" />
                    <circle cx="5" cy="19" r="2.5" />
                    <circle cx="19" cy="19" r="2.5" />
                    <path d="M12 7.5V12m0 0-5.5 5M12 12l5.5 5" />
                  </svg>
                </span>
                <strong>CRM</strong>
              </div>
              <div className="dz-system">
                <span className="dz-system__icon dz-pink" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <strong>
                  Recruitment
                  <br />
                  (ATS)
                </strong>
              </div>
              <div className="dz-system">
                <span className="dz-system__icon dz-green" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M8 2v4M16 2v4M3 10h18M9 16l2 2 4-4" />
                  </svg>
                </span>
                <strong>Operations</strong>
              </div>
            </div>

            <div className="dz-dashboard__centre">
              <div className="dz-main-kpis">
                <div className="dz-kpi dz-kpi--sla">
                  <div className="dz-ring" aria-hidden="true">
                    <span>98%</span>
                  </div>
                  <span className="dz-visually-hidden">98% </span>
                  <strong>SLA Performance</strong>
                </div>

                <div
                  className="dz-kpi dz-map"
                  role="img"
                  aria-label="Illustrative map showing UK-wide service coverage"
                >
                  <img
                    src="/assets/uk-dots-transparent.png"
                    alt=""
                    className="dz-map-img"
                    aria-hidden="true"
                  />
                </div>

                <div className="dz-kpi dz-kpi--cleaners">
                  <strong className="dz-big">500</strong>
                  <span>Active Cleaners</span>
                  <div className="dz-chart" aria-hidden="true">
                    <i />
                  </div>
                </div>
              </div>

              <div className="dz-mini-kpis">
                <div className="dz-mini">
                  <span className="dz-mini-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                    </svg>
                  </span>
                  <div>
                    <strong>376</strong>
                    <span>Sites</span>
                  </div>
                </div>
                <div className="dz-mini">
                  <span className="dz-mini-icon dz-pink" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" />
                      <line x1="7" y1="7" x2="7.01" y2="7" />
                    </svg>
                  </span>
                  <div>
                    <strong>38</strong>
                    <span>Open Tickets</span>
                  </div>
                </div>
                <div className="dz-mini">
                  <span className="dz-mini-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="7" r="4" />
                      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                    </svg>
                  </span>
                  <div>
                    <strong>500</strong>
                    <span>Active Cleaners</span>
                  </div>
                  <span className="dz-check" aria-hidden="true">✓</span>
                </div>
                <div className="dz-mini">
                  <span className="dz-mini-icon dz-green" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" />
                    </svg>
                  </span>
                  <div>
                    <strong className="dz-service">Service</strong>
                    <span>On Track</span>
                  </div>
                  <span className="dz-check" aria-hidden="true">✓</span>
                </div>
              </div>
            </div>

            <div className="dz-systems dz-systems--right">
              <div className="dz-system">
                <span className="dz-system__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z" />
                  </svg>
                </span>
                <strong>Service Desk</strong>
              </div>
              <div className="dz-system">
                <span className="dz-system__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                <strong>HR &amp; Payroll</strong>
              </div>
              <div className="dz-system">
                <span className="dz-system__icon dz-orange" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
                  </svg>
                </span>
                <strong>Automation</strong>
              </div>
            </div>
          </div>

          <figcaption>Illustrative dashboard · example operational metrics</figcaption>
        </figure>

        <ul className="dz-usps">
          <li>
            <span className="dz-usp-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09c-.658.003-1.25.396-1.51 1Z" />
              </svg>
            </span>
            <strong>
              Intelligent
              <br />
              workflow automation
            </strong>
          </li>
          <li>
            <span className="dz-usp-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <strong>
              Advanced local
              <br />
              workforce recruitment
            </strong>
          </li>
          <li>
            <span className="dz-usp-icon dz-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <strong>
              Real-time service
              <br />
              management &amp; reporting
            </strong>
          </li>
        </ul>
      </div>
    </section>
  );
}
