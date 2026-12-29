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
  showSocialsBar?: boolean;
  columns?: FooterColumn[];
  socialLinks?: SocialLink[];
}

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
