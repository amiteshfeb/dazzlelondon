import type {
  ContactInfo,
  FooterColumn,
  FooterMeta,
  NavItem,
  RatingItem,
  SocialLink,
} from '@/types/dazzle';

export const HEADER_LOGO = {
  src: '/assets/img_769f3ed9.webp',
  alt: 'Dazzle Cleaning',
};

export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services', hasDropdown: true },
  { label: 'Industries', href: '/#industries', hasDropdown: true },
  { label: 'Locations', href: '/#locations', hasDropdown: true },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'About Us', href: '/#people', hasDropdown: true },
  { label: 'Blog', href: '/#insights' },
  { label: 'Contact', href: '/#quote' },
];

export const HEADER_RATINGS: RatingItem[] = [
  {
    id: 'trustpilot',
    score: '4.9',
    label: 'Trustpilot',
    iconSrc: '/assets/figma-tp-star.svg',
  },
  {
    id: 'google',
    score: '4.8',
    iconSrc: '/assets/figma-google-g.svg',
    starSrc: '/assets/figma-google-star.svg',
  },
];

export const CONTACT_INFO: ContactInfo = {
  phoneDisplay: '020 3551 9997',
  phoneHref: 'tel:02035519997',
  emailDisplay: 'hello@dazzle.london',
  emailHref: 'mailto:hello@dazzle.london',
  offices: [
    '32-38 Scrutton Street, London EC2A 4RQ',
    '1, Izabella House, 24-26 Regent Place, Birmingham, B1 3NJ',
  ],
};

export const HEADER_CTA = {
  label: 'Get a Quote',
  href: '/#quote',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Facebook', href: '/' },
  { label: 'Instagram', href: '/' },
  { label: 'LinkedIn', href: '/' },
  { label: 'TikTok', href: '/' },
  { label: 'Messenger', href: '/' },
  { label: 'WhatsApp', href: '/' },
  { label: 'Google Maps', href: '/' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Office Cleaning London', href: '/#services' },
      { label: 'Commercial Cleaning London', href: '/#services' },
      { label: 'Daily Office Cleaning London', href: '/#services' },
      { label: 'Daytime Cleaning & Porters', href: '/#services' },
      { label: 'Communal Block Cleaning', href: '/#services' },
      { label: 'Washroom & Consumables', href: '/#services' },
      { label: 'Window Cleaning London', href: '/#services' },
      { label: 'Carpet Cleaning London', href: '/#services' },
    ],
  },
  {
    title: 'London Areas',
    links: [
      { label: 'City of London', href: '/#locations' },
      { label: 'Shoreditch', href: '/#locations' },
      { label: 'Canary Wharf', href: '/#locations' },
      { label: 'West End', href: '/#locations' },
      { label: 'Holborn', href: '/#locations' },
      { label: 'King’s Cross', href: '/#locations' },
      { label: 'South London', href: '/#locations' },
      { label: 'All London Areas', href: '/#locations' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Corporate Office Cleaning', href: '/#industries' },
      { label: 'Financial Services Cleaning', href: '/#industries' },
      { label: 'Retail Cleaning London', href: '/#industries' },
      { label: 'Technology & AI Cleaning', href: '/#industries' },
      { label: 'Gym Cleaning London', href: '/#industries' },
      { label: 'Co-working Space Cleaning', href: '/#industries' },
      { label: 'School Cleaning London', href: '/#industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/#people' },
      { label: 'Why Us', href: '/#why-us' },
      { label: 'Blog', href: '/#insights' },
      { label: 'Contact', href: '/#quote' },
    ],
  },
];

export const FOOTER_META: FooterMeta = {
  logoSrc: '/assets/img_769f3ed9.webp',
  logoAlt: 'Dazzle',
  description:
    'Award-winning commercial and office cleaning company, and workplace wellbeing partner in London since 2011. 500+ businesses served across London.',
  copyright: '© 2026 Dazzle Office Cleaning Company London Ltd. All rights reserved.',
  legalLinks: [
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms of use', href: '/' },
    { label: 'Sitemap', href: '/' },
  ],
};
