import type {
  CalculatorConfig,
  CaseStudiesSectionData,
  CleaningEstimate,
  EsgSectionData,
  FaqSectionData,
  FullPricingSectionData,
  HappyPeopleSectionData,
  HeroSectionData,
  HowItWorksSectionData,
  IndustriesSectionData,
  InsightsSectionData,
  LocationsSectionData,
  PeopleSectionData,
  QuoteSectionData,
  ReviewsSectionData,
  ServicesSectionData,
  StatsLogosSectionData,
  TechPortalSectionData,
  WhyDifferentSectionData,
} from '@/types/dazzle';

export const CALCULATOR_CONFIG: CalculatorConfig = {
  minSize: 500,
  maxSize: 50000,
  stepSize: 500,
  defaultSize: 3000,
  defaultDays: 5,
  dayOptions: [1, 2, 3, 4, 5, 6, 7],
  extras: [
    { id: 'consumables', label: 'Consumables', cost: 120 },
    { id: 'sanitary', label: 'Sanitary bins', cost: 80 },
    { id: 'windows', label: 'Windows', cost: 150 },
    { id: 'carpets', label: 'Carpets', cost: 200 },
  ],
};

export function calculateCleaningEstimate(
  sizeSqFt: number,
  daysPerWeek: number,
  extrasTotal = 0
): CleaningEstimate {
  const base = (sizeSqFt / 3000) * (daysPerWeek / 5) * 955 + extrasTotal;
  const low = Math.round((base * 0.9) / 10) * 10;
  const high = Math.round((base * 1.1) / 10) * 10;
  const formattedRange = `£${low.toLocaleString('en-GB')}–${high.toLocaleString('en-GB')}`;
  return { low, high, formattedRange };
}

export const HERO_DATA: HeroSectionData = {
  badge: 'Dazzle: Commercial & Office Cleaning | London · Est. 2011',
  title: 'Commercial cleaning & facilities management that gives you your time back.',
  lead: 'Helping 500+ businesses across London and the UK reduce operational headaches, simplify supplier management and create exceptional workplaces for their staff and visitors.',
  primaryCta: { label: 'Get a free quote', href: '#quote' },
  secondaryCta: { label: 'Price my office', href: '#pricing' },
  bgImage: { src: '/assets/img_1e766c26.webp', alt: 'Spotless modern London office' },
  trustPills: [
    '£10M Public & Employers’ Liability',
    'DBS-vetted teams',
    'Mobilisation in 7 working days or less',
    'Uniformed staff available',
    '90-Day Trial',
    'Eco Products used',
    'B Corp Planet Friendly Suppliers',
    'ISO 9001 · 14001 · 45001 aligned',
  ],
  calculator: {
    sizeLabel: 'Office size',
    daysLabel: 'Visits per week',
    outputLabel: 'Estimated cost',
    perMonthSuffix: '/ month',
    note: 'Estimate only. Your fixed quote follows a free site survey.',
    ctaLabel: 'Get my fixed quote',
    ctaHref: '#quote',
  },
};

export const ESG_DATA: EsgSectionData = {
  eyebrow: 'ESG & Compliance',
  title: 'Does your business require ESG-compliant suppliers?',
  description:
    "Dazzle meets the environmental, social and governance requirements of London's leading corporates, financial institutions, and professional services firms. View our full ESG framework, B Corp progress, and supply chain compliance documentation.",
  ctaLabel: 'View Our ESG',
  ctaHref: '#quote',
  cards: [
    {
      id: 'safecontractor',
      imageSrc: '/assets/img_ccdb713d.webp',
      imageAlt: 'SafeContractor Gold',
      title: 'SafeContractor Gold',
      description: 'Highest H&S accreditation level in the sector',
    },
    {
      id: 'ecologi',
      imageSrc: '/assets/img_f2655351.webp',
      imageAlt: 'Ecologi Partner',
      title: 'Ecologi Partner',
      description: 'Planting trees with every cleaning contract, helping restore forests worldwide.',
    },
    {
      id: 'living-wage',
      imageSrc: '/assets/img_9a09b54a.webp',
      imageAlt: 'Real Living Wage',
      title: 'Real Living Wage',
      description: 'Accredited employer · every operative, every site',
    },
    {
      id: 'eco-friendly',
      imageSrc: '/assets/eco-friendly-icon.svg',
      imageAlt: 'Eco-Friendly Cleaning',
      title: 'Eco-Friendly Cleaning',
      description: 'Using environmentally friendly cleaning products for healthier, more sustainable workplaces.',
    },
    {
      id: 'b-corp',
      imageSrc: '/assets/img_5f3580b5.webp',
      imageAlt: 'B Corp Suppliers',
      title: 'B Corp Suppliers',
      description:
        'Partnering with certified B Corp suppliers who share our commitment to people and planet.',
    },
    {
      id: 'insured',
      metricText: '£10M',
      title: 'Fully Insured',
      description: 'Public & Employers’ Liability Cover',
    },
  ],
};

export const STATS_LOGOS_DATA: StatsLogosSectionData = {
  title: 'Trusted by 500+ clients including',
  logos: [
    { src: '/assets/img_115a6ec3.webp', alt: 'Vodafone' },
    { src: '/assets/img_71a23c9d.webp', alt: 'Lacoste' },
    { src: '/assets/img_7e6f6363.webp', alt: 'Wayfair' },
    { src: '/assets/img_b6ffa2ab.webp', alt: 'Vitabiotics' },
    { src: '/assets/img_daafd0bf.webp', alt: 'Bolt' },
    { src: '/assets/nicce-official-logo.png', alt: 'NICCE' },
    { src: '/assets/img_7fc69352.webp', alt: 'Armada Music' },
  ],
  stats: [
    {
      id: 'businesses',
      value: '500',
      suffix: '+',
      description: 'Businesses served across London & UK-wide',
    },
    {
      id: 'operatives',
      value: '375',
      suffix: '+',
      description: 'Trained cleaning operatives',
    },
    {
      id: 'coverage',
      value: 'UK',
      accentOnly: true,
      description: 'London HQ · operating nationwide',
    },
    {
      id: 'heritage',
      value: '14',
      suffix: ' Yrs',
      description: 'Trading since 2011',
    },
  ],
};

export const SERVICES_DATA: ServicesSectionData = {
  id: 'services',
  title: 'Commercial & office cleaning services across London and the UK',
  subtitle:
    'A fully managed suite of cleaning services — tailored to your building type, sector, and schedule. One supplier. One account manager. Zero guesswork.',
  services: [
    {
      id: 'office-cleaning',
      title: 'Office Cleaning',
      description:
        'Daily, weekly, and bespoke contract office cleaning for London businesses of all sizes. Desks, washrooms, kitchens, meeting rooms, and communal areas covered as standard. Out-of-hours available.',
      imageSrc: '/assets/office-cleaning-london-stock.jpg',
      imageAlt: 'Office Cleaning',
      iconSrc: '/assets/figma-svc-office.svg',
      href: '/services/office-cleaning-london',
      linkLabel: 'Learn More',
    },
    {
      id: 'commercial-cleaning',
      title: 'Commercial Cleaning',
      description:
        'Contract cleaning for retail spaces, showrooms, gyms, schools, cinemas, museums, and high-footfall commercial environments across London and the UK. Sector-trained teams.',
      imageSrc: '/assets/img_7366beac.webp',
      imageAlt: 'Commercial Cleaning',
      iconSrc: '/assets/figma-svc-commercial.svg',
      href: '/services/commercial-cleaning-london',
      linkLabel: 'Learn More',
    },
    {
      id: 'daytime-porters',
      title: 'Daytime Cleaning & Porters',
      description:
        'Daytime operatives and dedicated porters to maintain standards throughout the working day — ideal for high-traffic offices, co-working spaces, and premium reception areas.',
      imageSrc: '/assets/img_ace02cdc.webp',
      imageAlt: 'Daytime Cleaning & Porters',
      iconSrc: '/assets/figma-svc-daytime.svg',
      href: '/services/daytime-office-cleaning-janitorial-services-london',
      linkLabel: 'Learn More',
    },
    {
      id: 'communal-block',
      title: 'Communal & Block Cleaning',
      description:
        'Flexible waste collection and recycling services designed for offices, commercial buildings and multi-site businesses.',
      imageSrc: '/assets/img_06b49aa2.webp',
      imageAlt: 'Communal & Block Cleaning',
      iconSrc: '/assets/figma-svc-communal.svg',
      href: '/services/communal-block-cleaning',
      linkLabel: 'Learn More',
    },
    {
      id: 'washroom-consumables',
      title: 'Washroom & Consumables Management',
      description:
        'Fully managed washroom hygiene and consumables supply – toilet tissue, hand soap, sanitisers, and dispensers kept stocked automatically.',
      imageSrc: '/assets/img_1cc35105.webp',
      imageAlt: 'Washroom & Consumables Management',
      iconSrc: '/assets/figma-svc-washroom.svg',
      href: '/services/washroom-services-london',
      linkLabel: 'Learn More',
    },
    {
      id: 'window-specialist',
      title: 'Window & Specialist Cleaning',
      description:
        'Internal and external window cleaning, hard floor restoration, carpet cleaning, and high-level cleaning for commercial premises.',
      imageSrc: '/assets/img_8f378603.webp',
      imageAlt: 'Window & Specialist Cleaning',
      iconSrc: '/assets/figma-svc-window.svg',
      href: '/services/window-cleaning-london',
      linkLabel: 'Learn More',
    },
  ],
  ctaLabel: 'Get a Free Quote',
  ctaHref: '#quote',
};

export const TECH_PORTAL_DATA: TechPortalSectionData = {
  id: 'why-us',
  eyebrow: 'Why choose Dazzle',
  title: 'Powered by technology. Delivered by people.',
  description:
    'We combine intelligent workflow automation, advanced recruitment systems and real-time operational monitoring to empower our people, maintain higher standards and deliver a seamless customer experience.',
  brandName: 'dazzle',
  navTabs: ['Dashboard', 'Sites', 'Check-ins', 'Reports'],
  activeTab: 'Dashboard',
  liveLabel: 'Tonight · Live',
  kpis: [
    { label: 'Operatives checked in', value: '6 / 6' },
    { label: 'Floors signed off', value: '6 / 6' },
    { label: 'Audit score', value: '98%' },
  ],
  rows: [
    { site: '[Client] · Shoreditch office', checkedIn: '21:02', checkedOut: '05:48', status: 'Completed' },
    { site: '[Client] · Canary Wharf', checkedIn: '20:45', checkedOut: '05:30', status: 'Completed' },
    { site: '[Client] · Mayfair', checkedIn: '21:15', checkedOut: '05:55', status: 'Completed' },
    { site: '[Client] · Holborn', checkedIn: '20:58', checkedOut: '05:41', status: 'Completed' },
    { site: "[Client] · King's Cross", checkedIn: '21:10', checkedOut: '06:02', status: 'Completed' },
  ],
  phone: {
    eyebrow: 'Check-in',
    time: '21:02',
    site: '[Client] · Shoreditch office',
    badge: 'On site · GPS verified',
    statusLabel: 'Status',
    statusValue: 'Checked in',
    teamMeta: '21:02 · Team of 6',
    ctaLabel: 'Check out',
  },
  features: [
    { iconSrc: '/assets/figma-tech-phone.svg', label: 'Check-in / check-out app' },
    { iconSrc: '/assets/figma-tech-gps.svg', label: 'GPS time & attendance' },
    { iconSrc: '/assets/figma-tech-dash.svg', label: 'Live client dashboard' },
  ],
};

export const WHY_DIFFERENT_DATA: WhyDifferentSectionData = {
  title: 'How we deliver commercial cleaning in London differently',
  lead: 'At Dazzle, we set the standard for what commercial cleaning in London should look like — technology-led, fully accountable, sustainability-first, and built around genuine workplace wellbeing.',
  imageSrc: '/assets/img_cd1f073a.webp',
  imageAlt: 'Dazzle cleaning operative',
  items: [
    {
      iconSrc: '/assets/figma-why-1.svg',
      title: 'Proprietary technology & operations',
      description:
        'We run our national cleaning operation on a bespoke technology stack — real-time time and attendance, digital audit trails, and client dashboards.',
    },
    {
      iconSrc: '/assets/figma-why-2.svg',
      title: 'Real Living Wage, always',
      description:
        'A cleaner workplace is a healthier, more productive one. Dazzle was built around the belief that cleaning and workplace wellbeing are inseparable.',
    },
    {
      iconSrc: '/assets/figma-why-3.svg',
      title: 'Workplace wellbeing, not just cleaning',
      description:
        'Dazzle helps businesses create healthier workplaces through fresh fruit boxes, healthy snacks, office yoga and meditation—keeping teams happier, healthier and more productive.',
    },
    {
      iconSrc: '/assets/figma-why-4.svg',
      title: 'Full transparency, no surprises',
      description:
        'Every member of our cleaning team is paid the Real Living Wage — not because we have to, but because well-paid staff deliver better results.',
    },
    {
      iconSrc: '/assets/figma-why-5.svg',
      title: 'Genuinely sustainable operations',
      description:
        'Dedicated account manager. On-the-ground supervisors. Central ops team available 24/7. Real-time attendance tracking at every London site.',
    },
    {
      iconSrc: '/assets/figma-why-6.svg',
      title: 'Compliance, accreditations & insurance',
      description:
        'SafeContractor Gold Partnership accreditation — the highest H&S compliance standard, required by many London procurement teams.',
    },
  ],
};

export const HAPPY_PEOPLE_DATA: HappyPeopleSectionData = {
  titleMain: 'Happy people.',
  titleAccent: 'Spotless workplaces.',
  lead: 'We invest in our cleaners through fair pay, ongoing training and genuine support. The result? A motivated team you can rely on, day in, day out.',
  ctaLabel: 'Get your free quote',
  ctaHref: '#quote',
  imageSrc: '/assets/img_10ffedfd.webp',
  imageAlt: 'Dazzle team members',
  benefits: [
    { id: 'pay', label: 'Competitive pay', iconKey: 'pay' },
    { id: 'holidays', label: 'Paid holidays', iconKey: 'holidays' },
    { id: 'sick', label: 'Sick pay', iconKey: 'sick' },
    { id: 'training', label: 'Professional training', iconKey: 'training' },
    { id: 'rewards', label: 'Staff rewards', iconKey: 'rewards' },
    { id: 'wellbeing', label: 'Wellbeing support', iconKey: 'wellbeing' },
  ],
};

export const PEOPLE_DATA: PeopleSectionData = {
  id: 'people',
  eyebrow: 'Leadership & Ops',
  title: 'Our people',
  people: [
    { imageSrc: '/assets/img_48416308.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
    { imageSrc: '/assets/img_48067c86.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
    { imageSrc: '/assets/img_095a2294.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
    {
      imageSrc: '/assets/img_f6adba87.webp',
      imageAlt: 'Team member',
      role: '[Job title]',
      name: '[Name]',
      featured: true,
    },
    { imageSrc: '/assets/img_72023927.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
    { imageSrc: '/assets/img_e5f38870.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
    { imageSrc: '/assets/img_48653057.webp', imageAlt: 'Team member', role: '[Job title]', name: '[Name]' },
  ],
};

export const INDUSTRIES_DATA: IndustriesSectionData = {
  id: 'industries',
  eyebrow: 'Industry sectors',
  title: 'Sector-specialist cleaning for every London industry',
  description:
    'Every sector has different standards, compliance requirements, and occupancy patterns. Our teams are trained specifically for the environment they clean — not sent in with a generic checklist.',
  industries: [
    { title: 'Corporate Offices', imageSrc: '/assets/img_8a2448d7.webp', imageAlt: 'Corporate Offices', href: '/industries/corporate-and-multi-site-cleaning-london' },
    { title: 'Financial Services', imageSrc: '/assets/img_7cbbe398.webp', imageAlt: 'Financial Services', href: '/industries/financial-services-cleaning-london' },
    {
      title: 'Technology & AI Companies',
      imageSrc: '/assets/img_6af07208.webp',
      imageAlt: 'Technology & AI Companies',
      href: '/industries/technology-company-cleaning-london',
    },
    {
      title: 'Law Firms & Legal Services',
      imageSrc: '/assets/img_52c4f188.webp',
      imageAlt: 'Law Firms & Legal Services',
      href: 'https://dazzle.london/industries/law-firm-cleaning-london/',
    },
    {
      title: 'Education & Schools',
      imageSrc: '/assets/img_fde9dfad.webp',
      imageAlt: 'Education & Schools',
      href: '/industries/school-and-education-cleaning-london',
    },
    {
      title: 'Luxury Retail & Fashion',
      imageSrc: '/assets/img_66b6f9d9.webp',
      imageAlt: 'Luxury Retail & Fashion',
      href: 'https://dazzle.london/services/luxury-retail-cleaning-london/',
    },
  ],
  ctaLabel: 'Get a Free Quote',
  ctaHref: '#quote',
};

export const LOCATIONS_DATA: LocationsSectionData = {
  id: 'locations',
  eyebrow: 'Where we work',
  title: 'Commercial & office cleaning across London and the UK',
  description:
    'London-based with nationwide coverage. Our dedicated local cleaning teams, area supervisors and account managers deliver consistently high standards, whether you operate from a single office or multiple locations across the UK.',
  defaultArea: 'city',
  districts: [
    {
      area: 'city',
      slug: 'city-of-london',
      name: 'City of London',
      description: 'Financial district & Square Mile offices — Moorgate, Liverpool Street, Bank',
    },
    {
      area: 'shoreditch',
      slug: 'shoreditch',
      name: 'Shoreditch & Old Street',
      description: 'Tech companies, creative agencies, studios, co-working spaces',
    },
    {
      area: 'westend',
      slug: 'west-end',
      name: 'West End & Mayfair',
      description: 'Luxury retail, flagship stores, corporate offices — W1 & WC2',
    },
    {
      area: 'canary',
      slug: 'canary-wharf',
      name: 'Canary Wharf & Docklands',
      description: 'Financial services, managed towers, large-scale commercial buildings',
    },
    {
      area: 'south',
      slug: 'south-london',
      name: 'South London & Victoria',
      description: 'Vauxhall, Nine Elms, Victoria, Bermondsey, London Bridge — SE1 & SW1',
    },
    {
      area: 'holborn',
      slug: 'holborn',
      name: 'Holborn & Midtown',
      description: 'Law firms, professional services, WC1 & WC2 corporate offices',
    },
    {
      area: 'kingscross',
      slug: 'kings-cross',
      name: "King's Cross & Euston",
      description: 'Corporate HQs, Google campus, co-working — N1C & NW1',
    },
    {
      area: 'stratford',
      slug: 'stratford',
      name: 'Stratford & East London',
      description: 'E15, E20, Westfield & Olympic Park commercial estates',
    },
  ],
};

export const CASE_STUDIES_DATA: CaseStudiesSectionData = {
  eyebrow: 'Case studies',
  title: 'Proven results across London',
  cases: [
    {
      imageSrc: '/assets/case-studies/sony-1-office-building.jpg',
      imageAlt: 'Modern London office building exterior for Sony case study',
      icon: '🏢',
      clientType: 'Sony',
      area: 'London',
      size: 'London offices',
      frequency: 'Dedicated daily team',
      duration: '4 years',
      quote:
        'Dazzle have kept our offices immaculate with zero fuss. Reliable teams, proactive management, and standards that never slip.',
      href: '/case-studies/sony',
    },
    {
      imageSrc: '/assets/case-studies/vitabiotics-1-reception.jpg',
      imageAlt: 'Bright head office reception area for Vitabiotics case study',
      icon: '🏢',
      clientType: 'Vitabiotics',
      area: 'North-west London',
      size: 'Head office & warehouse',
      frequency: '3 shifts/day (52.5 hrs/wk)',
      duration: 'Over 6 years',
      quote:
        'Consistent, high-quality cleaning and a responsive account team. Issues are rare — and fixed the same day when they arise.',
      href: '/case-studies/vitabiotics',
    },
    {
      imageSrc: '/assets/case-studies/lovable-1-open-plan-office.jpg',
      imageAlt: 'Open-plan tech office space for Lovable case study',
      icon: '🏢',
      clientType: 'Lovable',
      area: 'Clerkenwell',
      size: '12,000 sq ft (2 floors)',
      frequency: 'Lunch & evening (47.5 hrs/wk)',
      duration: 'Since October 2026',
      quote:
        'Mobilised from day one — scaled from 40 to 47.5 hours a week within the first week to support a growing team.',
      href: '/case-studies/lovable',
    },
  ],
};

export const HOW_IT_WORKS_DATA: HowItWorksSectionData = {
  eyebrow: 'How it works',
  title: 'From quote to first clean in 7 working days or less',
  steps: [
    {
      num: '01',
      title: 'Request a quote',
      description:
        "Complete our quick quote form. It takes less than 10 seconds, and we'll come back to you with a free monthly quote.",
    },
    {
      num: '02',
      title: 'Free site survey',
      description:
        'Where required, we can visit your premises to understand your building, sector and schedule.',
    },
    {
      num: '03',
      title: 'Fixed, itemised quote',
      description: 'A written cleaning specification and a fixed, itemised quote. No hidden fees.',
    },
    {
      num: '04',
      title: 'Start in 7 working days or less',
      description:
        'Our Governance and Operations teams mobilise your service, and your named Account Manager stays your single point of contact.',
    },
  ],
  guarantees: [
    { value: '90-Day', label: 'Trial' },
    { value: '7 days', label: 'from quote to first clean' },
    { value: '30 minutes', label: 'to respond to your quote request' },
  ],
};

export const REVIEWS_DATA: ReviewsSectionData = {
  eyebrow: 'Client reviews',
  title: 'Trusted by businesses across London and the UK',
  badges: [
    { score: '4.8', starsColor: '#fbbf24', caption: 'Excellent · 108 reviews · Google' },
    { score: '4.9', starsColor: '#00b67a', caption: 'Excellent on Trustpilot · Verified' },
  ],
  reviews: [
    {
      author: 'Panasonic UK',
      quote:
        'Efficient, eco-conscious and utterly reliable. Dazzle’s EV fleet and Living Wage ethos align perfectly with our values.',
    },
    {
      author: 'Four Seasons Hotel',
      quote:
        'Five-star standards from a five-star partner. Immaculate presentation, every single day.',
    },
    {
      author: 'NHS',
      quote:
        'Dazzle meet the rigorous hygiene standards our environment requires, with trained, DBS-checked staff and meticulous reporting.',
    },
    {
      author: 'Trident Energy',
      quote:
        'A safe pair of hands. Fully compliant, well-managed, and consistently excellent across our London offices.',
    },
    {
      author: 'XYZ',
      quote:
        'Switching to Dazzle was the easiest facilities decision we’ve made. Dependable people and management that actually listens.',
    },
    {
      author: 'Wayfair',
      quote:
        'Dazzle scaled effortlessly with us as we grew. Great communication, vetted staff, and spotless results across every floor.',
    },
    {
      author: 'Lacoste',
      quote:
        'Our retail and office spaces always look their best. Flexible scheduling and a team that genuinely cares about the detail.',
    },
    {
      author: 'QIB Bank',
      quote:
        'Professional, discreet and thorough. Dazzle understand the standards a banking environment demands and deliver them daily.',
    },
    {
      author: 'Vitabiotics',
      quote:
        'Consistent, high-quality cleaning and a responsive account team. Issues are rare — and fixed the same day when they arise.',
    },
    {
      author: 'Sony',
      quote:
        'Dazzle have kept our offices immaculate with zero fuss. Reliable teams, proactive management, and standards that never slip.',
    },
  ],
};

export const FULL_PRICING_DATA: FullPricingSectionData = {
  id: 'pricing',
  eyebrow: 'Instant estimate',
  title: 'What will your office cleaning cost?',
  subtitle: 'Free monthly estimate. No contact details needed.',
  sizeLabel: 'Office size',
  minLabel: '500 sq ft',
  maxLabel: '50,000 sq ft',
  daysLabel: 'Visits per week',
  extrasLabel: 'Extras',
  outputLabel: 'Estimated monthly cost',
  note: 'Estimate only. Your fixed quote follows a free site survey.',
  bullets: [
    '✓ Transparent, itemised pricing — no hidden fees',
    '✓ Mobilisation in 7 working days or less',
  ],
  ctaLabel: 'Get a Free Quote',
  ctaHref: '#quote',
};

export const FAQ_DATA: FaqSectionData = {
  id: 'faq',
  eyebrow: 'FAQ',
  title: 'Questions about commercial cleaning companies in London',
  description:
    'Everything facilities managers and office managers ask before appointing a commercial or office cleaning company in London.',
  items: [
    {
      question: 'What is included in a commercial cleaning contract in London?',
      answer:
        'A commercial cleaning contract in London typically covers routine daily or weekly cleaning of all workspaces — desks, floors, kitchens, washrooms, meeting rooms, and communal areas. At Dazzle, every contract is bespoke and includes a dedicated account manager, real-time attendance tracking, on-site supervision, and a clearly defined task schedule. Additional services such as window cleaning, carpet cleaning, deep cleans, daytime porter cover, and consumables management can be added to create a fully managed facilities solution under one contract.',
    },
    {
      question: 'What is the difference between office cleaning and commercial cleaning in London?',
      answer:
        'Office cleaning refers specifically to the cleaning of office environments — desks, meeting rooms, kitchens, washrooms, and communal areas within a workplace. Commercial cleaning is a broader term that covers any business premises including retail stores, gyms, schools, cinemas, warehouses, car showrooms, and hospitality venues. Dazzle provides both office cleaning and commercial cleaning across London, with sector-trained teams for each environment type.',
    },
    {
      question: 'How much does commercial cleaning cost in London?',
      answer:
        'Commercial cleaning costs in London depend on office size, cleaning frequency, sector requirements, and service scope. As a general benchmark in 2026, a small London office cleaned three times per week typically starts from around £300–£500 per month. Larger offices cleaned daily with additional services are priced individually. Any London cleaning quote below £20 per hour typically indicates non-compliance with Real Living Wage requirements or underinsurance. Dazzle provides fully transparent, itemised quotes with no hidden charges — request yours and receive a response within 30 minutes.',
    },
    {
      question: 'Do you offer daily office cleaning in London?',
      answer:
        "Yes. Daily office cleaning is our most common contract type for larger London offices, co-working spaces, and high-footfall commercial premises. We provide daily cleaning operatives across all London districts including the City of London, Shoreditch, Canary Wharf, West End, Holborn, King's Cross, and South London. Early morning starts and out-of-hours cleaning are both available, so your workspace is ready before your team arrives each day.",
    },
    {
      question: 'Can office cleaning be carried out during working hours?',
      answer:
        'Yes. Daytime cleaning is increasingly common in London offices, particularly those operating hybrid working patterns where attendance fluctuates. Dazzle provides dedicated daytime cleaning operatives and porters who maintain standards throughout the working day — covering high-traffic areas, washrooms, kitchens, and reception spaces in real time. Daytime cleaning also means quality issues are identified and resolved immediately rather than discovered the following morning.',
    },
    {
      question: 'What accreditations should a London commercial cleaning company hold?',
      answer:
        'When appointing a commercial cleaning company in London, the key accreditations to verify are: SafeContractor Gold (health and safety compliance — the highest level), Real Living Wage employer accreditation (ensures staff are paid fairly and legally), and public liability insurance of at least £5 million (Dazzle carries £10 million). For ESG-conscious organisations, look for Ecologi partnership, B Corp certification or pending status, and a verifiable sustainability policy. Also look for ISO-aligned quality management processes — covering ISO 9001 (quality), ISO 14001 (environment), and ISO 45001 (health and safety) — or formal ISO certification. Dazzle operates on all three ISO-aligned frameworks and is currently working towards formal certification. Always request certificates directly rather than relying on website claims alone.',
    },
    {
      question: 'How quickly can you start a new office cleaning contract in London?',
      answer:
        'Dazzle mobilises new office cleaning contracts in London within 5–7 working days of a signed contract as standard. For urgent situations — a new office move, contractor failure, or emergency requirement — we regularly onboard clients within the same week. A 30-day trial period is available on new contracts so you can verify our standards before committing long term.',
    },
    {
      question: 'How do you ensure cleaning quality and consistency across multiple London sites?',
      answer:
        'Dazzle operates on a bespoke technology stack that provides real-time time and attendance tracking at every London site. Every client has a named account manager supported by on-the-ground area supervisors. Digital audit trails, scheduled site visits, and quarterly account reviews are standard across all contracts. We also rank number one on Google for cleaning jobs in London, which means we attract and retain the best cleaning operatives — and low staff turnover is the single biggest driver of consistent quality.',
    },
    {
      question: 'Are your commercial cleaning staff DBS-checked, vetted, and uniformed?',
      answer:
        'Yes. Every Dazzle operative undergoes a full DBS check and thorough vetting before entering any client premises. On selected contracts — particularly financial services, law firms, and premium corporate environments — we provide uniformed operatives. We carry £10 million public liability insurance as standard. All staff receive ongoing training in health and safety, COSHH compliance, and data protection protocols.',
    },
    {
      question: 'Do you provide commercial cleaning for financial services firms and law firms in London?',
      answer:
        'Yes. Dazzle has extensive experience cleaning for financial services firms, investment offices, and law firms across the City of London, Canary Wharf, and Holborn. These environments demand higher vetting standards, confidentiality protocols, out-of-hours flexibility, and uniformed staff — all of which Dazzle provides as standard. Our SafeContractor Gold accreditation is a common prerequisite for financial and legal sector procurement teams.',
    },
    {
      question: 'Is Dazzle a Real Living Wage employer?',
      answer:
        'Yes. Dazzle is an accredited Real Living Wage employer. Every operative is paid the Real Living Wage — not the National Minimum Wage — because fairly paid staff deliver consistently better results and stay longer. Our staff retention rate is among the highest in the London commercial cleaning sector. This also matters to clients with Living Wage or ESG supply chain commitments, which is increasingly standard for London corporates and financial institutions.',
    },
    {
      question: 'Do you supply and manage office consumables in London?',
      answer:
        "Yes. Full consumables management is one of Dazzle's most popular add-on services. We supply and manage toilet tissue, paper hand towels, hand soap, kitchen roll, sanitiser, and all washroom and kitchen consumables across your London office. We monitor stock levels, handle ordering, and manage replenishment — so your facilities team never has to think about it. One supplier, one invoice, fully managed at competitive rates.",
    },
    {
      question: "What is Dazzle's approach to sustainability and ESG in commercial cleaning?",
      answer:
        'Dazzle is committed to genuine, measurable sustainability — not greenwashing. We operate a 100% electric vehicle fleet across London, are an Ecologi carbon-offset partner, and use chemical-free electrostatic cleaning technology that uses only water, salt, and electrostatic charge. We use dissolvable sachet concentrates with zero plastic packaging. As an accredited Real Living Wage employer and B Corp pending business, our ESG framework covers environmental impact, social responsibility, and governance. Full ESG documentation is available for procurement teams on request.',
    },
    {
      question: 'Is Dazzle ISO certified?',
      answer:
        "Dazzle's operations are built on ISO-aligned frameworks across quality management (ISO 9001), environmental management (ISO 14001), and occupational health and safety (ISO 45001). We are currently working towards formal ISO certification across all three standards. Our quality and compliance position is independently verified through SafeContractor Gold Partnership accreditation — the highest accreditation level in the commercial cleaning sector — alongside £10 million public liability insurance and full COSHH compliance documentation. Process documentation is available for procurement and supply chain teams on request.",
    },
    {
      question: 'What quality management standards does Dazzle operate to?',
      answer:
        'Our quality management approach is built on ISO 9001-aligned processes — covering defined cleaning specifications, documented procedures, regular auditing, corrective action protocols, and continuous improvement cycles. In practice this means every Dazzle client receives a written cleaning specification, a named account manager, monthly quality audits, real-time GPS time and attendance tracking, and a formal review process. On the environmental side, our operations align with ISO 14001 principles — supported by our EV fleet, Ecologi partnership, and zero-plastic consumables programme. We are working towards formal certification across ISO 9001, ISO 14001, and ISO 45001, and currently hold SafeContractor Gold Partnership as our primary independently verified compliance credential.',
    },
  ],
};

export const INSIGHTS_DATA: InsightsSectionData = {
  id: 'insights',
  title: 'Insights & ideas',
  ctaLabel: 'View all blogs',
  ctaHref: '/blog',
  posts: [
    {
      slug: 'retail-cleaning-guide',
      imageSrc: '/assets/img_e88a280c.webp',
      imageAlt: 'Retail Cleaning',
      date: 'December 2, 2026',
      title: 'Retail Cleaning: How to Maintain a Clean, Welcoming and Professional Store',
      excerpt:
        'A clean retail environment is essential for creating a positive customer experience. Retail cleaning helps businesses maintain attractive premises, protect their products, and support staff wellbeing.',
    },
    {
      slug: 'office-cleaning-schedule-london',
      imageSrc: '/assets/img_b5305c4d.webp',
      imageAlt: 'How Often Should an Office Be Cleaned',
      date: 'November 3, 2026',
      title: 'How Often Should an Office Be Cleaned? A London Guide',
      excerpt:
        'Ask ten facilities managers how often their office should be cleaned and you’ll get ten different replies. The honest answer is it is contingent upon your footfall and occupancy.',
    },
    {
      slug: 'office-cleaning-costs-london',
      imageSrc: '/assets/img_416626e6.webp',
      imageAlt: 'Office Cleaning Cost London',
      date: 'October 7, 2026',
      title: 'How Much Does Office Cleaning Cost in London? A 2026 Pricing Guide',
      excerpt:
        'If you’re researching office cleaning costs in London, one of the first questions you’ll probably ask is: How much should I actually expect to pay?',
    },
  ],
};

export const QUOTE_DATA: QuoteSectionData = {
  id: 'quote',
  eyebrow: 'Quotes responded to within 30 minutes',
  title: "Get a free quote from London's leading commercial cleaning company",
  description:
    "Tell us about your premises and we'll come back within 30 minutes with a transparent, tailored quote. No pushy sales calls. No hidden charges.",
  phoneDisplay: '020 3551 9997',
  phoneHref: 'tel:02035519997',
  emailDisplay: 'hello@dazzle.london',
  emailHref: 'mailto:hello@dazzle.london',
  formTitle: 'Request your free quote',
  formSubtitle: 'No spam. No hard sell. Just a clear, honest quote from our London team.',
  serviceOptions: [
    'Office Cleaning',
    'Commercial Cleaning',
    'Daytime Cleaning & Porters',
    'Communal & Block Cleaning',
    'Washroom & Consumables',
    'Window & Specialist Cleaning',
  ],
  submitLabel: 'Get a Free Quote',
  successMessage: 'Thank you! Our London team will respond within 30 minutes.',
  proofs: [
    { stars: '★★★★★', starsColor: '#fbbf24', value: '4.8', valueSuffix: '/5', label: '108 Google reviews' },
    { stars: '★★★★★', starsColor: '#34d399', value: '4.9', valueSuffix: '/5', label: 'Trustpilot rating' },
    { value: '500+', label: 'London businesses served' },
    { valuePrefix: 'Est.', value: '2011', label: '14+ years in London' },
    { value: '30', valueSuffix: 'mins', label: 'Quote response time' },
  ],
};
