import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_PRODUCTIVITY_DATA } from '@/data/office-cleaning';

export function OfficeProductivitySection() {
  return (
    <section className="section section--alt oc-section">
      <div className="container">
        <div className="oc-readiness-grid">
          <Reveal x={-16} y={0} className="oc-readiness-intro">
            <span className="eyebrow">{OFFICE_PRODUCTIVITY_DATA.eyebrow}</span>
            <h2>{OFFICE_PRODUCTIVITY_DATA.title}</h2>
            <p className="oc-readiness-lead">{OFFICE_PRODUCTIVITY_DATA.lead}</p>

            <figure className="oc-photo-frame oc-photo-frame--clay oc-readiness-photo">
              <div className="oc-photo-media">
                <img
                  src={OFFICE_PRODUCTIVITY_DATA.showcaseImage.src}
                  alt={OFFICE_PRODUCTIVITY_DATA.showcaseImage.alt}
                  width={OFFICE_PRODUCTIVITY_DATA.showcaseImage.width}
                  height={OFFICE_PRODUCTIVITY_DATA.showcaseImage.height}
                  loading="lazy"
                  decoding="async"
                  className={
                    OFFICE_PRODUCTIVITY_DATA.showcaseImage.focal === 'portrait'
                      ? 'oc-photo-img oc-photo-img--portrait'
                      : 'oc-photo-img'
                  }
                />
              </div>
              {OFFICE_PRODUCTIVITY_DATA.showcaseImage.caption && (
                <figcaption className="oc-photo-caption">
                  {OFFICE_PRODUCTIVITY_DATA.showcaseImage.caption}
                </figcaption>
              )}
            </figure>

            <div className="oc-deck-stack">
              {OFFICE_PRODUCTIVITY_DATA.readinessCards.map((card, index) => (
                <article
                  key={card.id}
                  className={`oc-deck-card oc-deck-card--${index + 1}`}
                >
                  <div className="oc-deck-card-top">
                    <span className="oc-deck-time">{card.time}</span>
                    <span className="oc-deck-status">
                      <span className="oc-deck-status-dot" aria-hidden="true" />
                      {card.status}
                    </span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.detail}</p>
                </article>
              ))}
            </div>

            <Button
              variant="primary"
              href={OFFICE_PRODUCTIVITY_DATA.ctaHref}
              showArrow
            >
              {OFFICE_PRODUCTIVITY_DATA.ctaLabel}
            </Button>
          </Reveal>

          <Stagger className="oc-timeline" staggerDelay={0.07}>
            {OFFICE_PRODUCTIVITY_DATA.items.map((item) => (
              <StaggerItem key={item.id}>
                <article className="oc-timeline-item">
                  <span className="oc-clay-sphere" aria-hidden="true">
                    {item.number}
                  </span>
                  <div className="oc-timeline-body">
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
