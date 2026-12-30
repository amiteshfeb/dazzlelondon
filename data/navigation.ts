import type {
  ContactInfo,
  FooterColumn,
  FooterMeta,
  HeaderNavItem,
  LondonDistrictNavItem,
  MegaMenuAboutCard,
  MegaMenuCategory,
  MegaMenuFooterConfig,
  MegaMenuKey,
  MegaMenuLocationCard,
  MegaMenuOverviewLink,
  MegaMenuSpotlight,
  RatingItem,
  SocialLink,
} from '@/types/dazzle';

export const HEADER_LOGO = {
  src: '/assets/img_769f3ed9.webp',
  alt: 'Dazzle Cleaning',
};

export const HEADER_NAV_ITEMS: HeaderNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', hasDropdown: true, megaMenuKey: 'services' },
  { label: 'Industries', href: '/industries', hasDropdown: true, megaMenuKey: 'industries' },
  { label: 'Locations', href: '/locations', hasDropdown: true, megaMenuKey: 'locations' },
  { label: 'Why Us', href: '/#why-us' },
  { label: 'About Us', href: '/#people', hasDropdown: true, megaMenuKey: 'about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contactus/' },
];

export const SERVICES_MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'core-cleaning',
    label: 'Core & Daily Cleaning',
    tagline: 'Tailored daily, daytime and commercial programmes for London workplaces.',
    imageSrc: '/assets/office-cleaning-london-stock.jpg',
    imageAlt: 'Core and daily office cleaning in London',
    links: [
      {
        label: 'Office Cleaning London',
        href: '/services/office-cleaning-london',
        description: 'Tailored daily & weekly programmes for offices',
        imageSrc: '/assets/office-cleaning-london-stock.jpg',
        badge: 'Popular',
        iconKey: 'office',
      },
      {
        label: 'Daily Office Cleaning',
        href: '/services/daily-office-cleaning-london',
        description: 'Checklist-verified 5–7 day routines',
        imageSrc: '/assets/img_cd1f073a.webp',
        iconKey: 'daily',
      },
      {
        label: 'Commercial Cleaning',
        href: '/services/commercial-cleaning-london',
        description: 'Retail, gyms, schools, medical & showrooms',
        imageSrc: '/assets/img_7366beac.webp',
        iconKey: 'commercial',
      },
      {
        label: 'Daytime Cleaning & Porters',
        href: '/services/daytime-office-cleaning-janitorial-services-london',
        description: 'Discreet uniformed daytime housekeeping',
        imageSrc: '/assets/img_ace02cdc.webp',
        iconKey: 'daytime',
      },
    ],
  },
  {
    id: 'specialist-care',
    label: 'Specialist & Estate Care',
    tagline: 'Communal estates, glazing, deep floor extraction and reactive maintenance.',
    imageSrc: '/assets/img_8f378603.webp',
    imageAlt: 'Specialist glazing, communal and carpet care',
    links: [
      {
        label: 'Communal & Block Cleaning',
        href: '/services/communal-block-cleaning',
        description: 'Lobbies, stairwells & managed estates',
        imageSrc: '/assets/img_06b49aa2.webp',
        iconKey: 'communal',
      },
      {
        label: 'Window & Glazing Cleaning',
        href: '/services/window-cleaning-london',
        description: 'Internal partitions & pure-water exteriors',
        imageSrc: '/assets/img_8f378603.webp',
        iconKey: 'window',
      },
      {
        label: 'Office Carpet Cleaning',
        href: '/services/office-carpet-cleaning-london',
        description: 'Out-of-hours deep extraction & stain care',
        imageSrc: '/assets/office-floor-care-london.webp',
        iconKey: 'carpet',
      },
      {
        label: 'Handy Person Service',
        href: '/services/handy-person-service',
        description: 'Reactive repairs & scheduled snagging',
        imageSrc: '/assets/img_22d8bf72.webp',
        iconKey: 'handyperson',
      },
    ],
  },
  {
    id: 'workplace-esg',
    label: 'Workplace & ESG Support',
    tagline: 'Washrooms, front-of-house hospitality, wellbeing perks and recycling.',
    imageSrc: '/assets/img_1cc35105.webp',
    imageAlt: 'Washroom, reception, wellbeing and waste services',
    links: [
      {
        label: 'Washroom & Consumables',
        href: '/services/washroom-services-london',
        description: 'Automated restocking & sanitary compliance',
        imageSrc: '/assets/img_1cc35105.webp',
        iconKey: 'washroom',
      },
      {
        label: 'Reception Management',
        href: '/services/london-reception-security-services',
        description: 'Front-of-house hosts & visitor concierge',
        imageSrc: '/assets/img_8a2448d7.webp',
        iconKey: 'reception',
      },
      {
        label: 'Office Wellbeing Solutions',
        href: '/services/office-wellbeing-solutions-london',
        description: 'Fresh fruit, healthy snacks & office yoga',
        imageSrc: '/assets/img_10ffedfd.webp',
        badge: 'New',
        iconKey: 'wellbeing',
      },
      {
        label: 'Waste Management',
        href: '/services/waste-management-solutions-london',
        description: 'Simpler Recycling & ESG diversion data',
        imageSrc: '/assets/waste-truck-london.jpg',
        iconKey: 'waste',
      },
    ],
  },
];

export const INDUSTRIES_MEGA_MENU: MegaMenuCategory[] = [
  {
    id: 'corporate-professional',
    label: 'Corporate & Professional',
    tagline: 'Trusted by corporate HQs, legal chambers, finance and tech leaders.',
    imageSrc: '/assets/img_8a2448d7.webp',
    imageAlt: 'Corporate and professional workplaces',
    links: [
      {
        label: 'Corporate Offices & HQs',
        href: '/industries/corporate-and-multi-site-cleaning-london/',
        description: 'Multi-floor workplace care & live audits',
        iconKey: 'corporate',
      },
      {
        label: 'Financial Services & Banking',
        href: '/industries/financial-services-cleaning-london/',
        description: 'Pre-08:00 trading floor & client readiness',
        iconKey: 'finance',
      },
      {
        label: 'Law Firms & Chambers',
        href: 'https://dazzle.london/industries/law-firm-cleaning-london/',
        description: 'GDPR clean-desk & DBS-vetted confidentiality',
        iconKey: 'legal',
      },
      {
        label: 'Technology & AI Campuses',
        href: '/industries/technology-company-cleaning-london/',
        description: 'Hybrid-flexible cleaning & pantry wellbeing',
        iconKey: 'tech',
      },
    ],
  },
  {
    id: 'commercial-leisure',
    label: 'Commercial, Retail & Leisure',
    tagline: 'Immaculate customer-facing spaces for retail, hospitality and flex hubs.',
    imageSrc: '/assets/img_66b6f9d9.webp',
    imageAlt: 'Retail, hospitality and leisure environments',
    links: [
      {
        label: 'Luxury Retail & Showrooms',
        href: '/industries/retail-spaces-showrooms',
        description: 'Pre-opening glass, stone & fitting-room care',
        iconKey: 'retail',
      },
      {
        label: 'Hospitality & Venues',
        href: 'https://dazzle.london/industries/professional-hospitality-cleaning-services/',
        description: 'Front-of-house polish & guest presentation',
        iconKey: 'hospitality',
      },
      {
        label: 'Gyms & Health Clubs',
        href: '/industries/gym-health-club-cleaning-london/',
        description: 'Antimicrobial equipment & shower hygiene',
        iconKey: 'gym',
      },
      {
        label: 'Co-Working & Flex Spaces',
        href: '/industries/co-working-cleaning-london/',
        description: 'Continuous kitchen & meeting-room resets',
        iconKey: 'coworking',
      },
    ],
  },
  {
    id: 'estates-regulated',
    label: 'Estates, Regulated & Education',
    tagline: 'Discreet, compliant care for managed estates, clinics, schools and fit-outs.',
    imageSrc: '/assets/img_7cbbe398.webp',
    imageAlt: 'Managed estates, schools and regulated sites',
    links: [
      {
        label: 'Property & Managing Agents',
        href: '/services/communal-block-cleaning',
        description: 'Photo-audited lobbies, lifts & bin stores',
        iconKey: 'property',
      },
      {
        label: 'Schools & Education',
        href: '/industries/school-and-education-cleaning-london/',
        description: 'Enhanced DBS teams & low-VOC products',
        iconKey: 'education',
      },
      {
        label: 'Healthcare & Medical Clinics',
        href: '/contactus/?service=commercial-cleaning-london',
        description: 'CQC-aligned colour-coded infection control',
        iconKey: 'medical',
      },
      {
        label: 'Industrial, Logistics & Fit-Out',
        href: '/contactus/?service=window-cleaning-london',
        description: 'Sparkle cleans, glazing & heavy-duty sites',
        iconKey: 'industrial',
      },
    ],
  },
];

export const LONDON_DISTRICTS_MEGA_MENU: LondonDistrictNavItem[] = [
  {
    label: 'City of London',
    postcodeTag: 'EC2–EC4',
    href: '/locations/london/city-of-london/',
    description: 'Bank, Moorgate & Liverpool Street',
    iconKey: 'district',
  },
  {
    label: 'Shoreditch & Old Street',
    postcodeTag: 'EC2A HQ',
    href: '/locations/london/shoreditch/',
    description: 'Tech City, Hoxton & Clerkenwell',
    iconKey: 'hq',
  },
  {
    label: 'West End & Mayfair',
    postcodeTag: 'W1 · WC2',
    href: '/locations/london/west-end/',
    description: 'Mayfair, Soho & Covent Garden',
    iconKey: 'district',
  },
  {
    label: 'Canary Wharf & Docklands',
    postcodeTag: 'E14',
    href: '/locations/london/canary-wharf/',
    description: 'Canada Square & Wood Wharf',
    iconKey: 'district',
  },
  {
    label: 'South London & Victoria',
    postcodeTag: 'SE1 · SW1',
    href: '/locations/london/south-london/',
    description: 'London Bridge, Waterloo & Nine Elms',
    iconKey: 'district',
  },
  {
    label: 'Holborn & Midtown',
    postcodeTag: 'WC1 · WC2',
    href: '/locations/london/holborn/',
    description: 'Chancery Lane & Bloomsbury',
    iconKey: 'district',
  },
  {
    label: "King's Cross & Euston",
    postcodeTag: 'N1C · NW1',
    href: '/locations/london/kings-cross-euston/',
    description: 'Pancras Square & Knowledge Quarter',
    iconKey: 'district',
  },
  {
    label: 'Stratford & East London',
    postcodeTag: 'E15 · E20',
    href: '/locations/london/stratford-olympic-park/',
    description: 'IQL, Here East & Olympic Park',
    iconKey: 'district',
  },
];

export const LOCATIONS_MEGA_MENU: MegaMenuLocationCard[] = [
  {
    city: 'London',
    region: 'EC2A · Greater London (375+ operatives)',
    description: 'Our headquarters serving 500+ offices across Central, City & Canary Wharf.',
    href: '/locations/london',
    imageSrc: '/assets/img_1e766c26.webp',
    imageAlt: 'London commercial cleaning',
    hq: true,
    badge: 'HQ',
    iconKey: 'hq',
  },
  {
    city: 'Manchester',
    region: 'North West · Spinningfields & MediaCity',
    description: 'Dedicated teams across Spinningfields, Deansgate & MediaCity.',
    href: '/locations/manchester-commercial-cleaning',
    imageSrc: '/assets/img_7366beac.webp',
    imageAlt: 'Manchester commercial cleaning',
    iconKey: 'hub',
  },
  {
    city: 'Leeds',
    region: 'Yorkshire · Wellington Place & LS1',
    description: 'Tailored office & commercial cleaning throughout Leeds city centre.',
    href: '/locations/leeds-commercial-cleaning',
    imageSrc: '/assets/office-cleaning-london-stock.jpg',
    imageAlt: 'Leeds commercial cleaning',
    iconKey: 'hub',
  },
  {
    city: 'Birmingham',
    region: 'West Midlands · Regent Place B1',
    description: 'Regional hub at Regent Place delivering reliable workplace care.',
    href: '/locations/birmingham-office-cleaning',
    imageSrc: '/assets/img_52c4f188.webp',
    imageAlt: 'Birmingham office cleaning',
    iconKey: 'hub',
  },
];

export const ABOUT_MEGA_GROUPS: MegaMenuCategory[] = [
  {
    id: 'company-operations',
    label: 'Company & Operations',
    tagline: 'People-first workplace operations trusted by 500+ London businesses since 2011.',
    imageSrc: '/assets/img_f6adba87.webp',
    imageAlt: 'Dazzle London leadership and operations',
    links: [
      {
        label: 'Leadership & People',
        href: '/#people',
        description: 'Est. 2011 · Meet the team leading 375+ staff',
        iconKey: 'people',
      },
      {
        label: 'Proprietary Technology & Audits',
        href: '/#why-us',
        description: 'GPS check-ins, client portal & 98% audit score',
        iconKey: 'techPortal',
      },
      {
        label: 'Case Studies',
        href: '/case-studies',
        description: 'Client stories from Sony, Vitabiotics & Lovable',
        iconKey: 'award',
      },
      {
        label: 'Insights & London Guides',
        href: '/blog',
        description: 'Pricing guides, schedules & workplace articles',
        iconKey: 'insights',
      },
      {
        label: 'FAQs & Onboarding',
        href: '/#faq',
        description: 'Mobilisation in ≤7 days & contract answers',
        iconKey: 'faq',
      },
    ],
  },
  {
    id: 'esg-compliance',
    label: 'ESG, Accreditations & Compliance',
    tagline: 'Real Living Wage pay, 100% EV logistics and SafeContractor Gold governance.',
    imageSrc: '/assets/img_ccdb713d.webp',
    imageAlt: 'Dazzle accreditations, sustainability and ESG',
    links: [
      {
        label: 'Delivery Standards & Safety',
        href: '/services#delivery-standards',
        description: 'SafeContractor Gold, ISO-aligned & £10M cover',
        iconKey: 'shield',
      },
      {
        label: 'Sustainability & Waste ESG',
        href: '/services/waste-management-solutions-london',
        description: '100% EV London fleet & Ecologi carbon offset',
        iconKey: 'ev',
      },
      {
        label: 'Real Living Wage & Wellbeing',
        href: '/services/office-wellbeing-solutions-london',
        description: 'Accredited employer & workplace wellbeing',
        iconKey: 'award',
      },
      {
        label: 'Book a Site Survey',
        href: '/contactus/',
        description: '30-minute quote SLA · London & Birmingham offices',
        iconKey: 'survey',
      },
    ],
  },
];

export const ABOUT_MEGA_MENU: MegaMenuAboutCard[] = [
  {
    label: 'About Us',
    eyebrow: 'Est. 2011',
    description: 'Meet the people, culture and standards behind Dazzle London.',
    href: '/#people',
    imageSrc: '/assets/img_f6adba87.webp',
    imageAlt: 'About Dazzle London',
  },
  {
    label: 'Accreditations & Awards',
    eyebrow: 'ISO & SafeContractor',
    description: 'Industry-recognised compliance, safety and service excellence.',
    href: '/services#delivery-standards',
    imageSrc: '/assets/img_ccdb713d.webp',
    imageAlt: 'Accreditations and Awards',
  },
  {
    label: 'Sustainability',
    eyebrow: '100% EV Fleet',
    description: 'Low-impact chemicals, carbon-offset cleaning and ethical sourcing.',
    href: '/#why-us',
    imageSrc: '/assets/img_f2655351.webp',
    imageAlt: 'Sustainability at Dazzle',
  },
  {
    label: 'ESG',
    eyebrow: 'Governance & People',
    description: 'Real Living Wage employer with transparent ESG reporting.',
    href: '/contactus/',
    imageSrc: '/assets/img_9a09b54a.webp',
    imageAlt: 'ESG at Dazzle',
  },
];

export const MEGA_MENU_OVERVIEW_LINKS: Record<MegaMenuKey, MegaMenuOverviewLink> = {
  services: {
    label: 'View all 12 services',
    href: '/services',
  },
  industries: {
    label: 'Explore sector expertise',
    href: '/industries',
  },
  locations: {
    label: 'View all locations & multi-site',
    href: '/locations',
  },
  about: {
    label: 'Meet our people & standards',
    href: '/#people',
  },
};

export const MEGA_MENU_SPOTLIGHTS: Record<MegaMenuKey, MegaMenuSpotlight> = {
  services: {
    eyebrow: 'Tailored Proposal',
    heading: 'Not sure what your building needs?',
    body: 'Estimate your monthly cost in 10 seconds or book a free London site walk.',
    primaryCta: { label: 'Get a Free Quote', href: '/contactus/' },
    secondaryLink: { label: 'Estimate monthly cost', href: '/#pricing' },
  },
  industries: {
    eyebrow: 'Sector-Trained Teams',
    heading: 'Bespoke RAMS & compliance for your sector',
    body: 'SafeContractor Gold, Real Living Wage teams and £10M Public & Staff Liability.',
    primaryCta: { label: 'Request sector quote', href: '/contactus/' },
    secondaryLink: { label: 'View delivery standards', href: '/services#delivery-standards' },
  },
  locations: {
    eyebrow: 'Multi-Site Coverage',
    heading: 'Operating across London postcodes or UK hubs?',
    body: 'Consolidate offices under one named account director and unified digital audit reporting.',
    primaryCta: { label: 'Request a Site Survey', href: '/contactus/' },
    secondaryLink: { label: 'Explore multi-site estates', href: '/locations#multi-site' },
  },
  about: {
    eyebrow: 'Est. 2011 · London',
    heading: '500+ London businesses served',
    body: 'Real Living Wage teams, 100% EV logistics and live digital quality audits across every contract.',
    metrics: [
      { value: '4.9 ★', label: 'Trustpilot' },
      { value: '4.8 ★', label: 'Google' },
      { value: '90-Day', label: 'Guarantee' },
    ],
    primaryCta: { label: 'Speak with our team', href: '/contactus/' },
    secondaryLink: { label: 'View delivery standards', href: '/services#delivery-standards' },
  },
};

export const MEGA_MENU_FOOTER: MegaMenuFooterConfig = {
  note: 'Mobilisation in 7 working days or less · SafeContractor Gold · £10M insured',
  ctaLabel: 'Request a site survey',
  ctaHref: '/contactus/',
};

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
  officeAddressLines: [
    ['32-38 Scrutton Street,', 'London EC2A 4RQ'],
    ['1, Izabella House,', '24-26 Regent Place,', 'Birmingham, B1 3NJ'],
  ],
};

export const HEADER_CTA = {
  label: 'Get a Quote',
  href: '/#quote',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/dazzleofficecleaningcompanylondon',
    iconKey: 'facebook',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dazzle.london/',
    iconKey: 'instagram',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/dazzle-london/',
    iconKey: 'linkedin',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@dazzle.london',
    iconKey: 'tiktok',
  },
  {
    label: 'Messenger',
    href: 'https://m.me/dazzleofficecleaningcompanylondon',
    iconKey: 'messenger',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/447977468312',
    iconKey: 'whatsapp',
  },
  {
    label: 'Google Maps',
    href: 'https://maps.app.goo.gl/K3V56sfPhEC7i7rE6',
    iconKey: 'google-maps',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Services',
    links: [
      { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
      { label: 'Commercial Cleaning London', href: '/services/commercial-cleaning-london' },
      { label: 'Daily Office Cleaning London', href: '/services/daily-office-cleaning-london' },
      {
        label: 'Daytime Cleaning & Porters',
        href: '/services/daytime-office-cleaning-janitorial-services-london',
      },
      { label: 'Communal Block Cleaning', href: '/services/communal-block-cleaning' },
      { label: 'Washroom & Consumables', href: '/services/washroom-services-london' },
      { label: 'Window Cleaning London', href: '/services/window-cleaning-london' },
      { label: 'Carpet Cleaning London', href: '/services/office-carpet-cleaning-london' },
    ],
  },
  {
    title: 'London Areas',
    links: [
      { label: 'City of London', href: '/locations/london/city-of-london/' },
      { label: 'Shoreditch', href: '/locations/london/shoreditch/' },
      { label: 'Canary Wharf', href: '/locations/london/canary-wharf/' },
      { label: 'West End', href: '/locations/london/west-end/' },
      { label: 'Holborn', href: '/locations/london/holborn/' },
      { label: 'King’s Cross', href: '/locations/london/kings-cross-euston/' },
      { label: 'South London', href: '/locations/london/south-london/' },
      { label: 'All London Areas', href: '/locations' },
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Corporate Office Cleaning', href: '/industries/corporate-and-multi-site-cleaning-london/' },
      { label: 'Financial Services Cleaning', href: '/industries/financial-services-cleaning-london/' },
      { label: 'Retail Cleaning London', href: '/industries/retail-spaces-showrooms' },
      { label: 'Technology & AI Cleaning', href: '/industries/technology-company-cleaning-london/' },
      { label: 'Gym Cleaning London', href: '/industries/gym-health-club-cleaning-london/' },
      { label: 'Co-working Space Cleaning', href: '/industries/co-working-cleaning-london/' },
      { label: 'School Cleaning London', href: '/industries/school-and-education-cleaning-london/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/#people' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Why Us', href: '/#why-us' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contactus/' },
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
