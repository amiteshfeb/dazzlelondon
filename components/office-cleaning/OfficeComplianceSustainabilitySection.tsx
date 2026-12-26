import { Button } from '@/components/common';
import { Reveal } from '@/components/motion';
import { OFFICE_COMPLIANCE_SUSTAINABILITY_DATA } from '@/data/office-cleaning';
import { OfficePhotoPanel } from './OfficePhotoPanel';

function CheckBadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2.8 7.2L5.6 10L11.2 4.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OfficeComplianceSustainabilitySection() {
  const { compliance, sustainability, ctaLabel, ctaHref } =
    OFFICE_COMPLIANCE_SUSTAINABILITY_DATA;

  return (
    <section className="section section--dark oc-section">
      <div className="container">
        <div className="oc-gov-stack">
          <Reveal className="oc-gov-split">
            <div className="oc-gov-copy">
              <span className="eyebrow">{compliance.eyebrow}</span>
              <h2>{compliance.title}</h2>
              <p className="oc-gov-desc">{compliance.description}</p>

              <div className="oc-gov-points">
                {compliance.points.map((point) => (
                  <article
                    key={point.title}
                    className="oc-clay-card oc-clay-card--dark oc-gov-point"
                  >
                    <span className="oc-gov-check" aria-hidden="true">
                      <CheckBadgeIcon />
                    </span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.detail}</p>
                    </div>
                  </article>
                ))}
              </div>

              <p className="oc-gov-note">{compliance.closingNote}</p>
            </div>

            <OfficePhotoPanel src="https://dazzle.london/wp-content/uploads/2026/01/people-taking-care-office-cleaning-1024x681.jpg" alt="Dazzle cleaning staff caring for a professional office environment" label="Security-ready spaces" />
          </Reveal>

          <Reveal className="oc-gov-split oc-gov-split--reverse">
            <OfficePhotoPanel src="https://dazzle.london/wp-content/uploads/2026/01/Window-Cleaning-Images-768x1151.jpg" alt="Professional cleaner maintaining bright office windows" label="Lower-impact operations" />

            <div className="oc-gov-copy">
              <span className="eyebrow">{sustainability.eyebrow}</span>
              <h2>{sustainability.title}</h2>
              <p className="oc-gov-desc">{sustainability.description}</p>

              <div className="oc-gov-points">
                {sustainability.points.map((point) => (
                  <article
                    key={point.title}
                    className="oc-clay-card oc-clay-card--dark oc-gov-point"
                  >
                    <span className="oc-gov-check" aria-hidden="true">
                      <CheckBadgeIcon />
                    </span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.detail}</p>
                    </div>
                  </article>
                ))}
              </div>

              <p className="oc-gov-note">{sustainability.closingNote}</p>
            </div>
          </Reveal>

          <Reveal className="oc-gov-cta-wrap">
            <Button variant="primary" href={ctaHref} showArrow>
              {ctaLabel}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
