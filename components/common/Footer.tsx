'use client';

import Link from 'next/link';
import React from 'react';
import { MapPinIcon, SocialIcon } from '@/components/common/NavIcons';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import {
  CONTACT_INFO,
  FOOTER_COLUMNS,
  FOOTER_META,
  SOCIAL_LINKS,
} from '@/data/navigation';
import type { FooterColumn, SocialLink } from '@/types/dazzle';

export interface FooterProps {
  showTrustStrip?: boolean;
  showSocialsBar?: boolean;
  columns?: FooterColumn[];
  socialLinks?: SocialLink[];
}

const TRUST_STRIP_ITEMS = [
  {
    stars: '★★★★★',
    starsColor: '#fbbf24',
    prefix: '',
    value: '4.8',
    suffix: '/5',
    label: '108 Google reviews',
  },
  {
    stars: '★★★★★',
    starsColor: '#00b67a',
    prefix: '',
    value: '4.9',
    suffix: '/5',
    label: 'Trustpilot rating',
  },
  {
    stars: '',
    starsColor: '',
    prefix: '',
    value: '500+',
    suffix: '',
    label: 'London businesses served',
  },
  {
    stars: '',
    starsColor: '',
    prefix: 'Est.',
    value: '2011',
    suffix: '',
    label: '14+ years in London',
  },
  {
    stars: '',
    starsColor: '',
    prefix: '',
    value: '30',
    suffix: 'mins',
    label: 'Quote response time',
  },
];

const EXTERNAL_OR_PROTOCOL_RE = /^(https?:\/\/|tel:|mailto:)/i;
const EXTERNAL_HTTP_RE = /^https?:\/\//i;

function FooterNavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  if (EXTERNAL_OR_PROTOCOL_RE.test(href)) {
    const isHttp = EXTERNAL_HTTP_RE.test(href);
    return (
      <a
        href={href}
        target={isHttp ? '_blank' : undefined}
        rel={isHttp ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return <Link href={href}>{children}</Link>;
}

export function Footer({
  showTrustStrip = true,
  showSocialsBar = true,
  columns = FOOTER_COLUMNS,
  socialLinks = SOCIAL_LINKS,
}: FooterProps) {
  const officeEntries =
    CONTACT_INFO.officeAddressLines && CONTACT_INFO.officeAddressLines.length > 0
      ? CONTACT_INFO.officeAddressLines
      : CONTACT_INFO.offices.map((office) => [office]);

  return (
    <>
      {showTrustStrip && (
        <section
          aria-label="Trust statistics"
          style={{
            background: '#1c0a24',
            padding: '28px 0',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                gap: '16px',
              }}
            >
              {TRUST_STRIP_ITEMS.map((item) => (
                <div
                  key={item.label}
                  style={{
                    background:
                      'radial-gradient(circle at 88% 15%, rgba(238, 38, 121, 0.16) 0%, transparent 60%), linear-gradient(155deg, rgba(247, 161, 196, 0.09) 0%, rgba(255, 255, 255, 0.04) 100%)',
                    border: '1px solid rgba(247, 161, 196, 0.24)',
                    borderRadius: '14px',
                    padding: '20px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '112px',
                    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                  }}
                >
                  {item.stars ? (
                    <div
                      aria-hidden="true"
                      style={{
                        color: item.starsColor,
                        fontSize: '12px',
                        letterSpacing: '2px',
                        marginBottom: '6px',
                      }}
                    >
                      {item.stars}
                    </div>
                  ) : null}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '4px',
                      color: '#ffffff',
                      lineHeight: 1.1,
                    }}
                  >
                    {item.prefix ? (
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 500,
                          color: 'rgba(255, 255, 255, 0.72)',
                        }}
                      >
                        {item.prefix}
                      </span>
                    ) : null}
                    <strong style={{ fontSize: '28px', fontWeight: 700 }}>
                      {item.value}
                    </strong>
                    {item.suffix ? (
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: 'rgba(255, 255, 255, 0.72)',
                        }}
                      >
                        {item.suffix}
                      </span>
                    ) : null}
                  </div>
                  <div
                    style={{
                      marginTop: '6px',
                      fontSize: '13px',
                      color: 'rgba(255, 255, 255, 0.78)',
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {showSocialsBar && (
        <Reveal className="socials-bar" y={12} duration={0.45}>
          <div className="container socials-inner">
            <strong>Check Our Socials!</strong>
            <div className="social-links">
              {socialLinks.map((social) => (
                <FooterNavLink key={social.label} href={social.href}>
                  <SocialIcon iconKey={social.iconKey} size={15} />
                  <span>{social.label}</span>
                </FooterNavLink>
              ))}
            </div>
          </div>
        </Reveal>
      )}

      <footer className="site-footer">
        <div className="container">
          <Stagger className="footer-grid" staggerDelay={0.06}>
            <StaggerItem className="footer-brand" y={14}>
              <Link href="/">
                <img src={FOOTER_META.logoSrc} alt={FOOTER_META.logoAlt} />
              </Link>
              <p className="footer-brand-desc">{FOOTER_META.description}</p>
              <address className="footer-offices">
                {officeEntries.map((lines) => (
                  <div key={lines.join(' ')} className="footer-office-entry">
                    <MapPinIcon size={15} className="footer-office-icon" />
                    <span className="footer-office-lines">
                      {lines.map((line, lineIndex) => (
                        <React.Fragment key={line}>
                          {lineIndex > 0 && <br />}
                          {line}
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                ))}
              </address>
              <p className="footer-contact">
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
                {' · '}
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.emailDisplay}</a>
              </p>
            </StaggerItem>

            {columns.map((column) => (
              <StaggerItem key={column.title} className="footer-col" y={14}>
                <h4>{column.title}</h4>
                <ul>
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <FooterNavLink href={link.href}>{link.label}</FooterNavLink>
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="footer-bottom" y={10} delay={0.1}>
            <span>{FOOTER_META.copyright}</span>
            <div className="footer-legal">
              {FOOTER_META.legalLinks.map((link) => (
                <FooterNavLink key={link.label} href={link.href}>
                  {link.label}
                </FooterNavLink>
              ))}
            </div>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
