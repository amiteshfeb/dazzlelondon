import type {
  IndustriesOverviewData,
  IndustryEntry,
} from '@/types/industries';

const STANDARD_INDUSTRY_PROCESS = [
  {
    num: '01',
    title: 'Sector-specific discovery',
    description:
      'Share your facility type, footfall patterns, security rules, and compliance priorities — our London team responds within 30 minutes.',
  },
  {
    num: '02',
    title: 'On-site survey & risk mapping',
    description:
      'An operations manager walks every zone to map high-touch surfaces, finishes, access windows, and specialist cleaning protocols.',
  },
  {
    num: '03',
    title: 'Tailored SLA & fixed proposal',
    description:
      'Receive a transparent, itemised specification matched to your sector standards, audit KPIs, and preferred shift schedule.',
  },
  {
    num: '04',
    title: 'Mobilisation in ≤ 7 days',
    description:
      'Vetted, uniformed teams complete site induction, RAMS, and COSHH sign-off before delivering Day 1 service with GPS check-ins.',
  },
];

export const INDUSTRIES_CATALOG: IndustryEntry[] = [
  {
    slug: 'corporate-and-multi-site-cleaning-london',
    title: 'Corporate & Multi-Site Offices',
    shortTitle: 'Corporate Offices',
    category: 'corporate',
    categoryLabel: 'Corporate & Workspace',
    badge: 'Popular',
    heroEyebrow: 'Corporate & Multi-Site · London & UK · Est. 2011',
    summary:
      'Tailored daily cleaning and workplace maintenance for single-floor HQs, flagship towers, and multi-site UK office portfolios under one unified SLA.',
    lead: 'Consistent, brand-aligned cleaning across every floor and postcode — backed by a single account manager, live digital audits, and Real Living Wage teams.',
    heroImage: {
      src: '/assets/london-corporate-office-cleaning.webp',
      alt: 'Modern London corporate office cleaned by Dazzle',
    },
    iconSrc: '/assets/figma-svc-office.svg',
    scheduleFlexibility: 'Early morning, evening & daytime',
    complianceLevel: 'ISO 9001 · 14001 · 45001 aligned',
    mobilisation: '7 working days or less',
    trustPills: [
      '£10M Public & Staff Liability',
      'Single Portfolio SLA',
      'Real Living Wage',
      'SafeContractor Gold',
    ],
    challenges: [
      {
        title: 'Consistent Multi-Site Standards',
        description:
          'Standardised cleaning matrices and unified audit scoring keep regional offices and London HQs at the exact same standard.',
      },
      {
        title: 'Hybrid Peak Occupancy',
        description:
          'Flexible shift weighting matches Tuesday–Thursday footfall spikes while maintaining crisp presentation every morning.',
      },
      {
        title: 'Executive & Client Zones',
        description:
          'Boardrooms, reception lounges, and glass partitions are detailed to client-ready perfection before 08:30.',
      },
      {
        title: 'Consolidated Reporting',
        description:
          'One dashboard, one invoice, and one dedicated account director covering every building in your estate.',
      },
    ],
    deliverables: [
      'Unified multi-site cleaning specification & KPI scorecard',
      'GPS-verified shift attendance & digital audit scoring (98% average)',
      'Dedicated daytime porterage and reactive spill response',
      'Full COSHH, site-specific RAMS, and £10M Public & Staff Liability pack',
      'ESG & Scope 3 reporting with eco-certified EU Ecolabel formulas',
    ],
    recommendedServices: [
      { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Window & Facade Cleaning', href: '/services/window-cleaning-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Can you manage cleaning across multiple London and UK offices?',
        answer:
          'Yes. We consolidate multi-site portfolios under a single contract, one account manager, and unified monthly audit reporting.',
      },
      {
        question: 'Do you support hybrid working schedules?',
        answer:
          'Yes. We adjust operative hours and deep-clean frequency around your peak occupancy days so you never overpay for empty floors.',
      },
    ],
    relatedSlugs: [
      'financial-services-cleaning-london',
      'technology-company-cleaning-london',
      'co-working-cleaning-london',
    ],
    metaTitle: 'Corporate & Multi-Site Office Cleaning London',
    metaDescription:
      'Consistent daily cleaning and unified portfolio management for London corporate HQs and multi-site office estates.',
  },
  {
    slug: 'financial-services-cleaning-london',
    title: 'Financial Services',
    shortTitle: 'Financial Services',
    category: 'corporate',
    categoryLabel: 'Corporate & Workspace',
    badge: 'High Security',
    heroEyebrow: 'Financial Services · City & Canary Wharf',
    summary:
      'Discreet, high-security cleaning for banks, asset managers, private equity firms, and insurers across the City of London, Mayfair, and Canary Wharf.',
    lead: 'Security-vetted, uniformed operatives trained for confidential trading floors, executive suites, and ESG-compliant supplier frameworks.',
    heroImage: {
      src: '/assets/office-boardroom-cleaning-london.webp',
      alt: 'Executive financial services boardroom in London',
    },
    iconSrc: '/assets/figma-svc-commercial.svg',
    scheduleFlexibility: 'Out-of-hours & overnight cover',
    complianceLevel: 'DBS & BPSS vetting available',
    mobilisation: '7 working days or less',
    trustPills: [
      'DBS-Vetted Teams',
      'ESG & B Corp Pending',
      'Confidentiality Trained',
      '£10M Insured',
    ],
    challenges: [
      {
        title: 'Strict Security & Confidentiality',
        description:
          'Non-disclosure agreements, clean-desk respect, and strict badge/key-holding protocols for every operative.',
      },
      {
        title: 'ESG & Procurement Scrutiny',
        description:
          'Full SafeContractor Gold, Real Living Wage, 100% EV fleet, and Ecologi carbon-offset documentation ready for tender review.',
      },
      {
        title: 'High-Finish Client Suites',
        description:
          'Streak-free detailing for acoustic glass, marble lobbies, brass fittings, and leather boardroom seating.',
      },
      {
        title: '24/7 Trading Floor Continuity',
        description:
          'Quiet, non-intrusive HEPA equipment and screen-safe sanitising timed precisely around market hours.',
      },
    ],
    deliverables: [
      'DBS-vetted, permanently assigned operatives in smart uniform',
      'Full tender-ready ESG, H&S, and ISO-aligned compliance pack',
      'Screen-safe, lint-free sanitisation for multi-monitor desks',
      'Confidential waste console handling & recycling segregation',
      'Quarterly business reviews (QBRs) with SLA trend reporting',
    ],
    recommendedServices: [
      { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Carpet & Upholstery Care', href: '/services/office-carpet-cleaning-london' },
      { label: 'Reception & Front of House', href: '/services/london-reception-security-services' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Are your teams vetted for high-security financial offices?',
        answer:
          'Yes. All operatives are DBS-vetted as standard, sign strict confidentiality agreements, and follow your building access protocols.',
      },
      {
        question: 'Can you provide ESG compliance documentation for procurement?',
        answer:
          'Yes. We supply our full ESG pack including SafeContractor Gold, Real Living Wage accreditation, EV fleet data, and Ecologi certificates.',
      },
    ],
    relatedSlugs: [
      'corporate-and-multi-site-cleaning-london',
      'embassy-cleaning-london',
      'technology-company-cleaning-london',
    ],
    metaTitle: 'Financial Services Office Cleaning London',
    metaDescription:
      'Security-vetted, ESG-compliant commercial cleaning for banks, asset managers, and financial institutions in London.',
  },
  {
    slug: 'technology-company-cleaning-london',
    title: 'Technology & AI Companies',
    shortTitle: 'Tech & AI',
    category: 'corporate',
    categoryLabel: 'Corporate & Workspace',
    heroEyebrow: 'Technology & AI · Shoreditch, King’s Cross & Soho',
    summary:
      'Flexible, agile workspace cleaning built for fast-scaling tech startups, AI research labs, and creative engineering hubs across London.',
    lead: 'From always-stocked breakout kitchens and phone booths to late-night coding sessions and investor demo days, we keep innovation spaces effortless.',
    heroImage: {
      src: '/assets/office-desk-sanitisation-london.webp',
      alt: 'Modern London tech office desks and collaboration area',
    },
    iconSrc: '/assets/figma-svc-daytime.svg',
    scheduleFlexibility: 'Agile scaling & weekend events',
    complianceLevel: 'SafeContractor Gold & Eco-Certified',
    mobilisation: '7 working days or less',
    trustPills: [
      'Scale Up/Down Easily',
      'Screen-Safe Formulas',
      'Eco-Certified Products',
      'Live Audit Portal',
    ],
    challenges: [
      {
        title: 'Rapid Headcount Growth',
        description:
          'Easily add extra shifts, new floors, or weekend event resets as your team scales without rigid red tape.',
      },
      {
        title: 'Heavy Breakout & Kitchen Use',
        description:
          'Continuous sanitisation of espresso bars, snack stations, microwaves, and communal dining tables.',
      },
      {
        title: 'Acoustic Pods & Hardware',
        description:
          'Anti-static, screen-safe cleaning around high-value monitors, whiteboards, and video-conferencing bars.',
      },
      {
        title: 'Sustainability Expectations',
        description:
          'Low-VOC, plant-based EU Ecolabel formulas and zero single-use plastic refill systems align with modern tech values.',
      },
    ],
    deliverables: [
      'Dedicated kitchen, breakout, and phone booth reset schedules',
      'Flexible daytime porter cover for deliveries & demo days',
      'Screen-safe workstation sanitisation & glass wall polishing',
      'Automated consumables, coffee-zone, and washroom restocking',
      'Transparent digital portal with instant feedback tickets',
    ],
    recommendedServices: [
      { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
      { label: 'Office Wellbeing & Plants', href: '/services/office-wellbeing-solutions-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Can you scale our cleaning plan as we take on more floors?',
        answer:
          'Absolutely. Our flexible contracts adapt quickly when you expand headcount, open a new studio, or host product launches.',
      },
      {
        question: 'Do you use eco-friendly cleaning products?',
        answer:
          'Yes. All core cleaning chemicals are EU Ecolabel certified, biodegradable, and low-VOC to protect indoor air quality.',
      },
    ],
    relatedSlugs: [
      'co-working-cleaning-london',
      'corporate-and-multi-site-cleaning-london',
      'financial-services-cleaning-london',
    ],
    metaTitle: 'Technology & AI Office Cleaning London',
    metaDescription:
      'Flexible, eco-certified cleaning for London tech startups, AI companies, and fast-growing engineering hubs.',
  },
  {
    slug: 'co-working-cleaning-london',
    title: 'Co-Working Spaces',
    shortTitle: 'Co-Working',
    category: 'corporate',
    categoryLabel: 'Corporate & Workspace',
    heroEyebrow: 'Co-Working & Flex Offices · London',
    summary:
      'Scalable daily cleaning, daytime housekeeping, and rapid suite turnarounds for high-footfall shared workspaces and serviced office operators.',
    lead: 'Protect member satisfaction and renewal rates with sparkling communal lounges, spotless washrooms, and zero-disruption turnarounds between bookings.',
    heroImage: {
      src: '/assets/office-kitchen-breakout-cleaning-london.webp',
      alt: 'Bright co-working breakout kitchen cleaned by Dazzle',
    },
    iconSrc: '/assets/figma-svc-communal.svg',
    scheduleFlexibility: '7 days a week & daytime hosts',
    complianceLevel: 'ISO-aligned & GPS Verified',
    mobilisation: '7 working days or less',
    trustPills: [
      '7-Day Coverage',
      'Rapid Room Turnarounds',
      'Uniformed Daytime Hosts',
      '98% Audit Average',
    ],
    challenges: [
      {
        title: 'High Daily Footfall',
        description:
          'Frequent washroom, coffee bar, and lounge touchpoint refreshes keep shared spaces feeling fresh from 07:00 to 21:00.',
      },
      {
        title: 'Back-to-Back Meeting Rooms',
        description:
          'Discreet daytime porters reset whiteboards, glassware, and seating in minutes between member bookings.',
      },
      {
        title: 'Multi-Tenant Presentation',
        description:
          'Private glass offices and shared hot-desks receive consistent, detail-oriented presentation every shift.',
      },
      {
        title: 'Event & Networking Resets',
        description:
          'Late-night and early-morning turnaround teams restore lounges to spotless condition after evening member events.',
      },
    ],
    deliverables: [
      'Multi-shift daily cleaning & uniformed daytime housekeeping',
      'Rapid meeting room, lounge, and hot-desk reset checklists',
      'Automated washroom, kitchen, and sanitary consumables control',
      'Weekend and post-event deep-clean surge teams',
      'Member-ready presentation audits shared with site managers',
    ],
    recommendedServices: [
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Communal Area Cleaning', href: '/services/communal-block-cleaning' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
      { label: 'Carpet & Upholstery Care', href: '/services/office-carpet-cleaning-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Can you provide uniformed daytime housekeepers inside our workspace?',
        answer:
          'Yes. Our daytime teams blend seamlessly into your front-of-house brand, maintaining kitchens, washrooms, and meeting rooms quietly all day.',
      },
      {
        question: 'Do you cover weekend and evening member events?',
        answer:
          'Yes. We schedule pre-event prep and overnight post-event resets so your workspace opens spotless the next morning.',
      },
    ],
    relatedSlugs: [
      'technology-company-cleaning-london',
      'corporate-and-multi-site-cleaning-london',
      'retail-spaces-showrooms',
    ],
    metaTitle: 'Co-Working Space Cleaning London',
    metaDescription:
      'High-footfall cleaning, daytime porters, and rapid room turnarounds for London co-working and serviced office operators.',
  },
  {
    slug: 'retail-spaces-showrooms',
    title: 'Retail Spaces & Showrooms',
    shortTitle: 'Retail & Showrooms',
    category: 'public-retail',
    categoryLabel: 'Public & Retail',
    badge: 'Presentation',
    heroEyebrow: 'Retail & Automotive Showrooms · London',
    summary:
      'Showroom-grade cleaning for luxury retail boutiques, flagship stores, and automotive showrooms where every reflection and floor finish matters.',
    lead: 'First impressions drive sales. Our detail-focused operatives deliver streak-free glass, high-gloss floors, and immaculate fitting rooms before doors open.',
    heroImage: {
      src: '/assets/office-glass-partition-cleaning-london.webp',
      alt: 'Streak-free glass showroom frontage cleaned by Dazzle',
    },
    iconSrc: '/assets/figma-svc-window.svg',
    scheduleFlexibility: 'Early morning & late-night 7 days',
    complianceLevel: 'SafeContractor Gold',
    mobilisation: '7 working days or less',
    trustPills: [
      'Streak-Free Glass Care',
      'High-Gloss Floor Buffing',
      '7-Day Scheduling',
      '£10M Insured',
    ],
    challenges: [
      {
        title: 'Flawless Floor Presentation',
        description:
          'Machine scrubbing, polishing, and neutral-pH care tailored to porcelain, terrazzo, timber, and showroom resin floors.',
      },
      {
        title: 'Crystal-Clear Shopfronts',
        description:
          'Interior and exterior glazing, display cabinets, and entrance doors kept completely smudge-free.',
      },
      {
        title: 'Customer-Facing Touchpoints',
        description:
          'Fitting rooms, mirrors, payment counters, and customer seating sanitised and staged for opening.',
      },
      {
        title: 'Zero Trading Disruption',
        description:
          'Early-morning or late-night teams complete every task quietly outside your peak retail hours.',
      },
    ],
    deliverables: [
      'Daily pre-opening showroom and sales floor detailing',
      'Interior glazing, mirrors, and display-case polishing',
      'Back-of-house stockroom, staff kitchen, and WC cleaning',
      'Periodic machine floor scrubbing and deep carpet care',
      'Consistent multi-branch reporting for retail groups',
    ],
    recommendedServices: [
      { label: 'Commercial Cleaning', href: '/services/commercial-cleaning-london' },
      { label: 'Window & Facade Cleaning', href: '/services/window-cleaning-london' },
      { label: 'Hard Floor Maintenance', href: '/services/commercial-cleaning-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Can you clean before 09:00 seven days a week?',
        answer:
          'Yes. We operate 7 days a week across London with early-morning and late-evening teams so your doors always open spotless.',
      },
      {
        question: 'Do you handle high-gloss showroom floors?',
        answer:
          'Yes. We use neutral-pH solutions and appropriate pad grades to protect resin, marble, porcelain, and polished concrete.',
      },
    ],
    relatedSlugs: [
      'theatres-cinema-cleaning-london',
      'gym-health-club-cleaning-london',
      'co-working-cleaning-london',
    ],
    metaTitle: 'Retail & Showroom Cleaning London',
    metaDescription:
      'Showroom-grade cleaning for London retail boutiques, flagship stores, and automotive showrooms.',
  },
  {
    slug: 'school-and-education-cleaning-london',
    title: 'Education Settings',
    shortTitle: 'Education',
    category: 'public-retail',
    categoryLabel: 'Public & Retail',
    heroEyebrow: 'Schools, Colleges & Academies · London',
    summary:
      'Safe, DBS-vetted cleaning programmes designed for schools, independent academies, nurseries, and university campuses across London.',
    lead: 'Healthy learning environments built on colour-coded hygiene, non-toxic formulas, safeguarding-trained staff, and term-time deep cleans.',
    heroImage: {
      src: '/assets/office-cleaning-london-team.webp',
      alt: 'Vetted Dazzle cleaning team preparing an education facility',
    },
    iconSrc: '/assets/figma-svc-washroom.svg',
    scheduleFlexibility: 'After-school & holiday deep cleans',
    complianceLevel: 'Enhanced DBS & Safeguarding',
    mobilisation: '7 working days or less',
    trustPills: [
      'Enhanced DBS Staff',
      'Non-Toxic Eco Formulas',
      'Safeguarding Trained',
      'Term-Time Deep Cleans',
    ],
    challenges: [
      {
        title: 'Safeguarding & Vetting',
        description:
          'Enhanced DBS checks, photo ID badges, and clear site safeguarding inductions for every assigned operative.',
      },
      {
        title: 'Infection Control',
        description:
          'Colour-coded microfibre systems and hospital-grade disinfection across classrooms, desks, and washrooms.',
      },
      {
        title: 'Child-Safe Products',
        description:
          'Low-VOC, EU Ecolabel cleaning formulas minimise chemical exposure for pupils and teaching staff.',
      },
      {
        title: 'Holiday Deep Cleaning',
        description:
          'Scheduled half-term and summer blitzes covering floor stripping, carpets, glazing, and high-level dusting.',
      },
    ],
    deliverables: [
      'Enhanced DBS-vetted, uniformed education cleaning teams',
      'Colour-coded hygiene matrix for classrooms, dining & WCs',
      'Daily high-touch disinfection of doors, rails, and desks',
      'Half-term & summer holiday deep-clean programmes',
      'Full COSHH, safeguarding, and RAMS compliance file',
    ],
    recommendedServices: [
      { label: 'Commercial Cleaning', href: '/services/commercial-cleaning-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
      { label: 'Carpet & Upholstery Care', href: '/services/office-carpet-cleaning-london' },
      { label: 'Deep & Specialist Cleaning', href: '/services/commercial-cleaning-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Are your education cleaning staff Enhanced DBS checked?',
        answer:
          'Yes. Every operative assigned to a school, nursery, or college holds an Enhanced DBS check and completes safeguarding induction.',
      },
      {
        question: 'Can you schedule deep cleans during half-terms and holidays?',
        answer:
          'Yes. We plan periodic deep cleans, carpet extraction, and floor sealing around your academic calendar.',
      },
    ],
    relatedSlugs: [
      'gym-health-club-cleaning-london',
      'theatres-cinema-cleaning-london',
      'corporate-and-multi-site-cleaning-london',
    ],
    metaTitle: 'School & Education Cleaning Services London',
    metaDescription:
      'Enhanced DBS-vetted, child-safe cleaning services for London schools, nurseries, colleges, and universities.',
  },
  {
    slug: 'theatres-cinema-cleaning-london',
    title: 'Theatres, Cinemas & Visitor Centres',
    shortTitle: 'Venues & Culture',
    category: 'public-retail',
    categoryLabel: 'Public & Retail',
    heroEyebrow: 'Entertainment & Cultural Venues · London',
    summary:
      'High-footfall cleaning and rapid auditorium turnarounds for West End theatres, independent cinemas, galleries, and visitor attractions.',
    lead: 'Keep every seat, foyer, and washroom guest-ready between performances with discreet daytime staff and dependable overnight deep-clean crews.',
    heroImage: {
      src: '/assets/office-floor-care-london.webp',
      alt: 'High-footfall public venue flooring maintained by Dazzle',
    },
    iconSrc: '/assets/figma-svc-communal.svg',
    scheduleFlexibility: 'Daytime, late-night & 7 days',
    complianceLevel: 'SafeContractor Gold & Public Safety',
    mobilisation: '7 working days or less',
    trustPills: [
      'Rapid Turnarounds',
      'Overnight Deep Cleans',
      '7-Day Venue Support',
      '£10M Insured',
    ],
    challenges: [
      {
        title: 'Tight Performance Windows',
        description:
          'Well-drilled teams clear aisles, seating, and foyers swiftly between matinees, screenings, and evening shows.',
      },
      {
        title: 'Peak-Time Washroom Queues',
        description:
          'Active daytime attendants maintain hygiene, odour control, and consumables during busy intervals.',
      },
      {
        title: 'Heritage & Delicate Finishes',
        description:
          'Appropriate low-moisture care for velvet seating, timber stages, stone lobbies, and historic brasswork.',
      },
      {
        title: 'High-Volume Waste',
        description:
          'Structured recycling and waste removal clears packaging and refreshment areas quickly after every event.',
      },
    ],
    deliverables: [
      'Pre-opening and post-performance auditorium cleaning',
      'Dedicated interval washroom & foyer attendant cover',
      'Upholstery, carpet, and spill-treatment programmes',
      'Glass balustrade, signage, and box-office detailing',
      'Flexible staffing for premieres, galas, and seasonal peaks',
    ],
    recommendedServices: [
      { label: 'Commercial Cleaning', href: '/services/commercial-cleaning-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Carpet & Upholstery Care', href: '/services/office-carpet-cleaning-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Can your teams work overnight after late-night performances?',
        answer:
          'Yes. We regularly deploy overnight crews across London venues so auditoriums and foyers open spotless the next morning.',
      },
      {
        question: 'Do you handle upholstery and carpet spotting?',
        answer:
          'Yes. We provide routine spill response plus scheduled deep extraction for cinema and theatre seating.',
      },
    ],
    relatedSlugs: [
      'retail-spaces-showrooms',
      'gym-health-club-cleaning-london',
      'school-and-education-cleaning-london',
    ],
    metaTitle: 'Theatre, Cinema & Visitor Centre Cleaning London',
    metaDescription:
      'High-footfall cleaning, rapid turnarounds, and overnight crews for London theatres, cinemas, galleries, and visitor centres.',
  },
  {
    slug: 'gym-health-club-cleaning-london',
    title: 'Gyms & Health Clubs',
    shortTitle: 'Gyms & Fitness',
    category: 'specialist',
    categoryLabel: 'Specialist & High-Security',
    heroEyebrow: 'Gyms, Studios & Wellness Clubs · London',
    summary:
      'High-frequency sanitisation and deep-cleaning protocols tailored for boutique fitness studios, luxury health clubs, and commercial gyms.',
    lead: 'Member retention starts with hygiene. We keep changing rooms, showers, equipment zones, and reception lounges visibly spotless and odour-free.',
    heroImage: {
      src: '/assets/office-washroom-commercial-london.jpg',
      alt: 'Spotless modern shower and washroom suite cleaned by Dazzle',
    },
    iconSrc: '/assets/figma-svc-washroom.svg',
    scheduleFlexibility: 'Early morning, late night & daytime',
    complianceLevel: 'Hospital-grade disinfection',
    mobilisation: '7 working days or less',
    trustPills: [
      'Odour & Mould Control',
      'Wet-Area Specialists',
      '7-Day Schedules',
      'Eco-Safe Sanitisation',
    ],
    challenges: [
      {
        title: 'Wet Areas & Shower Suites',
        description:
          'Targeted descaling, anti-fungal treatment, and slip-safe floor cleaning across showers, steam rooms, and lockers.',
      },
      {
        title: 'High-Touch Equipment',
        description:
          'Safe, non-corrosive sanitisation of weights, benches, mats, cardio consoles, and mirrored studio walls.',
      },
      {
        title: 'Odour & Air Freshness',
        description:
          'Bio-enzymatic treatments neutralise odours at source rather than masking them with heavy fragrance.',
      },
      {
        title: 'Long Opening Hours',
        description:
          'Coordinated overnight deep cleans paired with discreet daytime attendants during peak morning and evening classes.',
      },
    ],
    deliverables: [
      'Changing room, locker, and shower suite deep sanitisation',
      'Gym floor, free-weight, and studio mirror detailing',
      'Anti-slip wet-area scrubbing and drainage maintenance',
      'Consumables, towel-zone, and sanitary bin management',
      'Regular hygiene audit scoring for club managers',
    ],
    recommendedServices: [
      { label: 'Deep & Specialist Cleaning', href: '/services/commercial-cleaning-london' },
      { label: 'Washroom Services & Consumables', href: '/services/washroom-services-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Commercial Cleaning', href: '/services/commercial-cleaning-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'How do you prevent mould and limescale in shower suites?',
        answer:
          'We combine daily wet-area sanitisation with scheduled descaling and anti-fungal treatment of grout lines, glass screens, and drains.',
      },
      {
        question: 'Are your disinfectants safe on gym equipment and rubber flooring?',
        answer:
          'Yes. We use non-corrosive, material-safe disinfectants suited for vinyl benches, touchscreens, chrome, and rubber matting.',
      },
    ],
    relatedSlugs: [
      'retail-spaces-showrooms',
      'theatres-cinema-cleaning-london',
      'school-and-education-cleaning-london',
    ],
    metaTitle: 'Gym & Health Club Cleaning London',
    metaDescription:
      'Deep cleaning and high-frequency sanitisation for London gyms, boutique fitness studios, and luxury health clubs.',
  },
  {
    slug: 'embassy-cleaning-london',
    title: 'Embassies & Sensitive Environments',
    shortTitle: 'Embassies & Sensitive',
    category: 'specialist',
    categoryLabel: 'Specialist & High-Security',
    badge: 'Vetted',
    heroEyebrow: 'Diplomatic & Sensitive Estates · London',
    summary:
      'Discreet, highly secure cleaning services for embassies, consulates, diplomatic residences, and sensitive institutional buildings.',
    lead: 'Built on trust, continuity, and strict vetting — we deploy dedicated, long-serving operatives who respect diplomatic protocol and confidentiality.',
    heroImage: {
      src: '/assets/office-cleaning-london-operative.webp',
      alt: 'Uniformed and vetted Dazzle operative on duty',
    },
    iconSrc: '/assets/figma-svc-commercial.svg',
    scheduleFlexibility: 'Controlled access daytime & out-of-hours',
    complianceLevel: 'DBS, NDA & diplomatic protocol',
    mobilisation: '7 working days or less',
    trustPills: [
      'Permanently Assigned Staff',
      'Strict NDA & Vetting',
      'Diplomatic Discretion',
      '£10M Public & Staff Liability',
    ],
    challenges: [
      {
        title: 'Team Continuity & Trust',
        description:
          'No rotating temp staff — your site is cared for by the same vetted, permanently assigned operatives.',
      },
      {
        title: 'Heritage & Formal Interiors',
        description:
          'Specialist low-moisture care for antiques, parquet floors, marble staircases, and diplomatic reception halls.',
      },
      {
        title: 'Escorted & Controlled Access',
        description:
          'Operatives are trained in strict perimeter sign-in, room-by-room clearance, and escort procedures.',
      },
      {
        title: 'Official Events & Functions',
        description:
          'White-glove preparation and post-event restoration for diplomatic receptions, visits, and briefings.',
      },
    ],
    deliverables: [
      'Dedicated, DBS-vetted, permanently assigned cleaning team',
      'Strict confidentiality agreements & diplomatic etiquette briefing',
      'Formal reception room, library, and chandelier/brass detailing',
      'Full RAMS, COSHH, and £10M Public & Staff Liability documentation',
      'Direct line to a senior London operations director',
    ],
    recommendedServices: [
      { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
      { label: 'Daytime Cleaning & Porters', href: '/services/daytime-office-cleaning-janitorial-services-london' },
      { label: 'Carpet & Upholstery Care', href: '/services/office-carpet-cleaning-london' },
      { label: 'Window & Facade Cleaning', href: '/services/window-cleaning-london' },
    ],
    processSteps: STANDARD_INDUSTRY_PROCESS,
    faqs: [
      {
        question: 'Will the same cleaners attend our building every day?',
        answer:
          'Yes. For sensitive and diplomatic sites we assign a permanent, vetted team with pre-cleared backup cover for leave.',
      },
      {
        question: 'Can you provide full operative documentation prior to Day 1?',
        answer:
          'Yes. We supply ID, right-to-work, DBS certificates, and signed NDAs in advance of mobilisation.',
      },
    ],
    relatedSlugs: [
      'financial-services-cleaning-london',
      'corporate-and-multi-site-cleaning-london',
      'school-and-education-cleaning-london',
    ],
    metaTitle: 'Embassy & Sensitive Environment Cleaning London',
    metaDescription:
      'Discreet, highly vetted cleaning for London embassies, consulates, diplomatic residences, and sensitive institutions.',
  },
];

export const INDUSTRIES_OVERVIEW_DATA: IndustriesOverviewData = {
  hero: {
    eyebrow: 'Sectors & Industries · London & UK · Est. 2011',
    title: 'Specialist commercial cleaning tailored to your industry',
    lead: 'Every sector carries distinct footfall, security, hygiene, and presentation demands. We match vetted London teams and sector-specific SOPs to your exact environment.',
    primaryCta: { label: 'Get a Free Quote', href: '/contactus/' },
    secondaryCta: { label: 'Explore Services', href: '/services' },
    trustPills: [
      '500+ London Businesses',
      'DBS-Vetted Teams',
      'Real Living Wage',
      'SafeContractor Gold',
    ],
  },
  directoryHeading: {
    eyebrow: 'Industries We Serve',
    title: 'Nine specialist sectors across London',
    description:
      'Filter by environment type to explore tailored specifications, compliance standards, and typical deliverables for your sector.',
  },
  standards: {
    eyebrow: 'Why Sector Specialists Matter',
    title: 'Built around your operational reality',
    lead: 'Generic cleaning checklists miss critical compliance, security, and finish requirements. Our teams train specifically for your space.',
    items: [
      {
        iconSrc: '/assets/figma-why-1.svg',
        title: 'Sector-trained operatives',
        description:
          'Dedicated Real Living Wage teams inducted in your building rules, finishes, and confidentiality protocols.',
      },
      {
        iconSrc: '/assets/figma-why-2.svg',
        title: 'Compliance-ready documentation',
        description:
          'Enhanced DBS vetting, site-specific RAMS, COSHH packs, and £10M Public & Staff Liability supplied before Day 1.',
      },
      {
        iconSrc: '/assets/figma-why-3.svg',
        title: 'Live digital quality audits',
        description:
          'GPS-verified attendance and transparent audit scoring (98% average) delivered through our client portal.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: '30-Minute Response SLA',
    title: 'Need a cleaning plan built for your sector?',
    description:
      'Tell us about your building type, square footage, and schedule — our London operations team will arrange a survey and tailored proposal.',
    primaryCta: { label: 'Request a Sector Quote', href: '/contactus/' },
    secondaryCta: { label: 'View Our Services', href: '/services' },
  },
};

export const DYNAMIC_INDUSTRY_SLUGS = INDUSTRIES_CATALOG.map((item) => item.slug);

export function getIndustryBySlug(slug: string): IndustryEntry | undefined {
  return INDUSTRIES_CATALOG.find((item) => item.slug === slug);
}

export function getRelatedIndustries(slug: string): IndustryEntry[] {
  const current = getIndustryBySlug(slug);
  if (!current) return INDUSTRIES_CATALOG.slice(0, 3);
  return current.relatedSlugs
    .map((relSlug) => getIndustryBySlug(relSlug))
    .filter((entry): entry is IndustryEntry => Boolean(entry));
}
