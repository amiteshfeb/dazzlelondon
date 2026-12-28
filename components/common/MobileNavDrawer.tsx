'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/common/Button';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  NavIcon,
  PhoneIcon,
} from '@/components/common/NavIcons';
import { EASE_OUT } from '@/components/motion';
import {
  ABOUT_MEGA_GROUPS,
  CONTACT_INFO,
  HEADER_RATINGS,
  INDUSTRIES_MEGA_MENU,
  LOCATIONS_MEGA_MENU,
  LONDON_DISTRICTS_MEGA_MENU,
  MEGA_MENU_OVERVIEW_LINKS,
  SERVICES_MEGA_MENU,
} from '@/data/navigation';
import type { MegaMenuCategory, MegaMenuKey, NavItem } from '@/types/dazzle';

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

function isRouteActive(pathname: string | null, href: string): boolean {
  if (!pathname || pathname === '/') return false;
  if (href === '/' || href.startsWith('/#') || href.startsWith('#')) return false;

  const normalizedHref = href.split('#')[0].replace(/\/+$/, '');
  if (!normalizedHref) return false;

  const normalizedPath = pathname.replace(/\/+$/, '');
  return (
    normalizedPath === normalizedHref ||
    normalizedPath.startsWith(`${normalizedHref}/`)
  );
}

function DrawerNavLink({
  href,
  className,
  ariaCurrent,
  onClick,
  children,
}: {
  href: string;
  className?: string;
  ariaCurrent?: 'page';
  onClick: () => void;
  children: React.ReactNode;
}) {
  if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
    const isHttp = EXTERNAL_HTTP_RE.test(href);
    return (
      <a
        href={href}
        className={className}
        aria-current={ariaCurrent}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      aria-current={ariaCurrent}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

function MobileCategoryGroups({
  categories,
  onNavigate,
}: {
  categories: MegaMenuCategory[];
  onNavigate: () => void;
}) {
  return (
    <>
      {categories.map((cat) => (
        <div key={cat.id} className="mobile-sub-group">
          <span className="mobile-sub-title">{cat.label}</span>
          <ul className="mobile-sub-list">
            {cat.links.map((link) => (
              <li key={`${cat.id}-${link.label}`} className="mobile-sub-item">
                <DrawerNavLink
                  href={link.href}
                  className="mobile-sub-link"
                  onClick={onNavigate}
                >
                  <span className="mobile-icon-tile" aria-hidden="true">
                    <NavIcon iconKey={link.iconKey} size={18} />
                  </span>
                  <span className="mobile-sub-link-body">
                    <span className="mobile-sub-link-head">
                      <span className="mobile-sub-link-title">{link.label}</span>
                      {link.badge && (
                        <span className="mobile-badge">{link.badge}</span>
                      )}
                    </span>
                    {link.description && (
                      <span className="mobile-sub-link-desc">
                        {link.description}
                      </span>
                    )}
                  </span>
                  <span className="mobile-sub-link-arrow" aria-hidden="true">
                    <ArrowRightIcon size={15} />
                  </span>
                </DrawerNavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export interface MobileNavDrawerProps {
  isOpen: boolean;
  navItems: NavItem[];
  pathname: string | null;
  ctaHref: string;
  ctaLabel: string;
  expandedKey?: MegaMenuKey | null;
  onToggleCategory?: (key: MegaMenuKey) => void;
  onClose: () => void;
}

export function MobileNavDrawer({
  isOpen,
  navItems,
  pathname,
  ctaHref,
  ctaLabel,
  expandedKey: controlledExpandedKey,
  onToggleCategory,
  onClose,
}: MobileNavDrawerProps) {
  const [uncontrolledExpandedKey, setUncontrolledExpandedKey] =
    useState<MegaMenuKey | null>(null);

  const expandedKey =
    controlledExpandedKey !== undefined
      ? controlledExpandedKey
      : uncontrolledExpandedKey;

  const toggleCategory = (key: MegaMenuKey) => {
    if (onToggleCategory) {
      onToggleCategory(key);
      return;
    }
    setUncontrolledExpandedKey((prev) => (prev === key ? null : key));
  };

  const handleNavigate = () => {
    if (!onToggleCategory) {
      setUncontrolledExpandedKey(null);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-nav-drawer"
          className="mobile-drawer open"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <div className="mobile-drawer-inner">
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const active = isRouteActive(pathname, item.href);

                if (item.megaMenuKey) {
                  const megaKey = item.megaMenuKey;
                  const isExpanded = expandedKey === megaKey;
                  const triggerId = `mobile-accordion-trigger-${megaKey}`;
                  const bodyId = `mobile-accordion-body-${megaKey}`;
                  const overview = MEGA_MENU_OVERVIEW_LINKS[megaKey];

                  return (
                    <div
                      key={item.label}
                      className={
                        isExpanded
                          ? 'mobile-accordion is-expanded'
                          : 'mobile-accordion'
                      }
                    >
                      <button
                        type="button"
                        id={triggerId}
                        className={
                          isExpanded
                            ? 'mobile-accordion-trigger open'
                            : 'mobile-accordion-trigger'
                        }
                        aria-expanded={isExpanded}
                        aria-controls={bodyId}
                        onClick={() => toggleCategory(megaKey)}
                      >
                        <span className="mobile-accordion-label">
                          {item.label}
                        </span>
                        <span
                          className="mobile-accordion-chevron"
                          aria-hidden="true"
                        >
                          <ChevronDownIcon className="nav-chevron" size={14} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={bodyId}
                            className="mobile-accordion-body"
                            role="region"
                            aria-labelledby={triggerId}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="mobile-accordion-content">
                              {megaKey === 'services' && (
                                <MobileCategoryGroups
                                  categories={SERVICES_MEGA_MENU}
                                  onNavigate={handleNavigate}
                                />
                              )}

                              {megaKey === 'industries' && (
                                <MobileCategoryGroups
                                  categories={INDUSTRIES_MEGA_MENU}
                                  onNavigate={handleNavigate}
                                />
                              )}

                              {megaKey === 'locations' && (
                                <>
                                  <div className="mobile-sub-group">
                                    <span className="mobile-sub-title">
                                      London Commercial Districts
                                    </span>
                                    <ul className="mobile-sub-list">
                                      {LONDON_DISTRICTS_MEGA_MENU.map(
                                        (district) => (
                                          <li
                                            key={district.href}
                                            className="mobile-sub-item"
                                          >
                                            <DrawerNavLink
                                              href={district.href}
                                              className="mobile-sub-link"
                                              onClick={handleNavigate}
                                            >
                                              <span
                                                className="mobile-icon-tile"
                                                aria-hidden="true"
                                              >
                                                <NavIcon
                                                  iconKey={
                                                    district.iconKey ??
                                                    'district'
                                                  }
                                                  size={18}
                                                />
                                              </span>
                                              <span className="mobile-sub-link-body">
                                                <span className="mobile-sub-link-head">
                                                  <span className="mobile-sub-link-title">
                                                    {district.label}
                                                  </span>
                                                  <span className="mobile-postcode-tag">
                                                    {district.postcodeTag}
                                                  </span>
                                                </span>
                                                {district.description && (
                                                  <span className="mobile-sub-link-desc">
                                                    {district.description}
                                                  </span>
                                                )}
                                              </span>
                                              <span
                                                className="mobile-sub-link-arrow"
                                                aria-hidden="true"
                                              >
                                                <ArrowRightIcon size={15} />
                                              </span>
                                            </DrawerNavLink>
                                          </li>
                                        )
                                      )}
                                    </ul>
                                  </div>

                                  <div className="mobile-sub-group">
                                    <span className="mobile-sub-title">
                                      UK Regional Hubs
                                    </span>
                                    <ul className="mobile-sub-list">
                                      {LOCATIONS_MEGA_MENU.map((loc) => (
                                        <li
                                          key={loc.city}
                                          className="mobile-sub-item"
                                        >
                                          <DrawerNavLink
                                            href={loc.href}
                                            className="mobile-sub-link"
                                            onClick={handleNavigate}
                                          >
                                            <span
                                              className="mobile-icon-tile"
                                              aria-hidden="true"
                                            >
                                              <NavIcon
                                                iconKey={
                                                  loc.iconKey ??
                                                  (loc.hq ? 'hq' : 'hub')
                                                }
                                                size={18}
                                              />
                                            </span>
                                            <span className="mobile-sub-link-body">
                                              <span className="mobile-sub-link-head">
                                                <span className="mobile-sub-link-title">
                                                  {loc.city}
                                                </span>
                                                {(loc.badge || loc.hq) && (
                                                  <span className="mobile-badge">
                                                    {loc.badge ?? 'HQ'}
                                                  </span>
                                                )}
                                              </span>
                                              <span className="mobile-sub-link-desc">
                                                {loc.region}
                                              </span>
                                            </span>
                                            <span
                                              className="mobile-sub-link-arrow"
                                              aria-hidden="true"
                                            >
                                              <ArrowRightIcon size={15} />
                                            </span>
                                          </DrawerNavLink>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </>
                              )}

                              {megaKey === 'about' && (
                                <MobileCategoryGroups
                                  categories={ABOUT_MEGA_GROUPS}
                                  onNavigate={handleNavigate}
                                />
                              )}

                              <DrawerNavLink
                                href={overview.href}
                                className="mobile-overview-link"
                                onClick={handleNavigate}
                              >
                                <span>{overview.label}</span>
                                <ArrowRightIcon size={15} />
                              </DrawerNavLink>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const isHomeActive =
                  item.href === '/' && (pathname === '/' || pathname === null);
                const isLinkActive = active || isHomeActive;

                return (
                  <DrawerNavLink
                    key={item.label}
                    href={item.href}
                    className={
                      isLinkActive
                        ? 'mobile-direct-link active'
                        : 'mobile-direct-link'
                    }
                    ariaCurrent={active ? 'page' : undefined}
                    onClick={handleNavigate}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon
                      size={16}
                      className="mobile-direct-arrow"
                    />
                  </DrawerNavLink>
                );
              })}
            </nav>

            <div className="mobile-drawer-meta">
              <div className="mobile-drawer-ratings">
                {HEADER_RATINGS.map((rating) => (
                  <span key={rating.id} className="mobile-rating-pill">
                    <img
                      src={rating.iconSrc}
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden="true"
                    />
                    <strong>{rating.score}</strong>
                    {rating.label ? <span>{rating.label}</span> : null}
                    {rating.starSrc && (
                      <img
                        src={rating.starSrc}
                        alt=""
                        width={13}
                        height={13}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                ))}
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="mobile-drawer-phone"
                onClick={handleNavigate}
              >
                <PhoneIcon size={16} />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <Button
                variant="primary"
                size="sm"
                href={ctaHref}
                showArrow
                fullWidth
                onClick={handleNavigate}
              >
                {ctaLabel}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
