import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_MULTI_SITE_DATA } from '@/data/office-cleaning';
import { OfficePhotoPanel } from './OfficePhotoPanel';

export function OfficeMultiSiteSection() {
  return (
    <section className="section oc-section">
      <div className="container">
        <div className="oc-multisite-split">
          <Reveal x={-16} y={0} className="oc-multisite-copy">
            <span className="eyebrow">{OFFICE_MULTI_SITE_DATA.eyebrow}</span>
            <h2>{OFFICE_MULTI_SITE_DATA.title}</h2>
            <p className="oc-multisite-lead">{OFFICE_MULTI_SITE_DATA.lead}</p>

            <div className="oc-multisite-grid">
              {OFFICE_MULTI_SITE_DATA.capabilities.map((cap) => (
                <article
                  key={cap.id}
                  className="oc-clay-card oc-multisite-card"
                >
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <OfficePhotoPanel src="https://dazzle.london/wp-content/uploads/2026/01/Commercial-Office-Retail-School-Cleaning-Professionals-in-London-1024x576.jpg" alt="Commercial cleaning professionals serving offices across London" label="One standard across London" />
          </Reveal>
        </div>

        <Reveal className="oc-diff-head">
          <h3>{OFFICE_MULTI_SITE_DATA.differentiatorsTitle}</h3>
          <p>{OFFICE_MULTI_SITE_DATA.differentiatorsSubtitle}</p>
        </Reveal>

        <Stagger className="oc-diff-grid" staggerDelay={0.06}>
          {OFFICE_MULTI_SITE_DATA.differentiators.map((diff) => (
            <StaggerItem key={diff.id}>
              <article className="oc-clay-card oc-diff-card">
                <span className="oc-diff-badge" aria-hidden="true">
                  {diff.badge}
                </span>
                <h4>{diff.title}</h4>
                <p>{diff.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
