import { CALCULATOR_CONFIG, calculateCleaningEstimate } from '@/data/home';
import type {
  OfficeComplianceSustainabilityData,
  OfficeEstimateData,
  OfficeFaqData,
  OfficeHeroData,
  OfficeMultiSiteData,
  OfficeProgrammesData,
  OfficeProductivityData,
  OfficeQuoteData,
  OfficeWhyChooseData,
} from '@/types/office-cleaning';

export { CALCULATOR_CONFIG, calculateCleaningEstimate };

export const OFFICE_HERO_DATA: OfficeHeroData = {
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Office Cleaning London' },
  ],
  eyebrow: 'Office Cleaning · London · Est. 2011',
  title: 'Office Cleaning London',
  lead: 'Professional, reliable & sustainable office cleaning services for modern London businesses. From daily workstation hygiene to multi-site corporate headquarters, we pair dedicated, Real Living Wage teams with live digital quality audits.',
  primaryCta: { label: 'Get a Free Quote', href: '#quote' },
  secondaryCta: { label: 'Estimate Monthly Cost', href: '#pricing' },
  trustPills: [
    '£10M Public & Staff Liability',
    'DBS-Vetted & Site-Trained',
    '≤ 7-Day Mobilisation',
    'SafeContractor Gold',
  ],
  zones: [
    {
      id: 'desks',
      label: 'Desks',
      badge: 'Touchpoint Hygiene',
      title: 'Workstations & Hot-Desking Zones',
      detail: 'Screen-safe sanitising for monitors, keyboards, phone booths, and shared desk banks.',
      metric: '98% Digital Audit',
      image: {
        src: '/assets/office-cleaning-london-team.webp',
        alt: 'Dazzle London office cleaning team wiping a glass-walled workspace desk',
        width: 720,
        height: 405,
        caption: 'DBS-vetted London operatives on morning workstation detail',
        focal: 'portrait',
      },
    },
    {
      id: 'kitchens',
      label: 'Kitchens',
      badge: 'Food-Safe Care',
      title: 'Tea Points, Coffee Bars & Breakouts',
      detail: 'Hygienic prep counters, sinks, microwaves, fridges, and dining tables before 08:30.',
      metric: 'Eco-Certified',
      image: {
        src: '/assets/office-kitchen-breakout-cleaning-london.webp',
        alt: 'Spotless modern London office kitchen and breakout dining area after cleaning',
        width: 453,
        height: 287,
        caption: 'Food-safe tea point, coffee bar, and breakout sanitation',
        focal: 'center',
      },
    },
    {
      id: 'washrooms',
      label: 'Washrooms',
      badge: 'Auto-Restock',
      title: 'Executive Washrooms & Changing Suites',
      detail: 'Hospital-grade disinfection with automated soap, tissue, towel, and sanitiser replenishment.',
      metric: '100% Colour-Coded',
      image: {
        src: '/assets/office-washroom-commercial-london.jpg',
        alt: 'Gloved Dazzle cleaner sanitising a modern London office washroom basin and tap',
        width: 427,
        height: 285,
        caption: 'Hospital-grade disinfection and automated stock replenishment',
        focal: 'center',
      },
    },
    {
      id: 'floors',
      label: 'Floors & Glass',
      badge: 'Presentation Ready',
      title: 'Reception Marble, Carpets & Glazing',
      detail: 'HEPA-filtered extraction, neutral-pH stone care, and streak-free boardroom partitions.',
      metric: '≤ 7-Day Start',
      image: {
        src: '/assets/office-glass-partition-cleaning-london.webp',
        alt: 'Uniformed Dazzle cleaner polishing an interior glass office partition in London',
        width: 427,
        height: 285,
        caption: 'Streak-free boardroom glazing and reception stone care',
        focal: 'portrait',
      },
    },
  ],
};

export const OFFICE_WHY_CHOOSE_DATA: OfficeWhyChooseData = {
  eyebrow: 'Why choose Dazzle',
  title: 'Professional Office Cleaning Services Across London',
  lead: 'A clean office isn’t a luxury — it’s a business necessity. It shapes staff wellbeing, daily productivity, client perception, and brand reputation. Dazzle delivers dependable, compliant office cleaning across London — combining experienced teams, modern audit technology, and proactive account management.',
  bridgeNote:
    'We understand that offices require more than basic cleaning. They require reliability, discretion, and accountability.',
  anchorCard: {
    eyebrow: 'Live Account Governance',
    liveAuditScore: '98%',
    liveAuditLabel: 'Average Digital Audit Score',
    auditBadges: ['GPS Verified', 'Regular Site Walks', 'SLA Tracked'],
    image: {
      src: '/assets/office-cleaning-london-operative.webp',
      alt: 'Smiling uniformed Dazzle operative sanitising a bright London office desk',
      width: 618,
      height: 348,
      caption: 'Consistent, site-trained teams backed by 98% digital audit scores',
      focal: 'portrait',
    },
    features: [
      {
        id: 'account-managers',
        iconKey: 'manager',
        title: 'Dedicated Account Managers',
        description:
          'A single named point of contact conducting regular site walks, SLA reviews, and proactive adjustments as your office occupancy evolves.',
      },
      {
        id: 'digital-audits',
        iconKey: 'audit',
        title: 'Digital Quality Checks & Reporting',
        description:
          'GPS-verified shift check-ins, room-by-room digital audit scores, and timestamped inspection logs visible in real time.',
      },
    ],
  },
  pillars: [
    {
      id: 'consistent-teams',
      iconKey: 'team',
      badge: 'Dedicated Staff',
      metric: 'Real Living Wage',
      title: 'Consistent, Site-Trained Teams',
      description:
        'Familiar, Real Living Wage operatives trained specifically on your floorplan, security rules, and architectural finishes.',
      highlights: [
        'Same vetted operatives assigned to your floorplan',
        'Paid holiday & sickness cover built in',
        'Site-specific finishes & security induction',
      ],
      footerNote: 'High retention · zero agency churn',
    },
    {
      id: 'flexible-schedules',
      iconKey: 'schedule',
      badge: 'Hybrid-Ready',
      metric: '1–7 Days / Wk',
      title: 'Flexible Cleaning Schedules',
      description:
        'Early morning, evening, overnight, weekend, or discreet daytime porter coverage built cleanly around your hybrid week.',
      highlights: [
        'Early morning (pre-08:30) or evening out-of-hours',
        'Discreet daytime porter & kitchen cover',
        'Scaled easily around peak occupancy days',
      ],
      footerNote: 'Zero workflow disruption',
    },
    {
      id: 'rapid-resolution',
      iconKey: 'rapid',
      badge: 'Direct Escalation',
      metric: '24/7 Ops Desk',
      title: 'Rapid Issue Resolution',
      description:
        'Responsive central operations support and London area supervisors ready to resolve ad-hoc requests fast.',
      highlights: [
        'Dedicated London area supervisor nearby',
        'Instant digital ticketing in your client portal',
        'Same-day response for urgent spill or event cover',
      ],
      footerNote: 'Backed by 90-Day Guarantee',
    },
    {
      id: 'compliance-insurance',
      iconKey: 'compliance',
      badge: 'Tender-Ready',
      metric: '£10M Cover',
      title: 'Full Compliance & Insurance',
      description:
        'SafeContractor Gold accreditation, site-specific RAMS, complete COSHH documentation, and £10M Public & Staff Liability cover.',
      highlights: [
        'SafeContractor Gold H&S accreditation',
        'Site-specific RAMS & full COSHH documentation',
        '£10M Public & Staff Liability + DBS vetting',
      ],
      footerNote: 'ISO 9001 · 14001 · 45001 aligned',
    },
  ],
};

export const OFFICE_PROGRAMMES_DATA: OfficeProgrammesData = {
  eyebrow: 'Tailored programmes',
  title: 'Inside a Dazzle-cleaned London office',
  subtitle:
    'Filter by workspace zone and select any of our eight core programmes to inspect what’s included, cadence, and 3D scope highlights.',
  filters: [
    { id: 'all', label: 'All (8)' },
    { id: 'workspace', label: 'Workspace' },
    { id: 'hygiene', label: 'Hygiene' },
    { id: 'specialist', label: 'Floors & ESG' },
  ],
  programmes: [
    {
      id: 'daily-periodic',
      category: 'workspace',
      categoryLabel: 'Workspace',
      tag: 'Flexible Cadence',
      iconKey: 'daily',
      title: 'Daily & Periodic Office Cleaning',
      description:
        'Routine daily upkeep paired with scheduled periodic deep cleans tailored to your headcount, peak attendance days, and office footprint.',
      highlights: [
        'Bespoke task matrix calibrated to Monday–Friday occupancy peaks',
        'Out-of-hours morning, evening, or discreet daytime porter options',
        'Room-by-room digital sign-off logged after every shift',
      ],
      image: {
        src: '/assets/london-corporate-office-cleaning.webp',
        alt: 'Clean open-plan corporate office workstations maintained by Dazzle London',
        width: 454,
        height: 303,
        caption: 'Daily & periodic upkeep matched to hybrid attendance',
        focal: 'center',
      },
    },
    {
      id: 'desk-workstation',
      category: 'workspace',
      categoryLabel: 'Workspace',
      tag: 'Touchpoint Care',
      iconKey: 'desk',
      title: 'Desk & Workstation Cleaning',
      description:
        'Sanitising desks, monitor stands, task chairs, and shared hot-desking zones using low-residue, screen- and surface-safe formulas.',
      highlights: [
        'Screen-safe, non-streak microfibre wiping of desks and stands',
        'Phone booth, collaboration pod, and hot-desk touchpoint sanitising',
        'Strict clean-desk confidentiality around documents and hardware',
      ],
      image: {
        src: '/assets/office-desk-sanitisation-london.webp',
        alt: 'Gloved hands spraying and wiping an office workstation desk in London',
        width: 448,
        height: 299,
        caption: 'Screen-safe touchpoint sanitising around hardware',
        focal: 'center',
      },
    },
    {
      id: 'kitchen-breakout',
      category: 'hygiene',
      categoryLabel: 'Hygiene',
      tag: 'Food-Safe',
      iconKey: 'kitchen',
      title: 'Kitchen & Breakout Area Hygiene',
      description:
        'Spotless tea points, coffee stations, microwaves, fridges, sinks, and dining tables kept hygienically ready for busy mornings.',
      highlights: [
        'Food-safe sanitisation of worktops, coffee bars, and boiling taps',
        'Daily appliance wipe-down covering microwaves, fridges, and dishwashers',
        'Colour-coded cloths separating food prep from general waste zones',
      ],
      image: {
        src: '/assets/office-kitchen-breakout-cleaning-london.webp',
        alt: 'Spotless modern London office kitchen and breakout dining area after cleaning',
        width: 453,
        height: 287,
        caption: 'Food-safe tea point, coffee bar, and breakout sanitation',
        focal: 'center',
      },
    },
    {
      id: 'washroom-consumables',
      category: 'hygiene',
      categoryLabel: 'Hygiene',
      tag: 'Auto-Restock',
      iconKey: 'washroom',
      title: 'Washroom Cleaning & Consumables',
      description:
        'Hospital-grade washroom sanitisation paired with automated restocking of soap, tissue, hand towels, sanitisers, and feminine hygiene bins.',
      highlights: [
        'Full sanitaryware descaling, mirror polishing, and drain neutralising',
        'Automated stock replenishment of tissue, soap, towels, and sanitiser',
        'Dedicated sanitary and clinical bin servicing on one invoice',
      ],
      image: {
        src: '/assets/office-washroom-commercial-london.jpg',
        alt: 'Gloved Dazzle cleaner sanitising a modern London office washroom basin and tap',
        width: 427,
        height: 285,
        caption: 'Hospital-grade disinfection and automated stock replenishment',
        focal: 'center',
      },
    },
    {
      id: 'carpet-upholstery',
      category: 'specialist',
      categoryLabel: 'Floors & ESG',
      tag: 'Deep Extraction',
      iconKey: 'carpet',
      title: 'Carpet & Upholstery Care',
      description:
        'Hot-water extraction and targeted stain treatment that lifts embedded London street grit and extends the life of office carpets and seating.',
      highlights: [
        'Low-moisture and hot-water extraction safe for acoustic carpet tiles',
        'Spot-treatment for coffee, ink, and high-traffic walkway lanes',
        'Scheduled out-of-hours drying so teams return to fresh floors',
      ],
      image: {
        src: '/assets/office-floor-care-london.webp',
        alt: 'Commercial vacuuming of high-traffic London office flooring and walkways',
        width: 427,
        height: 285,
        caption: 'HEPA extraction lifting embedded London street grit',
        focal: 'center',
      },
    },
    {
      id: 'hard-floor',
      category: 'specialist',
      categoryLabel: 'Floors & ESG',
      tag: 'Buff & Seal',
      iconKey: 'floor',
      title: 'Hard Floor Maintenance',
      description:
        'Precision vacuuming, neutral-pH mopping, and periodic machine polishing for engineered wood, limestone, vinyl, and terrazzo floors.',
      highlights: [
        'Surface-matched neutral-pH treatments for marble, wood, and Amtico',
        'Scuff-removal buffing across reception lobbies and lift corridors',
        'Entrance matting care to trap rain and winter street salt',
      ],
      image: {
        src: '/assets/office-floor-care-london.webp',
        alt: 'Commercial vacuuming and neutral-pH care on stone London office flooring',
        width: 427,
        height: 285,
        caption: 'Neutral-pH care for reception stone, wood, and terrazzo',
        focal: 'center',
      },
    },
    {
      id: 'internal-windows',
      category: 'specialist',
      categoryLabel: 'Floors & ESG',
      tag: 'Streak-Free',
      iconKey: 'window',
      title: 'Internal Window Cleaning',
      description:
        'Crystal-clear internal glass partitions, boardroom glazing, reception doors, and atrium balustrades cleaned without workflow disruption.',
      highlights: [
        'Smudge-free detailing on meeting room glazing and acoustic doors',
        'Pure-water and microfibre finishes with zero chemical residue',
        'Atrium balustrades, glass signage, and entrance doors included',
      ],
      image: {
        src: '/assets/office-glass-partition-cleaning-london.webp',
        alt: 'Uniformed Dazzle cleaner polishing an interior glass office partition in London',
        width: 427,
        height: 285,
        caption: 'Streak-free boardroom glazing and reception stone care',
        focal: 'portrait',
      },
    },
    {
      id: 'waste-recycling',
      category: 'specialist',
      categoryLabel: 'Floors & ESG',
      tag: 'ESG Tracked',
      iconKey: 'waste',
      title: 'Waste & Recycling Management',
      description:
        'Segregated dry-mixed recycling, food waste, and confidential bin servicing aligned with your landlord streams and ESG reporting.',
      highlights: [
        'Accurate separation of dry-mixed recycling, glass, and food streams',
        'Compostable and recycled-content liners fitted across desk hubs',
        'Confidential paper-shredding console coordination and landlord logs',
      ],
      image: {
        src: '/assets/office-eco-supplies-london.webp',
        alt: 'Rolling cleaning carts stocked with eco-certified spray bottles and refillable dispensers',
        width: 448,
        height: 299,
        caption: 'Eco-certified sprays, refillable dispensers, and consumables',
        focal: 'center',
      },
    },
  ],
};

export const OFFICE_PRODUCTIVITY_DATA: OfficeProductivityData = {
  eyebrow: 'Workplace wellbeing',
  title: 'Designed for Productivity & Presentation',
  lead: 'Your office environment reflects your business standards. Our structured cleaning programmes focus on the details staff notice every morning and visiting clients remember.',
  ctaLabel: 'Book a Free Site Survey',
  ctaHref: '#quote',
  showcaseImage: {
    src: '/assets/office-boardroom-cleaning-london.webp',
    alt: 'Immaculate London office boardroom with pink chairs and gleaming floor',
    width: 453,
    height: 287,
    caption: '08:30 AM · Client-ready boardroom presentation',
    focal: 'center',
  },
  readinessCards: [
    {
      id: 'readiness-0630',
      time: '06:30 AM',
      title: 'Touchpoints & Desks Sanitised',
      status: 'Completed',
      detail: 'Workstations, lifts, and shared kitchens disinfected with eco-certified formulas.',
    },
    {
      id: 'readiness-0745',
      time: '07:45 AM',
      title: 'Fresh Air & Washrooms Restocked',
      status: 'Completed',
      detail: 'HEPA dust extraction complete and washroom consumables automatically replenished.',
    },
    {
      id: 'readiness-0830',
      time: '08:30 AM',
      title: 'Boardrooms & Reception Client-Ready',
      status: 'Signed Off',
      detail: 'Glass partitions, marble lobbies, and meeting suites digitally audited before arrivals.',
    },
  ],
  items: [
    {
      id: 'touchpoint-sanitisation',
      number: '01',
      title: 'High-Touchpoint Sanitisation',
      description:
        'Door handles, lift buttons, light switches, meeting room controls, and shared kitchen surfaces disinfected every visit.',
    },
    {
      id: 'floor-presentation',
      number: '02',
      title: 'Consistent Floor Presentation',
      description:
        'Reception marble, lift lobbies, and open-plan walkways maintained free of scuffs, grit, and seasonal rain marks.',
    },
    {
      id: 'fresh-air-odour',
      number: '03',
      title: 'Fresh Air & Odour Control',
      description:
        'Targeted washroom, drain, and bin-area neutralisation without overpowering synthetic fragrances.',
    },
    {
      id: 'dust-allergen',
      number: '04',
      title: 'Dust & Allergen Reduction',
      description:
        'HEPA-filtered vacuuming and microfibre high-dusting that improve indoor air quality and reduce seasonal allergens.',
    },
    {
      id: 'client-readiness',
      number: '05',
      title: 'Client & Visitor Readiness',
      description:
        'Immaculate boardrooms, glass partitions, and reception lounges that make an immediate impression.',
    },
  ],
};

export const OFFICE_COMPLIANCE_SUSTAINABILITY_DATA: OfficeComplianceSustainabilityData = {
  compliance: {
    eyebrow: 'Governance & safety',
    title: 'Compliance, Security & Risk Management',
    description:
      'Your premises, staff, and sensitive data remain protected under strict operational governance frameworks:',
    closingNote:
      'Every onboarding pack includes full insurance certificates, site RAMS, and COSHH safety data sheets ready for landlord or procurement sign-off.',
    points: [
      {
        title: 'DBS Screening Where Required',
        detail: 'Enhanced vetting and photo ID badges for regulated legal, financial, and medical offices.',
      },
      {
        title: 'Full COSHH Compliance',
        detail: 'Locked chemical storage, safety data sheets on site, and colour-coded cloth & mop protocols.',
      },
      {
        title: 'Site-Specific RAMS',
        detail: 'Tailored Risk Assessments and Method Statements written for your exact building layout.',
      },
      {
        title: 'GDPR-Aligned Policies',
        detail: 'Clean-desk respect and strict confidentiality protocols around sensitive documents and screens.',
      },
      {
        title: 'Secure Keyholding & Access Protocols',
        detail: 'Audited key sign-out logs, alarm setting procedures, and security-pass verification.',
      },
      {
        title: '£10M Public & Employer Liability Insurance',
        detail: 'Comprehensive commercial cover protecting your lease, fixtures, staff, and visitors.',
      },
    ],
  },
  sustainability: {
    eyebrow: 'Eco-first operations',
    title: 'Sustainable & Responsible Cleaning',
    description:
      'We help London businesses hit measurable environmental and social goals without compromising hygiene:',
    closingNote:
      'Support your B Corp, ISO 14001, and ESG vendor audits with verifiable carbon-conscious cleaning operations.',
    points: [
      {
        title: 'Eco-Certified Cleaning Products',
        detail: 'Plant-derived, biodegradable EU Ecolabel formulas free from harsh chlorine bleaches.',
      },
      {
        title: 'Dosed & Reduced Chemical Usage',
        detail: 'Precision dilution systems cut single-use plastic bottles and eliminate chemical overuse.',
      },
      {
        title: 'Zero-Waste & Recycling Focus',
        detail: 'Accurate dry-mixed recycling, glass, and food-waste stream separation on every floor.',
      },
      {
        title: '100% Electric London Fleet',
        detail: 'Zero-tailpipe-emission electric vehicles supporting London supervisor visits and deliveries.',
      },
      {
        title: 'Real Living Wage & ESG Reporting',
        detail: 'Accredited Real Living Wage employer paired with Ecologi carbon-offset tracking.',
      },
    ],
  },
  ctaLabel: 'Request Compliance & ESG Pack',
  ctaHref: '#quote',
};

export const OFFICE_MULTI_SITE_DATA: OfficeMultiSiteData = {
  eyebrow: 'Estate coverage',
  title: 'Multi-Site Office Cleaning Across London',
  lead: 'For organisations operating multiple floors or separate London postcodes, we deliver one dependable standard across your entire workspace estate:',
  galleryImages: [
    {
      src: '/assets/multi-site-london-offices.webp',
      alt: 'Modern multi-desk brick and glass London office workspace cleaned by Dazzle',
      width: 454,
      height: 340,
      caption: 'Standardised SLAs across Shoreditch, City & West End sites',
      focal: 'center',
    },
    {
      src: '/assets/office-team-deep-clean-london.webp',
      alt: 'Uniformed Dazzle cleaning crew mopping floors and detailing glazing in London',
      width: 427,
      height: 285,
      caption: 'Scalable multi-floor teams for corporate relocations & HQs',
      focal: 'portrait',
    },
  ],
  capabilities: [
    {
      id: 'centralised-account',
      title: 'Centralised Account Management',
      description:
        'One consolidated contract, unified monthly invoicing, and a dedicated account director overseeing every floor.',
    },
    {
      id: 'standardised-slas',
      title: 'Standardised Service Levels',
      description:
        'Identical cleaning specifications and digital audit benchmarks across the City, West End, Shoreditch, and Canary Wharf.',
    },
    {
      id: 'portfolio-reporting',
      title: 'Portfolio-Wide Reporting',
      description:
        'Live attendance tracking, audit scores, and issue trends visible across every London office in a single view.',
    },
    {
      id: 'scalable-mobilisation',
      title: 'Scalable Mobilisation',
      description:
        'Smooth, rapid onboarding for office relocations, floor expansions, and newly fitted-out London headquarters.',
    },
  ],
  differentiatorsTitle: 'Why Dazzle Over Other Office Cleaning Companies in London?',
  differentiatorsSubtitle:
    'We focus on lasting workplace value — not short-term, low-margin contracts.',
  differentiators: [
    {
      id: 'proactive-mgmt',
      badge: '01',
      title: 'Proactive Management',
      description:
        'Scheduled supervisor inspections catch wear, restock needs, and snags before your team ever needs to raise a ticket.',
    },
    {
      id: 'stable-teams',
      badge: '02',
      title: 'Stable, Fairly Paid Teams',
      description:
        'Real Living Wage pay, holiday cover, and genuine staff support keep operative turnover low and standards consistently high.',
    },
    {
      id: 'transparent-reporting',
      badge: '03',
      title: 'Transparent Digital Reporting',
      description:
        'Real-time GPS check-ins and scored room audits replace paper clipboards and vague verbal assurances.',
    },
    {
      id: 'fast-mobilisation',
      badge: '04',
      title: 'Fast 7-Day Mobilisation',
      description:
        'From site survey and RAMS sign-off to uniformed teams on site in 7 working days or less.',
    },
    {
      id: 'long-term-partnerships',
      badge: '05',
      title: 'Long-Term Client Partnerships',
      description:
        'Trusted by 500+ London businesses including fast-growing tech teams, law firms, and global corporate HQs.',
    },
    {
      id: 'london-expertise',
      badge: '06',
      title: '14+ Years London Expertise',
      description:
        'Established in London since 2011 with deep experience navigating multi-tenant building rules and loading bays.',
    },
  ],
};

export const OFFICE_ESTIMATE_DATA: OfficeEstimateData = {
  id: 'pricing',
  eyebrow: 'Instant monthly guide',
  title: 'Estimate your London office cleaning cost',
  subtitle:
    'Adjust your office size, weekly cleaning visits, and optional extras for a transparent monthly estimate.',
  sizeLabel: 'Office floor area',
  minLabel: '500 sq ft',
  maxLabel: '50,000 sq ft',
  daysLabel: 'Visits per week',
  extrasLabel: 'Optional workplace extras',
  outputLabel: 'Estimated monthly investment',
  perMonthSuffix: '/ month',
  note: 'Guide price excluding VAT. Your fixed, itemised proposal follows a free London site survey.',
  bullets: [
    'Transparent, itemised pricing',
    'Mobilisation in 7 working days or less',
    'Free on-site survey included',
  ],
  ctaLabel: 'Get my fixed quote',
  ctaHref: '#quote',
};

export const OFFICE_FAQ_DATA: OfficeFaqData = {
  id: 'faq',
  eyebrow: 'FAQs',
  title: 'Questions about office cleaning in London',
  description:
    'Clear answers for office managers, operations directors, and facilities teams.',
  items: [
    {
      question: 'How much does office cleaning cost in London?',
      answer:
        'Office cleaning pricing in London depends on your square footage, weekly visit frequency, occupancy density, and specialist add-ons such as consumables or carpet care. Use our interactive monthly estimator above for an instant guide range, then request a fixed, itemised quote tailored to your floorplan.',
    },
    {
      question: 'Do you clean outside working hours?',
      answer:
        'Yes. Most London offices choose early morning (before 08:30), evening (after 18:00), or weekend schedules so workspaces are spotless before staff arrive. We also provide discreet daytime porter and housekeeping cover for high-traffic reception, kitchen, and meeting suites.',
    },
    {
      question: 'Are your office cleaners DBS checked and vetted?',
      answer:
        'All Dazzle cleaning operatives undergo full right-to-work verification, reference checks, and site-specific induction training. Enhanced DBS screening is provided as standard wherever your sector, landlord, or security policy requires it.',
    },
    {
      question: 'Can you manage multiple offices across London?',
      answer:
        'Yes. We support multi-site London portfolios across the City, Canary Wharf, West End, Shoreditch, Holborn, and King’s Cross under a single contract, one dedicated account manager, and unified digital audit reporting.',
    },
    {
      question: 'Do you supply cleaning materials, equipment, and consumables?',
      answer:
        'Yes. We supply eco-certified cleaning products, colour-coded microfibre systems, and HEPA-filtered equipment, and can also manage automated washroom and kitchen consumables replenishment—toilet tissue, hand soap, sanitisers, and bin liners—on one consolidated invoice.',
    },
    {
      question: 'How quickly can you start a new office cleaning contract?',
      answer:
        'Once your specification is agreed, our Governance and Operations teams typically complete site-specific RAMS, security clearance, and team onboarding in 7 working days or less.',
    },
  ],
};

export const OFFICE_QUOTE_DATA: OfficeQuoteData = {
  id: 'quote',
  eyebrow: 'Quotes responded to within 30 minutes',
  title: 'Get a Free Office Cleaning Quote',
  description:
    'Looking for a reliable office cleaning company London businesses recommend? Contact Dazzle today for a free site survey and tailored, itemised proposal.',
  phoneDisplay: '020 3551 9997',
  phoneHref: 'tel:02035519997',
  emailDisplay: 'hello@dazzle.london',
  emailHref: 'mailto:hello@dazzle.london',
  formTitle: 'Request your London office quote',
  formSubtitle: 'Clear, itemised pricing from our London operations team — zero hard sell.',
  defaultScope: 'Daily Office Cleaning',
  scopeOptions: [
    'Daily Office Cleaning',
    'Hybrid / 2–3x Weekly Office Cleaning',
    'Multi-Site Office Portfolio',
    'Daytime Porter & Housekeeping',
    'Office Deep Clean & Carpet Care',
    'Washroom & Consumables Management',
  ],
  submitLabel: 'Get a Free Quote',
  successMessage:
    'Thank you! Our London office cleaning team will respond with your tailored quote within 30 minutes.',
  validationErrorMessage: 'Please complete all required fields before requesting your quote.',
  emailErrorMessage: 'Please enter a valid work email address so we can send your quote.',
  proofs: [
    { stars: '★★★★★', starsColor: 'gold', value: '4.8', valueSuffix: '/5', label: '108 Google reviews' },
    { stars: '★★★★★', starsColor: 'emerald', value: '4.9', valueSuffix: '/5', label: 'Trustpilot rating' },
    { value: '500+', label: 'London businesses served' },
    { valuePrefix: 'Est.', value: '2011', label: '14+ years in London' },
    { value: '30', valueSuffix: 'mins', label: 'Quote response time' },
  ],
};
