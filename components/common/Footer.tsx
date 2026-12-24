import Link from 'next/link';
import React from 'react';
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
  return (
    <>
      {showSocialsBar && (
        <div className="socials-bar">
          <div className="container socials-inner">
            <strong>Check Our Socials!</strong>
            <div className="social-links">
              {socialLinks.map((social) => (
                <FooterNavLink key={social.label} href={social.href}>
                  {social.label}
                </FooterNavLink>
              ))}
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/">
                <img src={FOOTER_META.logoSrc} alt={FOOTER_META.logoAlt} />
              </Link>
              <p className="footer-brand-desc">{FOOTER_META.description}</p>
              <p className="footer-offices">
                {CONTACT_INFO.offices.map((office, index) => (
                  <React.Fragment key={office}>
                    {index > 0 && <br />}
                    {office}
                  </React.Fragment>
                ))}
              </p>
              <p className="footer-contact">
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
                {' · '}
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.emailDisplay}</a>
              </p>
            </div>

            {columns.map((column) => (
              <div key={column.title} className="footer-col">
                <h4>{column.title}</h4>
                <ul>
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <FooterNavLink href={link.href}>{link.label}</FooterNavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="footer-bottom">
            <span>{FOOTER_META.copyright}</span>
            <div className="footer-legal">
              {FOOTER_META.legalLinks.map((link) => (
                <FooterNavLink key={link.label} href={link.href}>
                  {link.label}
                </FooterNavLink>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
