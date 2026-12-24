'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/common/Button';
import {
  CONTACT_INFO,
  HEADER_CTA,
  HEADER_LOGO,
  HEADER_NAV_ITEMS,
  HEADER_RATINGS,
} from '@/data/navigation';
import type { NavItem } from '@/types/dazzle';

export interface HeaderProps {
  variant?: 'overlay' | 'solid';
  navItems?: NavItem[];
  ctaHref?: string;
  ctaLabel?: string;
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
  const menuOpen = openPathname === currentPath;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const headerClassName =
    variant === 'solid' ? 'site-header site-header--solid' : 'site-header';

  const closeDrawer = () => setOpenPathname(null);

  return (
    <header className={headerClassName}>
      <div className="container header-inner">
        <Link href="/" className="logo">
          <img src={HEADER_LOGO.src} alt={HEADER_LOGO.alt} />
        </Link>

        <nav className="nav" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                {item.hasDropdown && (
                  <img
                    src="/assets/figma-nav-chevron.svg"
                    alt=""
                    width={10}
                    height={6}
                    aria-hidden="true"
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

      <div
        id="mobile-nav-drawer"
        className={menuOpen ? 'mobile-drawer open' : 'mobile-drawer'}
        hidden={!menuOpen}
      >
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const active = isNavItemActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={active ? 'active' : undefined}
                aria-current={active ? 'page' : undefined}
                onClick={closeDrawer}
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <img
                    src="/assets/figma-nav-chevron.svg"
                    alt=""
                    width={10}
                    height={6}
                    aria-hidden="true"
                  />
                )}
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
      </div>
    </header>
  );
}
