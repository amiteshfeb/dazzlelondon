import Link from 'next/link';
import React from 'react';
import { Button } from '@/components/common';
import { PriceCalculator } from '@/components/home/PriceCalculator';
import { OFFICE_HERO_DATA } from '@/data/office-cleaning';

export function OfficeHeroSection() {
  return (
    <section className="oc-hero">
      <img
        className="oc-hero-bg-image"
        src="https://dazzle.london/wp-content/uploads/2026/02/Picture1.png"
        alt="Professional office cleaning service in London"
      />
      <div className="oc-hero-bg-overlay" aria-hidden="true" />
      <div className="container">
        <div className="oc-hero-grid">
          <div>
            <nav className="oc-breadcrumbs" aria-label="Breadcrumb">
              {OFFICE_HERO_DATA.breadcrumbs.map((crumb, index) => (
                <React.Fragment key={crumb.label}>
                  {index > 0 && <span aria-hidden="true">›</span>}
                  {crumb.href ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <span className="oc-hero-eyebrow">Workplace OS · London · Est. 2011</span>
            <h1>Your office, <em>always ready.</em></h1>
            <p className="oc-hero-lead">{OFFICE_HERO_DATA.lead}</p>

            <div className="oc-hero-ctas">
              <Button variant="primary" href={OFFICE_HERO_DATA.primaryCta.href} showArrow>
                {OFFICE_HERO_DATA.primaryCta.label}
              </Button>
              <Button variant="outline" href={OFFICE_HERO_DATA.secondaryCta.href} showArrow>
                {OFFICE_HERO_DATA.secondaryCta.label}
              </Button>
            </div>

            <div className="oc-trust-pills" aria-label="Service credentials">
              {OFFICE_HERO_DATA.trustPills.map((pill) => (
                <span key={pill} className="oc-trust-pill">
                  <span className="oc-trust-pill-dot" aria-hidden="true" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="oc-hero-form-wrap">
            <span className="oc-photo-stars oc-photo-stars--hero" aria-hidden="true">✦　·　✧　·　✦</span>
            <PriceCalculator mode="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
