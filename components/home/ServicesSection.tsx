import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { SERVICES_DATA } from '@/data/home';

export function ServicesSection() {
  return (
    <section className="section section--blush" id={SERVICES_DATA.id}>
      <div className="container">
        <Reveal className="services-header">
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
        </Reveal>

        <Stagger className="services-grid" staggerDelay={0.08}>
          {SERVICES_DATA.services.map((service) => (
            <StaggerItem
              key={service.id}
              className="service-card"
              whileHover={{ y: -5 }}
            >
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
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="services-cta-wrap" delay={0.1}>
          <Button variant="primary" href={SERVICES_DATA.ctaHref} showArrow>
            {SERVICES_DATA.ctaLabel}
          </Button>
          <Button variant="outline-dark" href="/services" showArrow>
            Explore All Services
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
