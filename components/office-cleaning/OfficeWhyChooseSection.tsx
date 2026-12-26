import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_WHY_CHOOSE_DATA } from '@/data/office-cleaning';
import { WhyPillar3DIcon } from './OfficeCleaning3DArt';

const BENTO_TONE_CLASSES = [
  '',
  'oc-clay-card--blush',
  'oc-clay-card--lilac',
  'oc-clay-card--rose',
] as const;

export function OfficeWhyChooseSection() {
  const { eyebrow, title, lead, bridgeNote, anchorCard, pillars } =
    OFFICE_WHY_CHOOSE_DATA;

  return (
    <section className="section section--blush oc-section">
      <div className="container">
        <Reveal className="oc-why-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{lead}</p>
          <div className="oc-why-bridge">{bridgeNote}</div>
        </Reveal>

        <div className="oc-bento-grid">
          <Reveal className="oc-plum-bento oc-plum-anchor">
            <div>
              <div className="oc-audit-meter">
                <div>
                  <span className="oc-audit-eyebrow">{anchorCard.eyebrow}</span>
                  <strong className="oc-audit-score">
                    {anchorCard.liveAuditScore}
                  </strong>
                  <span className="oc-audit-label">
                    {anchorCard.liveAuditLabel}
                  </span>
                </div>
                <div className="oc-audit-ring" aria-hidden="true">
                  <span>{anchorCard.liveAuditScore}</span>
                </div>
              </div>

              <div
                className="oc-audit-badges"
                style={{ marginTop: 16 }}
                aria-label="Account governance highlights"
              >
                {anchorCard.auditBadges.map((badge) => (
                  <span key={badge} className="oc-audit-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <figure className="oc-photo-frame oc-photo-frame--dark oc-anchor-photo">
              <div className="oc-photo-media">
                <img
                  src={anchorCard.image.src}
                  alt={anchorCard.image.alt}
                  width={anchorCard.image.width}
                  height={anchorCard.image.height}
                  loading="lazy"
                  decoding="async"
                  className={
                    anchorCard.image.focal === 'portrait'
                      ? 'oc-photo-img oc-photo-img--portrait'
                      : 'oc-photo-img'
                  }
                />
              </div>
              {anchorCard.image.caption && (
                <figcaption className="oc-photo-caption">
                  {anchorCard.image.caption}
                </figcaption>
              )}
            </figure>

            <div className="oc-anchor-features">
              {anchorCard.features.map((feature) => (
                <article key={feature.id} className="oc-anchor-feature">
                  <div className="oc-clay-badge" aria-hidden="true">
                    <WhyPillar3DIcon iconKey={feature.iconKey} />
                  </div>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Stagger className="oc-bento-tiles" staggerDelay={0.07}>
            {pillars.map((pillar, index) => {
              const toneClass =
                BENTO_TONE_CLASSES[index % BENTO_TONE_CLASSES.length];
              return (
                <StaggerItem key={pillar.id}>
                  <article
                    className={`oc-clay-card ${toneClass} oc-bento-tile`.trim()}
                  >
                    <div
                      className="oc-clay-badge oc-clay-badge--soft"
                      aria-hidden="true"
                    >
                      <WhyPillar3DIcon iconKey={pillar.iconKey} />
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
