import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_MULTI_SITE_DATA } from '@/data/office-cleaning';

export function OfficeMultiSiteSection() {
  return (
    <section className="section oc-section">
      <div className="container">
        <div className="oc-multisite-split">
          <Reveal x={-16} y={0} className="oc-multisite-visual">
            <div className="oc-estate-photos">
              {OFFICE_MULTI_SITE_DATA.galleryImages.map((image) => (
                <figure
                  key={image.src}
                  className="oc-photo-frame oc-photo-frame--clay"
                >
                  <div className="oc-photo-media">
                    <img
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                      className={
                        image.focal === 'portrait'
                          ? 'oc-photo-img oc-photo-img--portrait'
                          : 'oc-photo-img'
                      }
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="oc-photo-caption">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="oc-multisite-copy">
            <span className="eyebrow">{OFFICE_MULTI_SITE_DATA.eyebrow}</span>
            <h2>{OFFICE_MULTI_SITE_DATA.title}</h2>
            <p className="oc-multisite-lead">{OFFICE_MULTI_SITE_DATA.lead}</p>

            <div className="oc-multisite-caps">
              {OFFICE_MULTI_SITE_DATA.capabilities.map((cap) => (
                <article key={cap.id} className="oc-multisite-cap">
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="oc-editorial-head">
          <h3>{OFFICE_MULTI_SITE_DATA.differentiatorsTitle}</h3>
          <p>{OFFICE_MULTI_SITE_DATA.differentiatorsSubtitle}</p>
        </Reveal>

        <Stagger className="oc-editorial-grid" staggerDelay={0.06}>
          {OFFICE_MULTI_SITE_DATA.differentiators.map((diff) => (
            <StaggerItem key={diff.id}>
              <article className="oc-editorial-item">
                <span className="oc-editorial-num" aria-hidden="true">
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
