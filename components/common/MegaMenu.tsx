'use client';

import Link from 'next/link';
import type React from 'react';
import { ArrowRightIcon, NavIcon, PhoneIcon } from '@/components/common/NavIcons';
import {
  ABOUT_MEGA_GROUPS,
  CONTACT_INFO,
  INDUSTRIES_MEGA_MENU,
  LOCATIONS_MEGA_MENU,
  LONDON_DISTRICTS_MEGA_MENU,
  MEGA_MENU_FOOTER,
  MEGA_MENU_OVERVIEW_LINKS,
  MEGA_MENU_SPOTLIGHTS,
  SERVICES_MEGA_MENU,
} from '@/data/navigation';
import type {
  MegaMenuCategory,
  MegaMenuKey,
  MegaMenuSpotlight,
} from '@/types/dazzle';

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

interface MegaMenuNavLinkProps {
  href: string;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

function MegaMenuNavLink({
  href,
  className,
  onClick,
  children,
}: MegaMenuNavLinkProps) {
  if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
    const isHttp = EXTERNAL_HTTP_RE.test(href);
    return (
      <a
        href={href}
        className={className}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export interface MegaMenuProps {
  activeKey: MegaMenuKey | null;
  panelId?: string;
  triggerId?: string;
  onNavigate?: () => void;
  onClose?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

function SpotlightRail({
  spotlight,
  variant = 'default',
  onNavigate,
}: {
  spotlight: MegaMenuSpotlight;
  variant?: 'default' | 'proof';
  onNavigate: () => void;
}) {
  return (
    <aside
      className={
        variant === 'proof' ? 'mm-spotlight mm-spotlight--proof' : 'mm-spotlight'
      }
      aria-label={spotlight.eyebrow}
    >
      <span className="mm-spotlight-eyebrow">{spotlight.eyebrow}</span>
      <h4 className="mm-spotlight-heading">{spotlight.heading}</h4>
      <p className="mm-spotlight-body">{spotlight.body}</p>

      {spotlight.metrics && spotlight.metrics.length > 0 && (
        <div className="mm-metrics-row">
          {spotlight.metrics.map((metric) => (
            <div key={metric.label} className="mm-metric">
              <strong className="mm-metric-value">{metric.value}</strong>
              <span className="mm-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mm-spotlight-actions">
        <MegaMenuNavLink
          href={spotlight.primaryCta.href}
          className="mm-spotlight-cta"
          onClick={onNavigate}
        >
          <span>{spotlight.primaryCta.label}</span>
          <ArrowRightIcon size={15} />
        </MegaMenuNavLink>

        {spotlight.secondaryLink && (
          <MegaMenuNavLink
            href={spotlight.secondaryLink.href}
            className="mm-spotlight-secondary"
            onClick={onNavigate}
          >
            <span>{spotlight.secondaryLink.label}</span>
            <ArrowRightIcon size={14} />
          </MegaMenuNavLink>
        )}
      </div>
    </aside>
  );
}

function CategoryColumns({
  categories,
  columns,
  overviewHref,
  overviewLabel,
  spotlight,
  spotlightVariant = 'default',
  onNavigate,
}: {
  categories: MegaMenuCategory[];
  columns: 2 | 3;
  overviewHref: string;
  overviewLabel: string;
  spotlight: MegaMenuSpotlight;
  spotlightVariant?: 'default' | 'proof';
  onNavigate: () => void;
}) {
  return (
    <div
      className={
        columns === 3
          ? 'mm-layout mm-layout--3col'
          : 'mm-layout mm-layout--about'
      }
    >
      <div className="mm-main">
        <div
          className={columns === 3 ? 'mm-groups mm-groups--3' : 'mm-groups mm-groups--2'}
        >
          {categories.map((cat) => {
            const headingId = `mm-group-${cat.id}`;
            return (
              <section
                key={cat.id}
                className="mm-group"
                aria-labelledby={headingId}
              >
                <div className="mm-group-head">
                  <h3 id={headingId} className="mm-group-title">
                    {cat.label}
                  </h3>
                </div>

                <ul className="mm-list">
                  {cat.links.map((link) => (
                    <li key={`${cat.id}-${link.label}`} className="mm-list-item">
                      <MegaMenuNavLink
                        href={link.href}
                        className="mm-row"
                        onClick={onNavigate}
                      >
                        <span className="mm-icon-tile" aria-hidden="true">
                          <NavIcon iconKey={link.iconKey} size={18} />
                        </span>
                        <span className="mm-row-body">
                          <span className="mm-row-head">
                            <span className="mm-row-title">{link.label}</span>
                            {link.badge && (
                              <span className="mm-badge">{link.badge}</span>
                            )}
                          </span>
                          {link.description && (
                            <span className="mm-row-desc">{link.description}</span>
                          )}
                        </span>
                        <span className="mm-row-arrow" aria-hidden="true">
                          <ArrowRightIcon size={15} />
                        </span>
                      </MegaMenuNavLink>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mm-overview-bar">
          <MegaMenuNavLink
            href={overviewHref}
            className="mm-overview-link"
            onClick={onNavigate}
          >
            <span>{overviewLabel}</span>
            <ArrowRightIcon size={15} />
          </MegaMenuNavLink>
        </div>
      </div>

      <SpotlightRail
        spotlight={spotlight}
        variant={spotlightVariant}
        onNavigate={onNavigate}
      />
    </div>
  );
}

export function MegaMenu({
  activeKey,
  panelId,
  triggerId,
  onNavigate,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  if (!activeKey) return null;

  const handleNavigate = () => {
    onNavigate?.();
    onClose?.();
  };

  const overview = MEGA_MENU_OVERVIEW_LINKS[activeKey];
  const spotlight = MEGA_MENU_SPOTLIGHTS[activeKey];
  const resolvedPanelId = panelId ?? `mega-panel-${activeKey}`;

  return (
    <div
      id={resolvedPanelId}
      className="mm-stage"
      role="region"
      aria-labelledby={triggerId}
      aria-label={triggerId ? undefined : `${activeKey} menu`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="container">
        <div className={`mm-panel mm-panel--${activeKey}`}>
          {activeKey === 'services' && (
            <CategoryColumns
              categories={SERVICES_MEGA_MENU}
              columns={3}
              overviewHref={overview.href}
              overviewLabel={overview.label}
              spotlight={spotlight}
              onNavigate={handleNavigate}
            />
          )}

          {activeKey === 'industries' && (
            <CategoryColumns
              categories={INDUSTRIES_MEGA_MENU}
              columns={3}
              overviewHref={overview.href}
              overviewLabel={overview.label}
              spotlight={spotlight}
              onNavigate={handleNavigate}
            />
          )}

          {activeKey === 'locations' && (
            <div className="mm-layout mm-layout--locations">
              <div className="mm-main">
                <section
                  className="mm-group"
                  aria-labelledby="mm-group-london-districts"
                >
                  <div className="mm-group-head">
                    <h3 id="mm-group-london-districts" className="mm-group-title">
                      London Commercial Districts
                    </h3>
                    <span className="mm-group-meta">8 core zones</span>
                  </div>

                  <ul className="mm-districts-grid">
                    {LONDON_DISTRICTS_MEGA_MENU.map((district) => (
                      <li key={district.href} className="mm-list-item">
                        <MegaMenuNavLink
                          href={district.href}
                          className="mm-row mm-row--district"
                          onClick={handleNavigate}
                        >
                          <span className="mm-icon-tile" aria-hidden="true">
                            <NavIcon
                              iconKey={district.iconKey ?? 'district'}
                              size={18}
                            />
                          </span>
                          <span className="mm-row-body">
                            <span className="mm-row-head">
                              <span className="mm-row-title">{district.label}</span>
                              <span className="mm-postcode-tag">
                                {district.postcodeTag}
                              </span>
                            </span>
                            {district.description && (
                              <span className="mm-row-desc">
                                {district.description}
                              </span>
                            )}
                          </span>
                          <span className="mm-row-arrow" aria-hidden="true">
                            <ArrowRightIcon size={15} />
                          </span>
                        </MegaMenuNavLink>
                      </li>
                    ))}
                  </ul>
                </section>

                <div className="mm-overview-bar">
                  <MegaMenuNavLink
                    href={overview.href}
                    className="mm-overview-link"
                    onClick={handleNavigate}
                  >
                    <span>{overview.label}</span>
                    <ArrowRightIcon size={15} />
                  </MegaMenuNavLink>
                </div>
              </div>

              <aside
                className="mm-spotlight mm-spotlight--hubs"
                aria-labelledby="mm-group-uk-hubs"
              >
                <div className="mm-group-head">
                  <h3 id="mm-group-uk-hubs" className="mm-group-title">
                    UK Regional Hubs
                  </h3>
                </div>

                <ul className="mm-hubs-list">
                  {LOCATIONS_MEGA_MENU.map((loc) => (
                    <li key={loc.city} className="mm-list-item">
                      <MegaMenuNavLink
                        href={loc.href}
                        className="mm-row mm-row--hub"
                        onClick={handleNavigate}
                      >
                        <span className="mm-icon-tile" aria-hidden="true">
                          <NavIcon
                            iconKey={loc.iconKey ?? (loc.hq ? 'hq' : 'hub')}
                            size={18}
                          />
                        </span>
                        <span className="mm-row-body">
                          <span className="mm-row-head">
                            <span className="mm-row-title">{loc.city}</span>
                            {(loc.badge || loc.hq) && (
                              <span className="mm-badge">{loc.badge ?? 'HQ'}</span>
                            )}
                          </span>
                          <span className="mm-row-desc">{loc.region}</span>
                        </span>
                        <span className="mm-row-arrow" aria-hidden="true">
                          <ArrowRightIcon size={15} />
                        </span>
                      </MegaMenuNavLink>
                    </li>
                  ))}
                </ul>

                <div className="mm-spotlight-actions mm-hubs-actions">
                  <MegaMenuNavLink
                    href={spotlight.primaryCta.href}
                    className="mm-spotlight-cta"
                    onClick={handleNavigate}
                  >
                    <span>{spotlight.primaryCta.label}</span>
                    <ArrowRightIcon size={15} />
                  </MegaMenuNavLink>
                  {spotlight.secondaryLink && (
                    <MegaMenuNavLink
                      href={spotlight.secondaryLink.href}
                      className="mm-spotlight-secondary"
                      onClick={handleNavigate}
                    >
                      <span>{spotlight.secondaryLink.label}</span>
                      <ArrowRightIcon size={14} />
                    </MegaMenuNavLink>
                  )}
                </div>
              </aside>
            </div>
          )}

          {activeKey === 'about' && (
            <CategoryColumns
              categories={ABOUT_MEGA_GROUPS}
              columns={2}
              overviewHref={overview.href}
              overviewLabel={overview.label}
              spotlight={spotlight}
              spotlightVariant="proof"
              onNavigate={handleNavigate}
            />
          )}

          <div className="mm-footer">
            <span className="mm-footer-note">{MEGA_MENU_FOOTER.note}</span>
            <div className="mm-footer-right">
              <a
                href={CONTACT_INFO.phoneHref}
                className="mm-footer-phone"
                onClick={handleNavigate}
              >
                <PhoneIcon size={15} />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <MegaMenuNavLink
                href={MEGA_MENU_FOOTER.ctaHref}
                className="mm-footer-cta"
                onClick={handleNavigate}
              >
                <span>{MEGA_MENU_FOOTER.ctaLabel}</span>
                <ArrowRightIcon size={14} />
              </MegaMenuNavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
