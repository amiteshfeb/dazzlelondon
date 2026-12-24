import { Button } from '@/components/common';
import { PriceCalculator } from '@/components/home/PriceCalculator';
import { HERO_DATA } from '@/data/home';

export function HeroSection() {
  return (
    <section className="hero">
      <img
        className="hero-bg"
        src={HERO_DATA.bgImage.src}
        alt={HERO_DATA.bgImage.alt}
      />
      <div className="hero-overlay" />
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">{HERO_DATA.badge}</div>
          <h1>{HERO_DATA.title}</h1>
          <p className="hero-lead">{HERO_DATA.lead}</p>
          <div className="hero-ctas">
            <Button
              variant="primary"
              href={HERO_DATA.primaryCta.href}
              showArrow
            >
              {HERO_DATA.primaryCta.label}
            </Button>
            <Button
              variant="outline"
              href={HERO_DATA.secondaryCta.href}
              showArrow
            >
              {HERO_DATA.secondaryCta.label}
            </Button>
          </div>
          <div className="hero-pills">
            {HERO_DATA.trustPills.map((pill) => (
              <span key={pill} className="trust-pill">
                <img
                  src="/assets/figma-check-badge.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />{' '}
                {pill}
              </span>
            ))}
          </div>
        </div>

        <PriceCalculator mode="hero" />
      </div>
    </section>
  );
}
