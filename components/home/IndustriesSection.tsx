import Link from 'next/link';
import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { INDUSTRIES_DATA } from '@/data/home';

export function IndustriesSection() {
  return (
    <section className="section" id={INDUSTRIES_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{INDUSTRIES_DATA.eyebrow}</span>
          <h2>{INDUSTRIES_DATA.title}</h2>
          <p>{INDUSTRIES_DATA.description}</p>
          <div style={{ marginTop: '24px' }}>
            <Button variant="primary" href={INDUSTRIES_DATA.ctaHref} showArrow>
              {INDUSTRIES_DATA.ctaLabel}
            </Button>
          </div>
        </Reveal>

        <Stagger className="industries-grid" staggerDelay={0.07}>
          {INDUSTRIES_DATA.industries.map((industry) => (
            <StaggerItem
              key={industry.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <Link href={industry.href} className="industry-card">
                <img src={industry.imageSrc} alt={industry.imageAlt} />
                <div className="industry-overlay">
                  <h3>{industry.title}</h3>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="industries-cta-wrap" delay={0.1}>
          <Button variant="outline-dark" href="/industries/" showArrow>
            View All Industries
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
