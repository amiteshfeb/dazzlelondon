'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/common/Button';
import { MegaMenu } from '@/components/common/MegaMenu';
import { EASE_OUT } from '@/components/motion';
import {
  ABOUT_MEGA_MENU,
  CONTACT_INFO,
  HEADER_CTA,
  HEADER_LOGO,
  HEADER_NAV_ITEMS,
  HEADER_RATINGS,
  INDUSTRIES_MEGA_MENU,
  LOCATIONS_MEGA_MENU,
  SERVICES_MEGA_MENU,
} from '@/data/navigation';
import type { MegaMenuKey, NavItem } from '@/types/dazzle';

export interface HeaderProps {
  variant?: 'overlay' | 'solid';
  navItems?: NavItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

function MobileNavLink({
  href,
  style,
  onClick,
  children,
}: {
  href: string;
  style?: React.CSSProperties;
  onClick: () => void;
  children: React.ReactNode;
}) {
  if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
    const isHttp = EXTERNAL_HTTP_RE.test(href);
    return (
      <a
        href={href}
        style={style}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} style={style} onClick={onClick}>
      {children}
    </Link>
  );
}

function isNavItemActive(pathname: string | null, href: string): boolean {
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

export function Header({
  variant = 'overlay',
  navItems = HEADER_NAV_ITEMS,
  ctaHref = HEADER_CTA.href,
  ctaLabel = HEADER_CTA.label,
}: HeaderProps) {
  const pathname = usePathname();
  const currentPath = pathname ?? '/';
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [activeMegaKey, setActiveMegaKey] = useState<MegaMenuKey | null>(null);
  const [hoveredNavLabel, setHoveredNavLabel] = useState<string | null>(null);
  const [mobileExpandedKey, setMobileExpandedKey] = useState<MegaMenuKey | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const menuOpen = openPathname === currentPath;

  const cancelCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMegaMenu = (key: MegaMenuKey) => {
    cancelCloseTimer();
    setActiveMegaKey(key);
  };

  const scheduleMegaClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMegaKey(null);
    }, 160);
  };

  const closeMegaNow = () => {
    cancelCloseTimer();
    setActiveMegaKey(null);
  };

  useEffect(() => {
    return () => cancelCloseTimer();
  }, []);

  useEffect(() => {
    if (!menuOpen && !activeMegaKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
        setActiveMegaKey(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, activeMegaKey]);

  const headerClassName =
    variant === 'solid'
      ? `site-header site-header--solid${activeMegaKey ? ' is-mega-open' : ''}`
      : `site-header${activeMegaKey ? ' is-mega-open' : ''}`;

  const closeDrawer = () => {
    setOpenPathname(null);
    setMobileExpandedKey(null);
  };

  return (
    <header
      className={headerClassName}
      onMouseLeave={scheduleMegaClose}
    >
      <div className="container header-inner">
        <Link href="/" className="logo" onMouseEnter={closeMegaNow}>
          <img src={HEADER_LOGO.src} alt={HEADER_LOGO.alt} />
        </Link>

        <nav
          className="nav"
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNavLabel(null)}
        >
          {navItems.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            const isMegaActive = item.megaMenuKey && activeMegaKey === item.megaMenuKey;
            const isHovered = hoveredNavLabel === item.label;
            const showIndicator = Boolean(isHovered || isMegaActive);
            const classes = [
              active ? 'active' : '',
              isMegaActive ? 'mega-trigger-open' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Link
                key={item.label}
                href={item.href}
                className={classes || undefined}
                style={{ position: 'relative' }}
                aria-current={active ? 'page' : undefined}
                aria-expanded={item.megaMenuKey ? Boolean(isMegaActive) : undefined}
                onMouseEnter={() => {
                  setHoveredNavLabel(item.label);
                  if (item.megaMenuKey) {
                    openMegaMenu(item.megaMenuKey);
                  } else {
                    closeMegaNow();
                  }
                }}
                onFocus={() => {
                  setHoveredNavLabel(item.label);
                  if (item.megaMenuKey) {
                    openMegaMenu(item.megaMenuKey);
                  }
                }}
                onBlur={() => setHoveredNavLabel(null)}
                onClick={() => {
                  setHoveredNavLabel(null);
                  closeMegaNow();
                }}
              >
                {item.label}
                {item.hasDropdown && (
                  <motion.img
                    src="/assets/figma-nav-chevron.svg"
                    alt=""
                    width={10}
                    height={6}
                    className="nav-chevron"
                    aria-hidden="true"
                    animate={{ rotate: isMegaActive || isHovered ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  />
                )}
                {showIndicator && (
                  <motion.span
                    layoutId="header-nav-hover-indicator"
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: -4,
                      height: 2,
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #8e1f5e, #ee2679)',
                      pointerEvents: 'none',
                    }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <div className="header-ratings">
            {HEADER_RATINGS.map((rating) => (
              <span key={rating.id} className="rating-pill">
                <img
                  src={rating.iconSrc}
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />{' '}
                <strong>{rating.score}</strong>
                {rating.label ? ` ${rating.label}` : ''}
                {rating.starSrc && (
                  <>
                    {' '}
                    <img
                      src={rating.starSrc}
                      alt=""
                      width={13}
                      height={13}
                      aria-hidden="true"
                    />
                  </>
                )}
              </span>
            ))}
          </div>

          <a href={CONTACT_INFO.phoneHref} className="header-phone">
            <img
              src="/assets/figma-phone.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
            />{' '}
            {CONTACT_INFO.phoneDisplay}
          </a>

          <Button variant="primary" size="sm" href={ctaHref} showArrow>
            {ctaLabel}
          </Button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() =>
              setOpenPathname((prev) => (prev === currentPath ? null : currentPath))
            }
          >
            {menuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7H20" />
                <path d="M4 12H20" />
                <path d="M4 17H20" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <MegaMenu
        activeKey={activeMegaKey}
        onClose={closeMegaNow}
        onMouseEnter={cancelCloseTimer}
        onMouseLeave={scheduleMegaClose}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer open"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
          >
            <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const active = isNavItemActive(pathname, item.href);
                if (item.megaMenuKey) {
                  const isExpanded = mobileExpandedKey === item.megaMenuKey;
                  return (
                    <div key={item.label} className="mobile-accordion">
                      <button
                        type="button"
                        className={isExpanded ? 'mobile-accordion-trigger open' : 'mobile-accordion-trigger'}
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileExpandedKey((prev) =>
                            prev === item.megaMenuKey ? null : item.megaMenuKey ?? null
                          )
                        }
                      >
                        <span>{item.label}</span>
                        <motion.img
                          src="/assets/figma-nav-chevron.svg"
                          alt=""
                          width={10}
                          height={6}
                          className="nav-chevron"
                          aria-hidden="true"
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            className="mobile-accordion-body"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: EASE_OUT }}
                            style={{ overflow: 'hidden' }}
                          >
                            {item.megaMenuKey === 'services' && (
                              <>
                                {SERVICES_MEGA_MENU.map((cat) => (
                                  <div key={cat.id} className="mobile-sub-group">
                                    <span className="mobile-sub-title">{cat.label}</span>
                                    {cat.links.map((link) => (
                                      <MobileNavLink
                                        key={link.label}
                                        href={link.href}
                                        onClick={closeDrawer}
                                      >
                                        {link.label}
                                      </MobileNavLink>
                                    ))}
                                  </div>
                                ))}
                                <MobileNavLink
                                  href="/services"
                                  style={{ color: 'var(--pink-soft)', fontWeight: 600 }}
                                  onClick={closeDrawer}
                                >
                                  View all Services →
                                </MobileNavLink>
                              </>
                            )}
                            {item.megaMenuKey === 'industries' &&
                              INDUSTRIES_MEGA_MENU.map((cat) => (
                                <div key={cat.id} className="mobile-sub-group">
                                  <span className="mobile-sub-title">{cat.label}</span>
                                  {cat.links.map((link) => (
                                    <MobileNavLink
                                      key={link.label}
                                      href={link.href}
                                      onClick={closeDrawer}
                                    >
                                      {link.label}
                                    </MobileNavLink>
                                  ))}
                                </div>
                              ))}
                            {item.megaMenuKey === 'locations' && (
                              <>
                                {LOCATIONS_MEGA_MENU.map((loc) => (
                                  <MobileNavLink
                                    key={loc.city}
                                    href={loc.href}
                                    onClick={closeDrawer}
                                  >
                                    {loc.city}
                                  </MobileNavLink>
                                ))}
                                <MobileNavLink
                                  href="/locations"
                                  style={{ color: 'var(--pink-soft)', fontWeight: 600 }}
                                  onClick={closeDrawer}
                                >
                                  View all Locations →
                                </MobileNavLink>
                              </>
                            )}
                            {item.megaMenuKey === 'about' &&
                              ABOUT_MEGA_MENU.map((card) => (
                                <MobileNavLink
                                  key={card.label}
                                  href={card.href}
                                  onClick={closeDrawer}
                                >
                                  {card.label}
                                </MobileNavLink>
                              ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={active ? 'active' : undefined}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeDrawer}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mobile-drawer-meta">
              <div className="mobile-drawer-ratings">
                {HEADER_RATINGS.map((rating) => (
                  <span key={rating.id} className="rating-pill">
                    <img
                      src={rating.iconSrc}
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden="true"
                    />{' '}
                    <strong>{rating.score}</strong>
                    {rating.label ? ` ${rating.label}` : ''}
                    {rating.starSrc && (
                      <>
                        {' '}
                        <img
                          src={rating.starSrc}
                          alt=""
                          width={13}
                          height={13}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </span>
                ))}
              </div>

              <a
                href={CONTACT_INFO.phoneHref}
                className="mobile-drawer-phone"
                onClick={closeDrawer}
              >
                <img
                  src="/assets/figma-phone.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />{' '}
                {CONTACT_INFO.phoneDisplay}
              </a>

              <Button
                variant="primary"
                size="sm"
                href={ctaHref}
                showArrow
                fullWidth
                onClick={closeDrawer}
              >
                {ctaLabel}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
