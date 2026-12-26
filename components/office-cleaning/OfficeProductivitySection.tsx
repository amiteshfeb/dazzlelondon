import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_PRODUCTIVITY_DATA } from '@/data/office-cleaning';

export function OfficeProductivitySection() {
  return (
    <section className="section section--alt oc-section">
      <div className="container">
        <div className="oc-prod-grid">
          <Reveal x={-16} y={0} className="oc-prod-intro">
            <span className="eyebrow">{OFFICE_PRODUCTIVITY_DATA.eyebrow}</span>
            <h2>{OFFICE_PRODUCTIVITY_DATA.title}</h2>
            <p className="oc-prod-lead">{OFFICE_PRODUCTIVITY_DATA.lead}</p>

            <div className="oc-prod-showcase">
              <span className="oc-prod-showcase-eyebrow">
                {OFFICE_PRODUCTIVITY_DATA.showcaseEyebrow}
              </span>
              <h3>{OFFICE_PRODUCTIVITY_DATA.showcaseTitle}</h3>
              <div className="oc-prod-stats">
                {OFFICE_PRODUCTIVITY_DATA.showcaseStats.map((stat) => (
                  <div key={stat.value} className="oc-prod-stat">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant="primary"
              href={OFFICE_PRODUCTIVITY_DATA.ctaHref}
              showArrow
            >
              {OFFICE_PRODUCTIVITY_DATA.ctaLabel}
            </Button>
          </Reveal>

          <Stagger className="oc-focus-grid" staggerDelay={0.07}>
            {OFFICE_PRODUCTIVITY_DATA.items.map((item) => (
              <StaggerItem key={item.id}>
                <article className="oc-clay-card oc-focus-card">
                  <span className="oc-focus-num" aria-hidden="true">
                    {item.number}
                  </span>
                  <div className="oc-focus-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
