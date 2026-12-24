import type {
  ContactInfo,
  FooterColumn,
  FooterMeta,
  MegaMenuAboutCard,
  MegaMenuCategory,
  MegaMenuLocationCard,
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
  { label: 'Services', href: '/#services', hasDropdown: true, megaMenuKey: 'services' },
  { label: 'Industries', href: '/#industries', hasDropdown: true, megaMenuKey: 'industries' },
  { label: 'Locations', href: '/#locations', hasDropdown: true, megaMenuKey: 'locations' },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'About Us', href: '/#people', hasDropdown: true, megaMenuKey: 'about' },
  { label: 'Blog', href: '/#insights' },
  { label: 'Contact', href: '/#quote' },
];

export const SERVICES_MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'cleaning',
    label: 'Cleaning',
    tagline: 'Core daily & specialist cleaning built for London workplaces.',
    imageSrc: '/assets/img_ac330fe7.webp',
    imageAlt: 'Office Cleaning in London',
    links: [
      {
        label: 'Office Cleaning London',
        href: 'https://dazzle.london/services/office-cleaning-london/',
        description: 'Tailored daily and weekly programmes for modern offices.',
        imageSrc: '/assets/img_ac330fe7.webp',
        badge: 'Popular',
      },
      {
        label: 'Daytime Office Cleaning & Workplace',
        href: 'https://dazzle.london/services/daytime-office-cleaning-janitorial-services-london/',
        description: 'Discreet uniformed porters keeping spaces spotless all day.',
        imageSrc: '/assets/img_ace02cdc.webp',
      },
      {
        label: 'Commercial Cleaning',
        href: 'https://dazzle.london/commercial-cleaning-in-london/',
        description: 'End-to-end commercial standards across multi-site estates.',
        imageSrc: '/assets/img_7366beac.webp',
      },
      {
        label: 'Communal Cleaning',
        href: 'https://dazzle.london/services/communal-block-cleaning/',
        description: 'Lobbies, stairwells and shared areas maintained to perfection.',
        imageSrc: '/assets/img_06b49aa2.webp',
      },
      {
        label: 'Window Cleaning',
        href: 'https://dazzle.london/services/window-cleaning-london/',
        description: 'Crystal-clear internal and high-reach external glazing.',
        imageSrc: '/assets/img_8f378603.webp',
      },
      {
        label: 'Office Carpet Cleaning',
        href: 'https://dazzle.london/services/office-carpet-cleaning-london/',
        description: 'Deep extraction care that extends floor life and freshness.',
        imageSrc: '/assets/img_1e766c26.webp',
      },
      {
        label: 'Daily Cleaning',
        href: 'https://dazzle.london/services/daily-office-cleaning-london/',
        description: 'Consistent, checklist-verified daily care from vetted teams.',
        imageSrc: '/assets/img_cd1f073a.webp',
      },
    ],
  },
  {
    id: 'auxiliary',
    label: 'Auxiliary Services',
    tagline: 'Workplace wellbeing, facilities & consumables under one partner.',
    imageSrc: '/assets/img_1cc35105.webp',
    imageAlt: 'Washroom and Auxiliary Workplace Services',
    links: [
      {
        label: 'Reception Management Solutions',
        href: 'https://dazzle.london/services/london-reception-security-services/',
        description: 'Front-of-house hospitality and seamless visitor security.',
        imageSrc: '/assets/img_8a2448d7.webp',
      },
      {
        label: 'Office Wellbeing Solutions',
        href: 'https://dazzle.london/services/office-wellbeing-solutions-london/',
        description: 'Healthy, inviting environments that boost team morale.',
        imageSrc: '/assets/img_10ffedfd.webp',
        badge: 'New',
      },
      {
        label: 'Handy Person Service',
        href: 'https://dazzle.london/services/handy-person-service-3079/',
        description: 'Fast reactive maintenance and minor workplace repairs.',
        imageSrc: '/assets/img_22d8bf72.webp',
      },
      {
        label: 'Office Carpet Cleaning',
        href: 'https://dazzle.london/services/office-carpet-cleaning-london/',
        description: 'Scheduled deep-clean cycles for high-traffic office floors.',
        imageSrc: '/assets/img_1e766c26.webp',
      },
      {
        label: 'Waste Management Specialists',
        href: 'https://dazzle.london/services/waste-management-solutions-london/',
        description: 'Compliant recycling, confidential waste and ESG reporting.',
        imageSrc: '/assets/img_68d02747.webp',
      },
      {
        label: 'Washroom Services & Consumables Management',
        href: 'https://dazzle.london/services/washroom-services-london/',
        description: 'Automated restocking, sanitary bins and hygiene solutions.',
        imageSrc: '/assets/img_1cc35105.webp',
      },
    ],
  },
];

export const INDUSTRIES_MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'workspaces',
    label: 'Workspaces',
    tagline: 'Trusted by corporate, legal, finance and tech leaders.',
    imageSrc: '/assets/img_8a2448d7.webp',
    imageAlt: 'Corporate Workspaces',
    links: [
      { label: 'Embassy Cleaning', href: 'https://dazzle.london/industries/embassy-cleaning-london/' },
      { label: 'Co-Working Cleaning', href: 'https://dazzle.london/industries/co-working-cleaning-london/' },
      { label: 'Student Accommodation', href: 'https://dazzle.london/industries/student-accommodation-cleaning-london/' },
      { label: 'Healthcare & Medical Cleaning', href: 'https://dazzle.london/industries/healthcare-and-medical-cleaning-london/' },
      { label: 'Financial Services Cleaning', href: 'https://dazzle.london/industries/financial-services-cleaning-london/' },
      { label: 'Technology & AI Company Cleaning', href: 'https://dazzle.london/industries/technology-company-cleaning-london/' },
      { label: 'Law Firm & Legal Services Cleaning', href: 'https://dazzle.london/industries/law-firm-cleaning-london/' },
    ],
  },
  {
    id: 'property',
    label: 'Property & Facilities',
    tagline: 'Discreet, compliant care for high-value sites and estates.',
    imageSrc: '/assets/img_7cbbe398.webp',
    imageAlt: 'Property & Facilities',
    links: [
      { label: 'Property Management', href: 'https://dazzle.london/industries/property-management-cleaning-london/' },
      { label: 'Car Dealership & Showroom Cleaning', href: 'https://dazzle.london/industries/car-dealerships-showroom-cleaning-in-london/' },
      { label: 'Data Centre Cleaning', href: 'https://dazzle.london/industries/data-centre-and-secure-site-cleaning-london/' },
    ],
  },
  {
    id: 'retail',
    label: 'Retail & Leisure',
    tagline: 'Immaculate customer-facing spaces for luxury & hospitality brands.',
    imageSrc: '/assets/img_66b6f9d9.webp',
    imageAlt: 'Luxury Retail & Leisure',
    links: [
      { label: 'Hospitality', href: 'https://dazzle.london/industries/professional-hospitality-cleaning-services/' },
      { label: 'Luxury Retail Cleaning', href: 'https://dazzle.london/services/luxury-retail-cleaning-london/' },
      { label: 'Retail Boutique Cleaning', href: 'https://dazzle.london/services/retail-boutique-cleaning-london/' },
      { label: 'Gym & Health Club Cleaning', href: 'https://dazzle.london/industries/gym-health-club-cleaning-london/' },
      { label: 'Luxury Retail Shop Cleaning', href: 'https://dazzle.london/services/retail-cleaning-london/' },
      { label: 'Theatres & Cinema Cleaning', href: 'https://dazzle.london/industries/theatres-cinema-cleaning-london/' },
    ],
  },
  {
    id: 'industrial',
    label: 'Industrial & Logistics',
    tagline: 'Heavy-duty, H&S compliant cleans for active sites.',
    imageSrc: '/assets/img_6af07208.webp',
    imageAlt: 'Industrial & Logistics',
    links: [
      { label: 'Warehouse Cleaning in London', href: 'https://dazzle.london/industries/warehouse-and-logistics-cleaning-london/' },
      { label: 'Construction Cleaning in London', href: 'https://dazzle.london/industries/after-build-and-construction-cleaning-london/' },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    tagline: 'DBS-vetted teams safeguarding schools and campuses.',
    imageSrc: '/assets/img_fde9dfad.webp',
    imageAlt: 'Education & Schools',
    links: [
      { label: 'School Cleaning in London', href: 'https://dazzle.london/industries/school-and-education-cleaning-london/' },
    ],
  },
];

export const LOCATIONS_MEGA_MENU: MegaMenuLocationCard[] = [
  {
    city: 'London',
    region: 'EC2A · Greater London',
    description: 'Our headquarters serving 500+ offices across Central, City & Canary Wharf.',
    href: 'https://dazzle.london/locations/london/',
    imageSrc: '/assets/img_1e766c26.webp',
    imageAlt: 'London commercial cleaning',
    hq: true,
  },
  {
    city: 'Manchester',
    region: 'North West',
    description: 'Dedicated teams across Spinningfields, Deansgate & MediaCity.',
    href: 'https://dazzle.london/locations/manchester-commercial-cleaning/',
    imageSrc: '/assets/img_7366beac.webp',
    imageAlt: 'Manchester commercial cleaning',
  },
  {
    city: 'Leeds',
    region: 'Yorkshire',
    description: 'Tailored office & commercial cleaning throughout Leeds city centre.',
    href: 'https://dazzle.london/locations/leeds-commercial-cleaning/',
    imageSrc: '/assets/img_ac330fe7.webp',
    imageAlt: 'Leeds commercial cleaning',
  },
  {
    city: 'Birmingham',
    region: 'West Midlands',
    description: 'Regional hub at Regent Place delivering reliable workplace care.',
    href: 'https://dazzle.london/locations/birmingham-office-cleaning/',
    imageSrc: '/assets/img_52c4f188.webp',
    imageAlt: 'Birmingham office cleaning',
  },
];

export const ABOUT_MEGA_MENU: MegaMenuAboutCard[] = [
  {
    label: 'About Us',
    eyebrow: 'Est. 2011',
    description: 'Meet the people, culture and standards behind Dazzle London.',
    href: 'https://dazzle.london/about-us/',
    imageSrc: '/assets/img_f6adba87.webp',
    imageAlt: 'About Dazzle London',
  },
  {
    label: 'Accreditations & Awards',
    eyebrow: 'ISO & SafeContractor',
    description: 'Industry-recognised compliance, safety and service excellence.',
    href: 'https://dazzle.london/about-us/accreditations-awards/',
    imageSrc: '/assets/img_ccdb713d.webp',
    imageAlt: 'Accreditations and Awards',
  },
  {
    label: 'Sustainability',
    eyebrow: '100% EV Fleet',
    description: 'Low-impact chemicals, carbon-offset cleaning and ethical sourcing.',
    href: 'https://dazzle.london/about-us/our-sustainability-and-ethical-practices/',
    imageSrc: '/assets/img_f2655351.webp',
    imageAlt: 'Sustainability at Dazzle',
  },
  {
    label: 'ESG',
    eyebrow: 'Governance & People',
    description: 'Real Living Wage employer with transparent ESG reporting.',
    href: 'https://dazzle.london/about-us/environmental-social-and-governance-esg/',
    imageSrc: '/assets/img_9a09b54a.webp',
    imageAlt: 'ESG at Dazzle',
  },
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
