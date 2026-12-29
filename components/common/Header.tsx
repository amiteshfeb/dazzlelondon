'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/common/Button';
import { MegaMenu } from '@/components/common/MegaMenu';
import { MobileNavDrawer } from '@/components/common/MobileNavDrawer';
import { ChevronDownIcon, PhoneIcon } from '@/components/common/NavIcons';
import { EASE_OUT } from '@/components/motion';
import {
  CONTACT_INFO,
  HEADER_CTA,
  HEADER_LOGO,
  HEADER_NAV_ITEMS,
  HEADER_RATINGS,
} from '@/data/navigation';
import type { MegaMenuKey, NavItem } from '@/types/dazzle';

export interface HeaderProps {
  variant?: 'overlay' | 'solid';
  navItems?: NavItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

type MegaOpenSource = 'hover' | 'click' | 'keyboard' | null;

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
  const [megaState, setMegaState] = useState<{
    key: MegaMenuKey;
    path: string;
  } | null>(null);
  const [hoveredNavLabel, setHoveredNavLabel] = useState<string | null>(null);
  const [mobileExpandedKey, setMobileExpandedKey] =
    useState<MegaMenuKey | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const activeNavItemRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<Partial<Record<MegaMenuKey, HTMLButtonElement | null>>>({});
  const menuToggleRef = useRef<HTMLButtonElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const openSourceRef = useRef<MegaOpenSource>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const menuOpen = openPathname === currentPath;
  const activeMegaKey =
    megaState && megaState.path === currentPath ? megaState.key : null;

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeMegaNow = useCallback(() => {
    cancelCloseTimer();
    openSourceRef.current = null;
    setMegaState(null);
  }, [cancelCloseTimer]);

  const openMegaMenu = useCallback(
    (key: MegaMenuKey, source: Exclude<MegaOpenSource, null>) => {
      cancelCloseTimer();
      openSourceRef.current = source;
      if (source === 'hover') {
        hoverOpenedAtRef.current = Date.now();
      }
      setMegaState({ key, path: currentPath });
    },
    [cancelCloseTimer, currentPath]
  );

  const scheduleMegaClose = useCallback(() => {
    cancelCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      openSourceRef.current = null;
      setMegaState(null);
    }, 160);
  }, [cancelCloseTimer]);

  const closeDrawer = useCallback(() => {
    setOpenPathname(null);
    setMobileExpandedKey(null);
  }, []);

  useEffect(() => {
    return () => cancelCloseTimer();
  }, [cancelCloseTimer]);

  // Escape key closes mega menu or mobile drawer and returns focus to the triggering control.
  useEffect(() => {
    if (!menuOpen && !activeMegaKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (activeMegaKey) {
        const triggerToFocus = triggerRefs.current[activeMegaKey];
        closeMegaNow();
        triggerToFocus?.focus();
      }
      if (menuOpen) {
        closeDrawer();
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, activeMegaKey, closeMegaNow, closeDrawer]);

  // Outside pointerdown closes the open mega menu.
  useEffect(() => {
    if (!activeMegaKey) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        closeMegaNow();
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [activeMegaKey, closeMegaNow]);

  // Clear desktop mega menu at <=1120px and close mobile drawer at >1120px.
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(max-width: 1120px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMegaNow();
      } else {
        closeDrawer();
      }
    };
    mql.addEventListener('change', handleViewportChange);
    return () => mql.removeEventListener('change', handleViewportChange);
  }, [closeMegaNow, closeDrawer]);

  // Body scroll lock & sibling landmark inert containment while mobile drawer is open.
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const siblings = Array.from(
      document.querySelectorAll<HTMLElement>('main, footer, .socials-bar')
    );
    const markedInert: HTMLElement[] = [];

    for (const el of siblings) {
      if (!el.hasAttribute('inert')) {
        el.setAttribute('inert', '');
        markedInert.push(el);
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      for (const el of markedInert) {
        el.removeAttribute('inert');
      }
    };
  }, [menuOpen]);

  const handleActiveNavItemBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const relatedTarget = event.relatedTarget;
    if (
      relatedTarget instanceof Node &&
      activeNavItemRef.current &&
      !activeNavItemRef.current.contains(relatedTarget)
    ) {
      closeMegaNow();
    }
  };

  const headerClassName = [
    'site-header',
    variant === 'solid' ? 'site-header--solid' : '',
    activeMegaKey ? 'is-mega-open' : '',
    menuOpen ? 'is-mobile-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {activeMegaKey && (
        <div
          className="mm-backdrop"
          aria-hidden="true"
          onMouseEnter={() => {
            if (openSourceRef.current === 'hover') {
              scheduleMegaClose();
            }
          }}
          onClick={closeMegaNow}
        />
      )}

      <header
        ref={headerRef}
        className={headerClassName}
        onMouseLeave={() => {
          if (openSourceRef.current === 'hover') {
            scheduleMegaClose();
          }
        }}
      >
        <div className="container header-inner">
          <Link
            href="/"
            className="logo"
            onMouseEnter={closeMegaNow}
            onClick={() => {
              closeMegaNow();
              closeDrawer();
            }}
          >
            <img src={HEADER_LOGO.src} alt={HEADER_LOGO.alt} />
          </Link>

          <nav
            className="nav"
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredNavLabel(null)}
          >
            {navItems.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              const megaKey = item.megaMenuKey;
              const isMegaActive = Boolean(megaKey && activeMegaKey === megaKey);
              const isHovered = hoveredNavLabel === item.label;
              const showIndicator = Boolean(isHovered || isMegaActive);

              if (megaKey) {
                const triggerId = `mega-trigger-${megaKey}`;
                const panelId = `mega-panel-${megaKey}`;
                const triggerClasses = [
                  'nav-trigger',
                  active ? 'active' : '',
                  isMegaActive ? 'mega-trigger-open' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <div
                    key={item.label}
                    ref={isMegaActive ? activeNavItemRef : undefined}
                    className={isMegaActive ? 'nav-item is-open' : 'nav-item'}
                    onBlur={isMegaActive ? handleActiveNavItemBlur : undefined}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[megaKey] = el;
                      }}
                      type="button"
                      id={triggerId}
                      className={triggerClasses}
                      aria-expanded={isMegaActive}
                      aria-controls={panelId}
                      onMouseEnter={() => {
                        setHoveredNavLabel(item.label);
                        openMegaMenu(megaKey, 'hover');
                      }}
                      onFocus={() => {
                        setHoveredNavLabel(item.label);
                        if (activeMegaKey && activeMegaKey !== megaKey) {
                          closeMegaNow();
                        }
                      }}
                      onBlur={() => setHoveredNavLabel(null)}
                      onClick={(event) => {
                        const isKeyboardClick = event.detail === 0;
                        if (activeMegaKey !== megaKey) {
                          openMegaMenu(
                            megaKey,
                            isKeyboardClick ? 'keyboard' : 'click'
                          );
                          return;
                        }
                        if (
                          !isKeyboardClick &&
                          openSourceRef.current === 'hover' &&
                          Date.now() - hoverOpenedAtRef.current < 400
                        ) {
                          openSourceRef.current = 'click';
                          return;
                        }
                        closeMegaNow();
                      }}
                    >
                      <span>{item.label}</span>
                      <motion.span
                        className="nav-chevron-wrap"
                        aria-hidden="true"
                        animate={{
                          rotate: isMegaActive || isHovered ? 180 : 0,
                        }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                      >
                        <ChevronDownIcon className="nav-chevron" size={11} />
                      </motion.span>
                      {showIndicator && (
                        <motion.span
                          layoutId="header-nav-hover-indicator"
                          className="nav-hover-indicator"
                          aria-hidden="true"
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                        />
                      )}
                    </button>

                    {isMegaActive && (
                      <MegaMenu
                        activeKey={megaKey}
                        panelId={panelId}
                        triggerId={triggerId}
                        onNavigate={closeMegaNow}
                        onClose={closeMegaNow}
                        onMouseEnter={cancelCloseTimer}
                        onMouseLeave={() => {
                          if (openSourceRef.current === 'hover') {
                            scheduleMegaClose();
                          }
                        }}
                      />
                    )}
                  </div>
                );
              }

              const linkClasses = [
                'nav-link',
                active ? 'active' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <div key={item.label} className="nav-item">
                  <Link
                    href={item.href}
                    className={linkClasses}
                    aria-current={active ? 'page' : undefined}
                    onMouseEnter={() => {
                      setHoveredNavLabel(item.label);
                      closeMegaNow();
                    }}
                    onFocus={() => {
                      setHoveredNavLabel(item.label);
                      if (activeMegaKey) {
                        closeMegaNow();
                      }
                    }}
                    onBlur={() => setHoveredNavLabel(null)}
                    onClick={() => {
                      setHoveredNavLabel(null);
                      closeMegaNow();
                    }}
                  >
                    <span>{item.label}</span>
                    {showIndicator && (
                      <motion.span
                        layoutId="header-nav-hover-indicator"
                        className="nav-hover-indicator"
                        aria-hidden="true"
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                      />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          <div
            className="header-actions"
            onFocusCapture={() => {
              if (activeMegaKey) {
                closeMegaNow();
              }
            }}
          >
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
                  {(rating.label || rating.starSrc) && (
                    <span className="rating-pill-extra">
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
                  )}
                </span>
              ))}
            </div>

            <a
              href={CONTACT_INFO.phoneHref}
              className="header-phone"
              aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
              onClick={closeMegaNow}
            >
              <PhoneIcon size={18} />
              <span className="header-phone-text">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <Button
              variant="primary"
              size="sm"
              href={ctaHref}
              showArrow
              onClick={() => {
                closeMegaNow();
                closeDrawer();
              }}
            >
              {ctaLabel}
            </Button>

            <button
              ref={menuToggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              onClick={() => {
                closeMegaNow();
                if (menuOpen) {
                  closeDrawer();
                } else {
                  setOpenPathname(currentPath);
                }
              }}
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
                  width="18"
                  height="10"
                  viewBox="0 0 18 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect width="18" height="2" rx="1" fill="currentColor" />
                  <rect y="7" width="18" height="2" rx="1" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <MobileNavDrawer
          isOpen={menuOpen}
          navItems={navItems}
          pathname={pathname}
          ctaHref={ctaHref}
          ctaLabel={ctaLabel}
          expandedKey={mobileExpandedKey}
          onToggleCategory={(key) =>
            setMobileExpandedKey((prev) => (prev === key ? null : key))
          }
          onClose={closeDrawer}
        />
      </header>
    </>
  );
}
