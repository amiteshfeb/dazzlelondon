import { Button } from '@/components/common';
import { PriceCalculator } from '@/components/home/PriceCalculator';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { HERO_DATA } from '@/data/home';
import { SOCIAL_LINKS } from '@/data/navigation';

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
        <Stagger immediate staggerDelay={0.08}>
          <StaggerItem y={14}>
            <div className="hero-badge">{HERO_DATA.badge}</div>
          </StaggerItem>
          <StaggerItem y={18}>
            <h1>{HERO_DATA.title}</h1>
          </StaggerItem>
          <StaggerItem y={14}>
            <p className="hero-lead">{HERO_DATA.lead}</p>
          </StaggerItem>
          <StaggerItem y={14}>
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
          </StaggerItem>
          <StaggerItem y={12}>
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
          </StaggerItem>
          <StaggerItem y={10}>
            <div className="hero-social-proof" aria-label="Dazzle social channels">
              <span>Follow Dazzle London</span>
              {SOCIAL_LINKS.slice(0, 4).map((social) => (
                <a key={social.label} href={social.href}>{social.label}</a>
              ))}
            </div>
          </StaggerItem>
        </Stagger>

        <Reveal immediate y={20} delay={0.18} duration={0.6}>
          <PriceCalculator mode="hero" />
        </Reveal>
      </div>
    </section>
  );
}
