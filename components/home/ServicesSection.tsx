import { Button } from '@/components/common';
import { SERVICES_DATA } from '@/data/home';

export function ServicesSection() {
  return (
    <section className="section section--blush" id={SERVICES_DATA.id}>
      <div className="container">
        <div className="services-header">
          <div className="services-title-wrap">
            <h2>{SERVICES_DATA.title}</h2>
            <img
              src="/assets/figma-svc-sparkle.svg"
              alt=""
              className="title-sparkle-lg"
              aria-hidden="true"
            />
            <img
              src="/assets/figma-svc-sparkle-sm.svg"
              alt=""
              className="title-sparkle-sm"
              aria-hidden="true"
            />
          </div>
          <p className="services-subtitle">{SERVICES_DATA.subtitle}</p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.services.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-media">
                <img src={service.imageSrc} alt={service.imageAlt} />
                <span className="service-icon-badge" aria-hidden="true">
                  <img src={service.iconSrc} alt="" />
                </span>
              </div>
              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Button variant="link" href={service.href} showArrow>
                  {service.linkLabel}
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="services-cta-wrap">
          <Button variant="primary" href={SERVICES_DATA.ctaHref} showArrow>
            {SERVICES_DATA.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
