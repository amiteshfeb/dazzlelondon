'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { Button, HeroSocialLinks } from '@/components/common';
import { OFFICE_HERO_DATA } from '@/data/office-cleaning';
import type { HeroZoneId } from '@/types/office-cleaning';

export function OfficeHeroSection() {
  const [activeZoneId, setActiveZoneId] = useState<HeroZoneId>('desks');

  const activeZone =
    OFFICE_HERO_DATA.zones.find((zone) => zone.id === activeZoneId) ??
    OFFICE_HERO_DATA.zones[0];

  return (
    <section className="oc-hero">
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

            <span className="oc-hero-eyebrow">{OFFICE_HERO_DATA.eyebrow}</span>
            <h1>{OFFICE_HERO_DATA.title}</h1>
            <p className="oc-hero-lead">{OFFICE_HERO_DATA.lead}</p>

            <div className="oc-hero-ctas">
              <Button
                variant="primary"
                href={OFFICE_HERO_DATA.primaryCta.href}
                showArrow
              >
                {OFFICE_HERO_DATA.primaryCta.label}
              </Button>
              <Button
                variant="outline"
                href={OFFICE_HERO_DATA.secondaryCta.href}
                showArrow
              >
                {OFFICE_HERO_DATA.secondaryCta.label}
              </Button>
            </div>

            <div className="oc-trust-grid" aria-label="Service credentials">
              {OFFICE_HERO_DATA.trustPills.map((pill) => (
                <span key={pill} className="oc-trust-chip">
                  <span className="oc-trust-dot" aria-hidden="true" />
                  <span>{pill}</span>
                </span>
              ))}
            </div>
            <HeroSocialLinks />
          </div>

          <div className="oc-hero-3d-wrap">
            <figure className="oc-photo-frame oc-photo-frame--dark oc-hero-photo">
              <div className="oc-photo-media">
                <img
                  src={activeZone.image.src}
                  alt={activeZone.image.alt}
                  width={activeZone.image.width}
                  height={activeZone.image.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className={
                    activeZone.image.focal === 'portrait'
                      ? 'oc-photo-img oc-photo-img--portrait'
                      : 'oc-photo-img'
                  }
                />
              </div>
              {activeZone.image.caption && (
                <figcaption className="oc-photo-caption">
                  {activeZone.image.caption}
                </figcaption>
              )}
            </figure>

            <div className="oc-hero-readout" aria-live="polite">
              <div className="oc-hero-readout-top">
                <span className="oc-hero-readout-badge">{activeZone.badge}</span>
                <span className="oc-hero-readout-metric">{activeZone.metric}</span>
              </div>
              <strong className="oc-hero-readout-title">{activeZone.title}</strong>
              <p className="oc-hero-readout-detail">{activeZone.detail}</p>
            </div>

            <div
              className="oc-hero-zone-dock"
              role="group"
              aria-label="Inspect office cleaning zones"
            >
              {OFFICE_HERO_DATA.zones.map((zone) => {
                const isActive = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    className={
                      isActive ? 'oc-zone-btn is-active' : 'oc-zone-btn'
                    }
                    aria-pressed={isActive}
                    onClick={() => setActiveZoneId(zone.id)}
                  >
                    {zone.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
