'use client';

import Link from 'next/link';
import type React from 'react';
import { useState } from 'react';
import {
  ABOUT_MEGA_MENU,
  CONTACT_INFO,
  INDUSTRIES_MEGA_MENU,
  LOCATIONS_MEGA_MENU,
  SERVICES_MEGA_MENU,
} from '@/data/navigation';
import type { MegaMenuCategory, MegaMenuKey, MegaMenuLink } from '@/types/dazzle';

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

interface MegaMenuNavLinkProps {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  children: React.ReactNode;
}

function MegaMenuNavLink({
  href,
  className,
  style,
  onClick,
  onMouseEnter,
  onFocus,
  children,
}: MegaMenuNavLinkProps) {
  if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
    const isHttp = EXTERNAL_HTTP_RE.test(href);
    return (
      <a
        href={href}
        className={className}
        style={style}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onFocus={onFocus}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
    >
      {children}
    </Link>
  );
}

export interface MegaMenuProps {
  activeKey: MegaMenuKey | null;
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
        stroke="currentColor"
        strokeWidth="1.275"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface CategoryExplorerProps {
  categories: MegaMenuCategory[];
  menuLabel: string;
  ctaHref: string;
  ctaLabel: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  onClose: () => void;
}

function CategoryExplorer({
  categories,
  menuLabel,
  ctaHref,
  ctaLabel,
  viewAllHref,
  viewAllLabel,
  onClose,
}: CategoryExplorerProps) {
  const [activeCatId, setActiveCatId] = useState<string>(categories[0]?.id ?? '');
  const [hoveredLink, setHoveredLink] = useState<MegaMenuLink | null>(null);

  const activeCategory =
    categories.find((cat) => cat.id === activeCatId) ?? categories[0];

  if (!activeCategory) return null;

  const previewImage = hoveredLink?.imageSrc ?? activeCategory.imageSrc;
  const previewTitle = hoveredLink?.label ?? activeCategory.label;
  const previewDesc = hoveredLink?.description ?? activeCategory.tagline;
  const previewHref = hoveredLink?.href ?? ctaHref;

  return (
    <div className="mm-grid">
      <div className="mm-rail" role="tablist" aria-label={`${menuLabel} categories`}>
        {categories.map((cat, idx) => {
          const isActive = cat.id === activeCategory.id;
          const indexNum = String(idx + 1).padStart(2, '0');
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? 'mm-tab active' : 'mm-tab'}
              onMouseEnter={() => {
                setActiveCatId(cat.id);
                setHoveredLink(null);
              }}
              onFocus={() => {
                setActiveCatId(cat.id);
                setHoveredLink(null);
              }}
              onClick={() => {
                setActiveCatId(cat.id);
                setHoveredLink(null);
              }}
            >
              <span className="mm-tab-left">
                <span className="mm-tab-num">{indexNum}</span>
                <span className="mm-tab-label">{cat.label}</span>
              </span>
              <span className="mm-tab-count">{cat.links.length}</span>
            </button>
          );
        })}
      </div>

      <div className="mm-links-area" key={activeCategory.id}>
        <div className="mm-links-head">
          <span className="mm-eyebrow">{activeCategory.label}</span>
          <p className="mm-tagline">{activeCategory.tagline}</p>
          {viewAllHref && viewAllLabel && (
            <MegaMenuNavLink
              href={viewAllHref}
              className="card-link"
              style={{ color: 'var(--pink-soft)', marginLeft: 'auto' }}
              onClick={onClose}
            >
              {viewAllLabel} <ArrowIcon />
            </MegaMenuNavLink>
          )}
        </div>

        <ul className="mm-links-grid">
          {activeCategory.links.map((link) => (
            <li key={`${activeCategory.id}-${link.label}`}>
              <MegaMenuNavLink
                href={link.href}
                className="mm-link-item"
                onMouseEnter={() => setHoveredLink(link)}
                onFocus={() => setHoveredLink(link)}
                onClick={onClose}
              >
                <div className="mm-link-top">
                  <span className="mm-link-title">{link.label}</span>
                  <span className="mm-link-arrow">
                    <ArrowIcon />
                  </span>
                </div>
                {link.description && (
                  <p className="mm-link-desc">{link.description}</p>
                )}
              </MegaMenuNavLink>
            </li>
          ))}
        </ul>
      </div>

      <MegaMenuNavLink
        href={previewHref}
        className="mm-preview"
        onClick={onClose}
      >
        <div className="mm-preview-media">
          <img
            key={previewImage}
            src={previewImage}
            alt={previewTitle}
            className="mm-preview-img"
          />
        </div>
        <div className="mm-preview-body">
          <h4 className="mm-preview-title">{previewTitle}</h4>
          <p className="mm-preview-desc">{previewDesc}</p>
          <span className="mm-preview-cta">
            {hoveredLink ? 'View service' : ctaLabel} <ArrowIcon />
          </span>
        </div>
      </MegaMenuNavLink>
    </div>
  );
}

export function MegaMenu({
  activeKey,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  if (!activeKey) return null;

  return (
    <div
      className="mm-stage"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="region"
      aria-label="Mega menu"
    >
      <div className="container">
        <div className="mm-panel" key={activeKey}>
          {activeKey === 'services' && (
            <CategoryExplorer
              categories={SERVICES_MEGA_MENU}
              menuLabel="Services"
              ctaHref="/contact"
              ctaLabel="Get a free quote"
              viewAllHref="/services"
              viewAllLabel="View all services"
              onClose={onClose}
            />
          )}

          {activeKey === 'industries' && (
            <CategoryExplorer
              categories={INDUSTRIES_MEGA_MENU}
              menuLabel="Industries"
              ctaHref="/contact"
              ctaLabel="Tailored sector quote"
              onClose={onClose}
            />
          )}

          {activeKey === 'locations' && (
            <div className="mm-locations">
              <div className="mm-section-head">
                <span className="mm-eyebrow">UK Coverage</span>
                <p className="mm-tagline">
                  Local operational hubs delivering consistent, Real Living Wage cleaning across major cities.
                </p>
                <MegaMenuNavLink
                  href="/locations"
                  className="card-link"
                  style={{ color: 'var(--pink-soft)', marginLeft: 'auto' }}
                  onClick={onClose}
                >
                  View all locations <ArrowIcon />
                </MegaMenuNavLink>
              </div>
              <div className="mm-locations-grid">
                {LOCATIONS_MEGA_MENU.map((loc, index) => (
                  <MegaMenuNavLink
                    key={loc.city}
                    href={loc.href}
                    className="mm-float-card"
                    style={{ '--mm-i': index } as React.CSSProperties}
                    onClick={onClose}
                  >
                    <div className="mm-float-media">
                      <img src={loc.imageSrc} alt={loc.imageAlt} />
                      {loc.hq && <span className="mm-hq-pill">HQ</span>}
                    </div>
                    <div className="mm-float-body">
                      <span className="mm-float-eyebrow">{loc.region}</span>
                      <div className="mm-float-title-row">
                        <h4>{loc.city}</h4>
                        <span className="mm-link-arrow">
                          <ArrowIcon />
                        </span>
                      </div>
                      <p>{loc.description}</p>
                    </div>
                  </MegaMenuNavLink>
                ))}
              </div>
            </div>
          )}

          {activeKey === 'about' && (
            <div className="mm-about">
              <div className="mm-section-head">
                <span className="mm-eyebrow">Dazzle London</span>
                <p className="mm-tagline">
                  Award-winning workplace wellbeing partner driven by people, compliance and sustainability.
                </p>
              </div>
              <div className="mm-about-grid">
                {ABOUT_MEGA_MENU.map((card, index) => (
                  <MegaMenuNavLink
                    key={card.label}
                    href={card.href}
                    className="mm-float-card"
                    style={{ '--mm-i': index } as React.CSSProperties}
                    onClick={onClose}
                  >
                    <div className="mm-float-media">
                      <img src={card.imageSrc} alt={card.imageAlt} />
                    </div>
                    <div className="mm-float-body">
                      <span className="mm-float-eyebrow">{card.eyebrow}</span>
                      <div className="mm-float-title-row">
                        <h4>{card.label}</h4>
                        <span className="mm-link-arrow">
                          <ArrowIcon />
                        </span>
                      </div>
                      <p>{card.description}</p>
                    </div>
                  </MegaMenuNavLink>
                ))}
              </div>
            </div>
          )}

          <div className="mm-footer">
            <span className="mm-footer-note">
              Mobilisation in 7 working days or less · £10M insured
            </span>
            <div className="mm-footer-right">
              <a href={CONTACT_INFO.phoneHref} className="mm-footer-phone">
                {CONTACT_INFO.phoneDisplay}
              </a>
              <Link href="/contact" className="mm-footer-cta" onClick={onClose}>
                Request a site survey <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
