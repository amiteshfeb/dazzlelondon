import { Button } from '@/components/common';
import { Reveal } from '@/components/motion';
import { OFFICE_COMPLIANCE_SUSTAINABILITY_DATA } from '@/data/office-cleaning';
import {
  ComplianceShield3DArt,
  SustainabilityEco3DArt,
} from './OfficeCleaning3DArt';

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
        <div className="oc-gov-split">
          <Reveal className="oc-gov-col">
            <ComplianceShield3DArt />

            <div className="oc-gov-copy">
              <span className="eyebrow">{compliance.eyebrow}</span>
              <h2>{compliance.title}</h2>
              <p className="oc-gov-desc">{compliance.description}</p>

              <ul className="oc-hairline-list">
                {compliance.points.map((point) => (
                  <li key={point.title} className="oc-hairline-row">
                    <span className="oc-hairline-check" aria-hidden="true">
                      <CheckBadgeIcon />
                    </span>
                    <div className="oc-hairline-body">
                      <h3>{point.title}</h3>
                      <p>{point.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="oc-gov-note" style={{ marginTop: 18 }}>
                {compliance.closingNote}
              </p>
            </div>
          </Reveal>

          <Reveal className="oc-gov-col" delay={0.08}>
            <SustainabilityEco3DArt />

            <div className="oc-gov-copy">
              <span className="eyebrow">{sustainability.eyebrow}</span>
              <h2>{sustainability.title}</h2>
              <p className="oc-gov-desc">{sustainability.description}</p>

              <ul className="oc-hairline-list">
                {sustainability.points.map((point) => (
                  <li key={point.title} className="oc-hairline-row">
                    <span className="oc-hairline-check" aria-hidden="true">
                      <CheckBadgeIcon />
                    </span>
                    <div className="oc-hairline-body">
                      <h3>{point.title}</h3>
                      <p>{point.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="oc-gov-note" style={{ marginTop: 18 }}>
                {sustainability.closingNote}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="oc-gov-cta-wrap">
          <Button variant="primary" href={ctaHref} showArrow>
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
