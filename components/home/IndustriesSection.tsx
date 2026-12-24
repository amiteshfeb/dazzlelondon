import Link from 'next/link';
import { Button } from '@/components/common';
import { INDUSTRIES_DATA } from '@/data/home';

export function IndustriesSection() {
  return (
    <section className="section" id={INDUSTRIES_DATA.id}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{INDUSTRIES_DATA.eyebrow}</span>
          <h2>{INDUSTRIES_DATA.title}</h2>
          <p>{INDUSTRIES_DATA.description}</p>
        </div>

        <div className="industries-grid">
          {INDUSTRIES_DATA.industries.map((industry) => (
            <Link
              key={industry.title}
              href={industry.href}
              className="industry-card"
            >
              <img src={industry.imageSrc} alt={industry.imageAlt} />
              <div className="industry-overlay">
                <h3>{industry.title}</h3>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="industries-cta-wrap">
          <Button variant="primary" href={INDUSTRIES_DATA.ctaHref}>
            {INDUSTRIES_DATA.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
