import type { ServiceEntry, ServicesOverviewData } from '@/types/services';

const STANDARD_PROCESS_STEPS = [
  {
    num: '01',
    title: 'Request a tailored quote',
    description:
      'Share your premises size, sector, and schedule preferences — our London team responds within 30 minutes.',
  },
  {
    num: '02',
    title: 'On-site survey & specification',
    description:
      'An experienced operations manager walks your floors to map touchpoints, finishes, access rules, and compliance needs.',
  },
  {
    num: '03',
    title: 'Fixed, itemised proposal',
    description:
      'Receive a clear scope matrix, SLA benchmarks, and transparent monthly pricing with zero hidden extras.',
  },
  {
    num: '04',
    title: 'Mobilisation in ≤ 7 days',
    description:
      'Our Governance & Operations teams complete RAMS, vetting, and induction so your dedicated team starts smoothly.',
  },
];

export const SERVICES_CATALOG: ServiceEntry[] = [
  {
    slug: 'office-cleaning-london',
    title: 'Office Cleaning London',
    shortTitle: 'Office Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    badge: 'Popular',
    hasDedicatedRoute: true,
    heroEyebrow: 'Core Cleaning · London · Est. 2011',
    summary:
      'Daily, weekly, and bespoke contract office cleaning for London businesses of all sizes. Desks, washrooms, kitchens, meeting rooms, and communal areas covered as standard.',
    lead: 'Consistent, site-trained Real Living Wage teams paired with GPS-verified check-ins and live digital quality audits across London workplaces.',
    heroImage: {
      src: '/assets/office-cleaning-london-stock.jpg',
      alt: 'Spotless modern London office cleaned by Dazzle',
    },
    iconSrc: '/assets/figma-svc-office.svg',
    startingFrom: 'From £860 / month',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      '£10M Public & Staff Liability',
      'DBS-Vetted Teams',
      'Real Living Wage',
      'SafeContractor Gold',
    ],
    inclusions: [
      {
        title: 'Workstations & Hot-Desks',
        description:
          'Screen-safe, non-streak sanitising of desks, monitor stands, phone booths, and shared collaboration zones.',
      },
      {
        title: 'Kitchens & Breakout Spaces',
        description:
          'Food-safe sanitisation of worktops, coffee stations, microwaves, fridges, sinks, and dining tables.',
      },
      {
        title: 'Washrooms & Shower Suites',
        description:
          'Hospital-grade disinfection, mirror polishing, descaling, and optional automated consumables restocking.',
      },
      {
        title: 'Boardrooms & Glass Partitions',
        description:
          'Client-ready presentation of meeting rooms, acoustic glass doors, and reception lounges before 08:30.',
      },
      {
        title: 'Floors, Carpets & Marble',
        description:
          'HEPA-filtered vacuuming and neutral-pH hard floor care tailored to timber, stone, vinyl, and carpet tiles.',
      },
      {
        title: 'Waste & Recycling Streams',
        description:
          'Segregated dry-mixed recycling, food waste, and confidential console support aligned to landlord targets.',
      },
    ],
    deliverables: [
      'Bespoke room-by-room cleaning specification & colour-coded matrix',
      'GPS-verified shift attendance & digital audit scoring (98% average)',
      'Dedicated London account manager & regular supervisor site walks',
      'Full COSHH files, site-specific RAMS, and £10M Public & Staff Liability cover',
      'Eco-certified EU Ecolabel cleaning formulas & 100% EV support fleet',
    ],
    sectorsServed: [
      'Corporate HQs',
      'Technology & AI',
      'Financial Services',
      'Law Firms',
      'Media & Creative',
      'Co-Working Spaces',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Can office cleaning be scheduled out of hours or on hybrid days?',
        answer:
          'Yes. We build schedules around your exact peak occupancy days — early morning, evening, overnight, or weekend — plus discreet daytime cover.',
      },
      {
        question: 'Are cleaning products and equipment included?',
        answer:
          'Yes. All eco-certified cleaning formulas, colour-coded microfibres, and commercial HEPA equipment are supplied as standard.',
      },
      {
        question: 'How quickly can Dazzle mobilise a new London office contract?',
        answer:
          'Most contracts are surveyed, documented with RAMS, and mobilised with vetted teams within 7 working days or less.',
      },
    ],
    relatedSlugs: [
      'daily-office-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'washroom-services-london',
    ],
    metaTitle: 'Office Cleaning London | Commercial & Contract Cleaners',
    metaDescription:
      'Professional, sustainable office cleaning services across London. Real Living Wage teams, live digital audits, and mobilisation in 7 working days or less.',
  },
  {
    slug: 'commercial-cleaning-london',
    title: 'Commercial Cleaning London',
    shortTitle: 'Commercial Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Multi-Sector Commercial',
    summary:
      'Contract cleaning for retail spaces, showrooms, gyms, schools, medical clinics, cinemas, and high-footfall commercial premises across London and UK hubs.',
    lead: 'Sector-trained commercial cleaning teams delivering high-footfall presentation, H&S compliance, and digital audit transparency across single and multi-site estates.',
    heroImage: {
      src: '/assets/img_7366beac.webp',
      alt: 'High-standard commercial premises maintained by Dazzle London',
    },
    iconSrc: '/assets/figma-svc-commercial.svg',
    startingFrom: 'Tailored SLA contracts',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'SafeContractor Gold',
      '£10M Public & Staff Liability',
      'Sector-Trained Teams',
      '100% EV London Fleet',
    ],
    inclusions: [
      {
        title: 'Customer-Facing Showrooms & Retail',
        description:
          'Immaculate display glass, fitting rooms, marble walkways, and POS counters ready before doors open.',
      },
      {
        title: 'Gyms, Studios & Leisure Venues',
        description:
          'Antimicrobial equipment wipe-downs, changing suite disinfection, and odour control for heavy daily footfall.',
      },
      {
        title: 'Medical, Dental & Clinical Spaces',
        description:
          'CQC-aligned colour-coded infection control and clinical-grade surface sanitisation with full audit trails.',
      },
      {
        title: 'Schools, Campuses & Nurseries',
        description:
          'Enhanced DBS-vetted operatives maintaining safe, low-VOC classrooms, dining halls, and sports facilities.',
      },
      {
        title: 'Multi-Site Commercial Portfolios',
        description:
          'Consolidated invoicing, standardised KPIs, and one account director across London, Manchester, Leeds, and Birmingham.',
      },
      {
        title: 'Periodic Deep & Builders Cleans',
        description:
          'Scheduled deep cleans, post-refurbishment sparkle cleans, and high-level dusting around fit-out handovers.',
      },
    ],
    deliverables: [
      'Sector-specific task schedules mapped to footfall & opening hours',
      'Enhanced DBS checks where required for education, medical, or secure sites',
      'Central live client dashboard tracking check-ins & room audit scores',
      'Single contract and consolidated reporting for multi-site estates',
      'Ecologi carbon-offset operations & Real Living Wage workforce',
    ],
    sectorsServed: [
      'Luxury Retail',
      'Health Clubs & Gyms',
      'Healthcare Clinics',
      'Schools & Academies',
      'Car Showrooms',
      'Hospitality Venues',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'What is the difference between commercial cleaning and office cleaning?',
        answer:
          'Commercial cleaning covers a wider spectrum of high-footfall and regulated environments—such as luxury retail, gyms, schools, showrooms, and medical clinics—with specialist equipment and compliance.',
      },
      {
        question: 'Can you service multiple commercial sites across the UK?',
        answer:
          'Yes. Alongside our London HQ, we operate regional hubs in Manchester, Leeds, and Birmingham with unified account management and SLA reporting.',
      },
      {
        question: 'Do your commercial teams hold sector-specific safety documentation?',
        answer:
          'Every site receives bespoke RAMS, COSHH data sheets, SafeContractor Gold compliance packs, and £10M Public & Staff Liability certification.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'window-cleaning-london',
      'communal-block-cleaning',
    ],
    metaTitle: 'Commercial Cleaning London | Multi-Sector Contract Cleaners',
    metaDescription:
      'Accredited commercial cleaning across London for retail, showrooms, gyms, schools, healthcare, and multi-site portfolios.',
  },
  {
    slug: 'daytime-office-cleaning-janitorial-services-london',
    title: 'Daytime Office Cleaning & Porters',
    shortTitle: 'Daytime Porters',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Daytime Housekeeping & Janitorial',
    summary:
      'Discreet, uniformed daytime operatives and dedicated janitorial porters keeping high-traffic offices, kitchens, and meeting suites spotless throughout the working day.',
    lead: 'Designed for busy co-working hubs, client-facing headquarters, and high-occupancy floors that need continuous daytime care without disrupting workflows.',
    heroImage: {
      src: '/assets/img_ace02cdc.webp',
      alt: 'Uniformed Dazzle daytime porter maintaining a modern London workplace',
    },
    iconSrc: '/assets/figma-svc-daytime.svg',
    startingFrom: 'Part-day or full-day shifts',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Uniformed & Discreet',
      'Real Living Wage',
      'Client-Facing Trained',
      'Low-Noise Equipment',
    ],
    inclusions: [
      {
        title: 'Continuous Kitchen & Coffee Bar Care',
        description:
          'Hourly dishwasher cycles, cup collection, milk fridge checks, and spill response across peak break times.',
      },
      {
        title: 'Meeting Room Turnarounds',
        description:
          'Rapid between-meeting table resets, glass wiping, chair alignment, and refreshment clearing.',
      },
      {
        title: 'Mid-Day Washroom Refresh',
        description:
          'Scheduled daytime hygiene checks, mirror wiping, bin emptying, and immediate consumable top-ups.',
      },
      {
        title: 'Reception & Lobby Upkeep',
        description:
          'Keeping entrance glazing, marble floors, and visitor waiting lounges immaculate through wet London weather.',
      },
      {
        title: 'Touchpoint Disinfection Rounds',
        description:
          'Quiet daytime sanitisation of lift buttons, handrails, printer hubs, and shared phone booths.',
      },
      {
        title: 'Event & Hospitality Support',
        description:
          'Pre- and post-event workspace preparation for town halls, client briefings, and board lunches.',
      },
    ],
    deliverables: [
      'Smartly uniformed, hospitality-trained daytime janitorial porters',
      'Whisper-quiet cordless vacuum & microfibre systems for occupied floors',
      'Mobile radio / Slack / ticketing responsiveness for rapid daytime tasks',
      'Seamless coordination with evening deep-cleaning crews',
      'Full holiday & sickness cover from vetted London relief teams',
    ],
    sectorsServed: [
      'Co-Working Hubs',
      'Investment Banks',
      'Tech Campuses',
      'Law Chambers',
      'Media Agencies',
      'Multi-Tenant HQs',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Will daytime cleaners disrupt calls or open-plan teams?',
        answer:
          'No. Our daytime porters are trained in quiet, low-visibility routines using cordless, low-decibel equipment and schedule noisy tasks around quiet zones.',
      },
      {
        question: 'Can a daytime porter combine housekeeping with basic facilities tasks?',
        answer:
          'Yes. Daytime porters regularly handle meeting room resets, parcel reception support, stationery/consumable top-ups, and light reactive checks.',
      },
      {
        question: 'Can we pair daytime cover with evening cleaning?',
        answer:
          'Yes — many 10,000+ sq ft London offices combine a daytime porter for peak hours with a full evening clean after 18:00.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'london-reception-security-services',
      'office-wellbeing-solutions-london',
    ],
    metaTitle: 'Daytime Office Cleaning & Janitorial Porters London',
    metaDescription:
      'Discreet, uniformed daytime office cleaners and janitorial porters in London for kitchens, meeting room turnarounds, and busy co-working spaces.',
  },
  {
    slug: 'communal-block-cleaning',
    title: 'Communal & Block Cleaning',
    shortTitle: 'Communal Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Property & Managing Agents',
    summary:
      'Reliable maintenance for multi-tenant commercial lobbies, residential blocks, stairwells, lift cars, bin stores, and shared courtyards across London.',
    lead: 'Trusted by London managing agents, landlords, and RMCs for consistent, photo-verified communal standards that protect asset value and tenant satisfaction.',
    heroImage: {
      src: '/assets/img_06b49aa2.webp',
      alt: 'Clean modern residential and commercial communal lobby in London',
    },
    iconSrc: '/assets/figma-svc-communal.svg',
    startingFrom: 'Weekly to daily schedules',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Photo Audit Reports',
      'Managing Agent Ready',
      'Keyholding Protocols',
      '£10M Insured',
    ],
    inclusions: [
      {
        title: 'Entrance Lobbies & Post Rooms',
        description:
          'Stone and tile floor care, intercom polishing, glass entrance doors, and parcel-area tidying.',
      },
      {
        title: 'Stairwells, Landings & Handrails',
        description:
          'Full sweeping, mopping, skirting dusting, and high-touch bannister sanitisation on every level.',
      },
      {
        title: 'Lift Cars, Tracks & Mirrors',
        description:
          'Stainless steel conditioning, mirror polishing, and vacuuming of lift door runners to prevent jams.',
      },
      {
        title: 'Bin Stores & Chute Rooms',
        description:
          'Scheduled bin rotation, pressure deodorising, and clean-downs to keep refuse zones hygienic.',
      },
      {
        title: 'External Courtyards & Entrances',
        description:
          'Litter picking, leaf clearance, cigarette bin emptying, and seasonal pressure washing.',
      },
      {
        title: 'Snag & Repair Flagging',
        description:
          'Proactive reporting of blown bulbs, damaged locks, leaks, or fly-tipping straight to your property manager.',
      },
    ],
    deliverables: [
      'Timestamped GPS check-ins & before/after inspection logs for managing agents',
      'Audited keyholding & fob security across multi-block London portfolios',
      'Integration with handy person & external window cleaning schedules',
      'Section 20 friendly fixed, transparent annual budgeting',
      'Dedicated block supervisor conducting monthly quality walks',
    ],
    sectorsServed: [
      'Managing Agents',
      'Commercial Landlords',
      'Build-to-Rent Blocks',
      'RMCs & Leaseholders',
      'Mixed-Use Estates',
      'Student Accommodation',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Do property managers receive proof of attendance for every visit?',
        answer:
          'Yes. Every operative checks in via GPS on site and logs digital completion reports, with optional photo evidence for managing agents and RMC boards.',
      },
      {
        question: 'Can you manage a portfolio of multiple residential or commercial blocks?',
        answer:
          'Yes. Mobile EV-supported teams can service dispersed London blocks on synchronised weekly or daily routes under one consolidated invoice.',
      },
      {
        question: 'Can you combine communal cleaning with handy person repairs?',
        answer:
          'Yes — our handy person service pairs naturally with block contracts for lamp replacements, door closers, and communal upkeep.',
      },
    ],
    relatedSlugs: [
      'window-cleaning-london',
      'handy-person-service',
      'waste-management-solutions-london',
    ],
    metaTitle: 'Communal & Block Cleaning London | Managing Agents & Estates',
    metaDescription:
      'Consistent, GPS-verified communal and block cleaning across London for managing agents, commercial landlords, and residential developments.',
  },
  {
    slug: 'window-cleaning-london',
    title: 'Window & Specialist Cleaning',
    shortTitle: 'Window Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Internal & External Glazing',
    summary:
      'Crystal-clear internal glass partitions, atrium balustrades, shopfronts, and reach-and-wash external window cleaning for London offices and commercial buildings.',
    lead: 'Streak-free glazing and high-reach pure-water cleaning delivered safely with full RAMS, IPAF/IRATA compliance where needed, and zero workflow disruption.',
    heroImage: {
      src: '/assets/img_8f378603.webp',
      alt: 'Crystal clear commercial window and facade cleaning in London',
    },
    iconSrc: '/assets/figma-svc-window.svg',
    startingFrom: 'Scheduled or one-off',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Pure-Water Reach & Wash',
      'SafeContractor Gold',
      'Full Working-at-Height RAMS',
      '£10M Insured',
    ],
    inclusions: [
      {
        title: 'Internal Partitions & Boardrooms',
        description:
          'Microfibre and squeegee detailing of acoustic glass walls, meeting pods, and manifestation bands.',
      },
      {
        title: 'Pure-Water Reach & Wash Exteriors',
        description:
          'De-ionised water-fed carbon poles reaching up to 65ft safely from ground level with zero chemical runoff.',
      },
      {
        title: 'Retail & Showroom Shopfronts',
        description:
          'Early-morning daily or weekly street-level glass and fascia cleaning for W1, City, and high-street brands.',
      },
      {
        title: 'Atriums, Skylights & Balustrades',
        description:
          'Careful glass balustrade and stairwell atrium cleaning removing fingerprints and London pollution film.',
      },
      {
        title: 'Frames, Sills & Mullions',
        description:
          'Complete wiping of powder-coated aluminium frames, gaskets, and exterior ledges alongside the glass.',
      },
      {
        title: 'Post-Build Glass Restoration',
        description:
          'Safe removal of plaster splashes, stickers, and builder residue following office fit-outs.',
      },
    ],
    deliverables: [
      'Site-specific working-at-height Risk Assessments & Method Statements (RAMS)',
      '100% purified water technology leaving zero streaks or soapy residue',
      'Flexible monthly, quarterly, or bespoke multi-site schedules',
      'Minimal disruption during or outside core trading hours',
      'Integration with daily office or communal block contracts',
    ],
    sectorsServed: [
      'Corporate Offices',
      'Luxury Retail Flagships',
      'Car Dealerships',
      'Managed Blocks',
      'Hotels & Venues',
      'Schools & Colleges',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'How high can your pure-water reach-and-wash system clean?',
        answer:
          'Our ground-operated carbon-fibre poles safely reach up to 65 feet (approx. 5–6 storeys) without scaffolding, alongside specialist high-level solutions where required.',
      },
      {
        question: 'Can internal office glass partitions be cleaned alongside our regular contract?',
        answer:
          'Yes. Most London clients bundle periodic internal and external window cleaning into their monthly office cleaning agreement.',
      },
      {
        question: 'Are your window cleaners insured for central London commercial buildings?',
        answer:
          'Yes. All operatives are covered by £10M public and employer liability insurance and hold SafeContractor Gold-accredited safety procedures.',
      },
    ],
    relatedSlugs: [
      'commercial-cleaning-london',
      'office-carpet-cleaning-london',
      'communal-block-cleaning',
    ],
    metaTitle: 'Window & Specialist Cleaning London | Commercial Glazing',
    metaDescription:
      'Pure-water reach-and-wash external window cleaning and internal glass partition detailing for London offices, retail, and commercial buildings.',
  },
  {
    slug: 'office-carpet-cleaning-london',
    title: 'Office Carpet Cleaning London',
    shortTitle: 'Carpet Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Deep Floor Extraction',
    summary:
      'Commercial hot-water extraction, low-moisture bonnet care, and targeted stain removal that revitalises high-traffic London office carpets and upholstery.',
    lead: 'Lift embedded London street grit, coffee spills, and traffic-lane wear out of hours so staff return to fresh, quick-drying floors and extended carpet warranties.',
    heroImage: {
      src: '/assets/office-floor-care-london.webp',
      alt: 'Commercial carpet extraction and floor care in a London office',
    },
    iconSrc: '/assets/figma-svc-office.svg',
    startingFrom: 'Bespoke per sq ft',
    responseSla: '30-min quote response',
    mobilisation: 'Out-of-hours or weekends',
    trustPills: [
      'Rapid-Dry Extraction',
      'Eco-Safe Solutions',
      'Out-of-Hours Service',
      'Upholstery & Seating',
    ],
    inclusions: [
      {
        title: 'Hot-Water Deep Extraction',
        description:
          'High-powered commercial extraction lifting deep-seated dirt, dust mites, and seasonal salt from pile fibres.',
      },
      {
        title: 'Low-Moisture Encapsulation',
        description:
          'Fast-drying maintenance method ideal for acoustic modular carpet tiles and raised access office floors.',
      },
      {
        title: 'Targeted Stain & Spill Treatment',
        description:
          'Enzyme and solvent spot-treatments for coffee, tea, toner, and high-footfall corridor marks.',
      },
      {
        title: 'Task Chairs & Soft Seating',
        description:
          'Upholstery extraction for boardroom chairs, breakout sofas, and acoustic fabric booths.',
      },
      {
        title: 'High-Traffic Lane Restoration',
        description:
          'Focused pre-spraying and rotary agitation for reception walkways, lift lobbies, and kitchen thresholds.',
      },
      {
        title: 'Allergen & Indoor Air Support',
        description:
          'Removes trapped pollen and fine particulates to noticeably freshen open-plan workspace air.',
      },
    ],
    deliverables: [
      'Out-of-hours evening or weekend execution with zero office downtime',
      'Raised-floor-safe moisture control protecting underfloor power & data',
      'Biodegradable, wool-safe and synthetic-safe carpet shampoos',
      'Optional annual or bi-annual maintenance plans bundled into office contracts',
      'Pre-inspection walk-through & post-clean sign-off report',
    ],
    sectorsServed: [
      'Corporate Offices',
      'Law & Accountancy',
      'Co-Working Hubs',
      'Embassy & Heritage',
      'Cinemas & Theatres',
      'Hotels & Lounges',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'How long do office carpets take to dry after deep cleaning?',
        answer:
          'Depending on method and ventilation, low-moisture encapsulation dries in 1–2 hours and hot-water extraction typically dries overnight within 4–6 hours.',
      },
      {
        question: 'Is carpet cleaning safe over raised access office floors?',
        answer:
          'Yes. Our technicians calibrate water pressure and moisture recovery specifically for raised-floor tiles with underfloor cabling.',
      },
      {
        question: 'How often should London office carpets be professionally deep cleaned?',
        answer:
          'High-traffic corridors and reception zones benefit from quarterly or bi-annual care, with full-floor deep cleans recommended every 6–12 months.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'daily-office-cleaning-london',
      'window-cleaning-london',
    ],
    metaTitle: 'Office Carpet Cleaning London | Commercial Extraction & Upholstery',
    metaDescription:
      'Out-of-hours commercial office carpet and upholstery cleaning in London. Rapid-dry, raised-floor safe extraction for modern workplaces.',
  },
  {
    slug: 'daily-office-cleaning-london',
    title: 'Daily Office Cleaning London',
    shortTitle: 'Daily Cleaning',
    category: 'cleaning',
    categoryLabel: 'Core Cleaning',
    heroEyebrow: 'Core Cleaning · Consistent Daily Programmes',
    summary:
      'Checklist-verified daily cleaning 5 to 7 days per week from dedicated, site-trained London teams who know every corner of your building.',
    lead: 'Designed for thriving London workplaces where consistent daily hygiene, immaculate first impressions, and accountable attendance are non-negotiable.',
    heroImage: {
      src: '/assets/img_cd1f073a.webp',
      alt: 'Dedicated Dazzle daily office cleaner working in London',
    },
    iconSrc: '/assets/figma-svc-office.svg',
    startingFrom: '5–7 visits per week',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      '98% Audit Average',
      'GPS Check-In App',
      'Real Living Wage',
      '90-Day Guarantee',
    ],
    inclusions: [
      {
        title: 'Consistent Site-Dedicated Staff',
        description:
          'The same vetted operatives assigned to your floorplan so quality stays reliable without constant retraining.',
      },
      {
        title: 'Morning & Evening Shift Flexibility',
        description:
          'Pre-08:30 morning readiness or post-18:00 evening cleans aligned with building security and hybrid patterns.',
      },
      {
        title: 'Full Kitchen & Washroom Daily Reset',
        description:
          'Daily disinfection of high-contact kitchen surfaces, coffee points, toilets, showers, and changing rooms.',
      },
      {
        title: 'Digital Shift & Checklist Tracking',
        description:
          'Real-time arrival/departure logs and supervisor room audits visible in your live client dashboard.',
      },
      {
        title: 'Built-In Holiday & Sick Cover',
        description:
          'Seamless cover from trained London relief teams so you never experience missed cleans.',
      },
      {
        title: '90-Day Performance Guarantee',
        description:
          'Clear KPIs backed by our 90-day satisfaction promise and proactive monthly account reviews.',
      },
    ],
    deliverables: [
      'Guaranteed Real Living Wage pay ensuring high operative retention',
      'Live client dashboard showing daily check-ins & audit trends',
      'Monthly supervisor quality inspections & quarterly review meetings',
      'Eco-certified chemical dosing reducing plastic waste and harsh fumes',
      'Easy scaling as your headcount or London footprint expands',
    ],
    sectorsServed: [
      'High-Growth Tech',
      'Financial Institutions',
      'Legal Practices',
      'Architectural Studios',
      'Consultancies',
      'Corporate HQs',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Can we adjust daily visit frequency for quiet Fridays or hybrid weeks?',
        answer:
          'Yes. We tailor daily task intensities across Monday–Friday or 3–7 day schedules so your spend matches actual office footfall.',
      },
      {
        question: 'What happens if our regular cleaner is unwell or on annual leave?',
        answer:
          'Our London operations team deploys pre-inducted relief operatives automatically—every member of our staff receives paid holidays and sick pay.',
      },
      {
        question: 'How do we monitor daily cleaning quality?',
        answer:
          'You receive access to Dazzle’s live dashboard showing nightly GPS shift attendance, signed-off zones, and scored supervisor audits.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'washroom-services-london',
    ],
    metaTitle: 'Daily Office Cleaning London | Reliable Contract Cleaners',
    metaDescription:
      'Checklist-verified daily office cleaning in London with dedicated Real Living Wage teams, GPS check-ins, and 90-Day Performance Guarantee.',
  },
  {
    slug: 'washroom-services-london',
    title: 'Washroom & Consumables Management',
    shortTitle: 'Washroom & Consumables',
    category: 'auxiliary',
    categoryLabel: 'Auxiliary Services',
    heroEyebrow: 'Auxiliary Services · Hygiene & Automated Stock',
    summary:
      'Fully managed washroom hygiene, sanitary disposal, air care, and automated consumables replenishment—toilet tissue, hand soap, towels, and sanitisers kept stocked.',
    lead: 'Eliminate stockouts, fragmented supplier invoices, and sub-par washrooms with one automated hygiene and consumables partner across your building.',
    heroImage: {
      src: '/assets/img_1cc35105.webp',
      alt: 'Modern spotless London office washroom with automated consumables',
    },
    iconSrc: '/assets/figma-svc-washroom.svg',
    startingFrom: 'Bundled or standalone',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Automated Restocking',
      'Licensed Waste Carrier',
      'Eco Paper & Soap',
      'One Monthly Invoice',
    ],
    inclusions: [
      {
        title: 'Automated Consumables Supply',
        description:
          'Proactive restocking of FSC-certified toilet tissue, hand towels, luxury hand soaps, and sanitisers.',
      },
      {
        title: 'Sanitary & Feminine Hygiene Bins',
        description:
          'Discreet, pedal or sensor-operated units serviced on compliant schedules with full duty-of-care notes.',
      },
      {
        title: 'Nappy & Clinical Waste Solutions',
        description:
          'Licensed collection and hygienic disposal for family facilities, nurseries, and workplace medical rooms.',
      },
      {
        title: 'Air Care & Odour Neutralisation',
        description:
          'Controlled fragrance diffusers and enzymatic urinal/drain treatments keeping washrooms consistently fresh.',
      },
      {
        title: 'Dispenser Supply & Fitting',
        description:
          'Sleek matte-black, brushed steel, or white wall dispensers fitted cleanly with ongoing maintenance.',
      },
      {
        title: 'Zero Stockout Monitoring',
        description:
          'Cleaning teams track par levels during every visit so you never face empty dispensers on busy Mondays.',
      },
    ],
    deliverables: [
      'Consolidated monthly invoicing covering both cleaning and consumables',
      'Eco-friendly recycled & FSC-certified paper products and refillable soaps',
      'Full Environment Agency Waste Carrier compliance documentation',
      'Scheduled par-level audits managed automatically by your site team',
      'Rapid ad-hoc top-up deliveries via our 100% electric London fleet',
    ],
    sectorsServed: [
      'Corporate Offices',
      'Co-Working Spaces',
      'Luxury Retail',
      'Hospitality & Restaurants',
      'Schools & Nurseries',
      'Gyms & Studios',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Can Dazzle supply consumables even if we bundle them with office cleaning?',
        answer:
          'Yes — bundling washroom hygiene and consumables with your cleaning contract removes separate deliveries, reduces admin, and guarantees dispensers stay stocked.',
      },
      {
        question: 'Do you provide Waste Transfer Notes for sanitary bin servicing?',
        answer:
          'Yes. All sanitary, nappy, and medical waste collections include full annual Duty of Care and Waste Transfer documentation.',
      },
      {
        question: 'Are your soaps and paper products sustainable?',
        answer:
          'We supply FSC-certified, recycled-content paper goods alongside biodegradable, refillable soaps and closed-loop dispenser systems.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'waste-management-solutions-london',
      'office-wellbeing-solutions-london',
    ],
    metaTitle: 'Washroom Services & Consumables Management London',
    metaDescription:
      'Automated office washroom hygiene, sanitary bin servicing, and eco-friendly consumables replenishment in London under one contract.',
  },
  {
    slug: 'london-reception-security-services',
    title: 'Reception Management Solutions',
    shortTitle: 'Reception Solutions',
    category: 'auxiliary',
    categoryLabel: 'Auxiliary Services',
    heroEyebrow: 'Auxiliary Services · Front of House & Hospitality',
    summary:
      'Polished front-of-house reception hosts, visitor sign-in management, meeting room concierge, and access coordination tailored to modern London offices.',
    lead: 'Create a five-star first impression from the moment guests step out of the lift—integrating warm hospitality with vigilant building access control.',
    heroImage: {
      src: '/assets/img_8a2448d7.webp',
      alt: 'Welcoming modern corporate reception desk in London',
    },
    iconSrc: '/assets/figma-svc-daytime.svg',
    startingFrom: 'Dedicated front-of-house',
    responseSla: '30-min quote response',
    mobilisation: '7–14 days onboarding',
    trustPills: [
      'Hospitality Trained',
      'DBS & Reference Vetted',
      'Access Control Ready',
      'Real Living Wage',
    ],
    inclusions: [
      {
        title: 'Guest & Client Welcome',
        description:
          'Warm, professional greeting, visitor pass issuing, host notifications, and refreshment coordination.',
      },
      {
        title: 'Access & Keyholder Coordination',
        description:
          'Managing contractor inductions, delivery logs, courier sign-ins, and security pass audits.',
      },
      {
        title: 'Meeting Suite Concierge',
        description:
          'Room booking support, AV readiness checks, and coordination with daytime porters between sessions.',
      },
      {
        title: 'Mailroom & Courier Handling',
        description:
          'Organised receipt, logging, and internal distribution of parcels, registered post, and client packages.',
      },
      {
        title: 'Switchboard & Enquiry Triage',
        description:
          'Prompt telephone answering, call routing, and front-desk inbox administration.',
      },
      {
        title: 'Seamless Cover & Continuity',
        description:
          'Pre-briefed relief hosts ensuring your reception desk is never left unattended for breaks or leave.',
      },
    ],
    deliverables: [
      'Dedicated front-of-house hosts aligned to your brand tone and dress code',
      'Unified operations alongside your Dazzle cleaning & daytime porter team',
      'Full DBS verification, hospitality induction, and fire-warden readiness',
      'Clear visitor SOPs, incident logs, and monthly service reviews',
      'Single London account manager overseeing front-of-house & workplace care',
    ],
    sectorsServed: [
      'Corporate HQs',
      'Financial Services',
      'Law Firms',
      'Tech & Venture Offices',
      'Multi-Tenant Buildings',
      'Private Clinics',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Can reception hosts coordinate directly with our daytime cleaning porters?',
        answer:
          'Yes. Having reception management and daytime janitorial care under Dazzle creates seamless communication for meeting turnovers and VIP visits.',
      },
      {
        question: 'What hours can reception cover operate?',
        answer:
          'Typical shifts run 08:00–18:00 Monday to Friday, with bespoke extended or early-start schedules available for international firms.',
      },
      {
        question: 'How are reception staff vetted and trained?',
        answer:
          'All front-of-house personnel undergo thorough reference checks, right-to-work verification, DBS screening, and site-specific security SOP training.',
      },
    ],
    relatedSlugs: [
      'daytime-office-cleaning-janitorial-services-london',
      'office-wellbeing-solutions-london',
      'office-cleaning-london',
    ],
    metaTitle: 'Reception Management Solutions London | Front of House Hosts',
    metaDescription:
      'Hospitality-trained front-of-house reception management, visitor coordination, and meeting suite concierge for London corporate offices.',
  },
  {
    slug: 'office-wellbeing-solutions-london',
    title: 'Office Wellbeing Solutions',
    shortTitle: 'Office Wellbeing',
    category: 'auxiliary',
    categoryLabel: 'Auxiliary Services',
    badge: 'New',
    heroEyebrow: 'Auxiliary Services · Workplace Experience',
    summary:
      'Healthy, energising workplace initiatives—fresh seasonal fruit boxes, nutritious pantry snacks, office yoga, and guided mindfulness under your existing Dazzle account.',
    lead: 'Dazzle was built on the belief that cleaning and workplace wellbeing are inseparable—helping London employers boost morale, retention, and return-to-office energy.',
    heroImage: {
      src: '/assets/img_10ffedfd.webp',
      alt: 'Happy workplace team supported by Dazzle Office Wellbeing Solutions',
    },
    iconSrc: '/assets/figma-svc-sparkle.svg',
    startingFrom: 'Flexible weekly plans',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Fresh Fruit & Snacks',
      'Office Yoga & Mindfulness',
      '100% EV Delivery',
      'Single Invoice',
    ],
    inclusions: [
      {
        title: 'Fresh Seasonal Fruit Boxes',
        description:
          'Locally sourced, market-fresh fruit curated weekly for office kitchens and breakout tables.',
      },
      {
        title: 'Healthy Office Snacks & Pantry',
        description:
          'Nutritious grab-and-go bars, nuts, teas, and artisan coffee supplies restocked effortlessly.',
      },
      {
        title: 'Workplace Yoga & Mobility',
        description:
          'Certified London instructors leading energising morning or lunchtime desk-recovery sessions.',
      },
      {
        title: 'Guided Meditation & Breathwork',
        description:
          'Structured mindfulness sessions supporting team focus, stress reduction, and mental wellbeing.',
      },
      {
        title: 'Indoor Plant & Air Quality Care',
        description:
          'Biophilic desk and breakout greenery paired with allergen-reducing HEPA cleaning routines.',
      },
      {
        title: 'Consolidated Account Billing',
        description:
          'Add or pause wellbeing perks on your existing Dazzle cleaning invoice with zero vendor sprawl.',
      },
    ],
    deliverables: [
      'Tailored weekly delivery cadence matching your hybrid attendance days',
      'Zero-emission electric fleet deliveries across Central & Greater London',
      'Flexible mix of pantry snacks, fresh fruit, and instructor-led sessions',
      'Measurable employee satisfaction support for HR & People teams',
      'Dedicated account manager adjusting quantities as headcount shifts',
    ],
    sectorsServed: [
      'Tech & AI Scale-Ups',
      'Creative Agencies',
      'Financial & FinTech',
      'Co-Working Operators',
      'Law Firms',
      'People-First Corporates',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Do we need an existing cleaning contract to order Office Wellbeing Solutions?',
        answer:
          'No — while many clients add wellbeing boxes and sessions alongside their office cleaning invoice, standalone wellbeing packages are available across London.',
      },
      {
        question: 'Can deliveries scale for Tuesday–Thursday peak office days?',
        answer:
          'Yes. You can customise delivery days and box sizes to match your hybrid attendance peaks and eliminate food waste.',
      },
      {
        question: 'Are dietary requirements and vegan/gluten-free options supported?',
        answer:
          'Yes. Our healthy snack rotations clearly label allergens and include vegan, nut-free, and gluten-free selections.',
      },
    ],
    relatedSlugs: [
      'office-cleaning-london',
      'washroom-services-london',
      'daytime-office-cleaning-janitorial-services-london',
    ],
    metaTitle: 'Office Wellbeing Solutions London | Fruit, Snacks & Yoga',
    metaDescription:
      'Elevate London workplace morale with fresh seasonal fruit boxes, healthy office snacks, and on-site yoga & mindfulness from Dazzle.',
  },
  {
    slug: 'handy-person-service',
    title: 'Handy Person Service',
    shortTitle: 'Handy Person',
    category: 'auxiliary',
    categoryLabel: 'Auxiliary Services',
    heroEyebrow: 'Auxiliary Services · Reactive Workplace Maintenance',
    summary:
      'Fast, dependable workplace maintenance and minor repairs—from lighting, door closers, and furniture assembly to painting touch-ups and plumbing snags.',
    lead: 'Keep your London office or commercial building running smoothly without waiting weeks for multiple specialist trades or inflated call-out fees.',
    heroImage: {
      src: '/assets/img_22d8bf72.webp',
      alt: 'Modern London office maintained with Dazzle handy person service',
    },
    iconSrc: '/assets/figma-why-1.svg',
    startingFrom: 'Ad-hoc or scheduled days',
    responseSla: '30-min quote response',
    mobilisation: 'Rapid London dispatch',
    trustPills: [
      'Multi-Skilled Techs',
      '100% EV Support Fleet',
      'Full RAMS & Insurance',
      'Zero Call-Out Hassle',
    ],
    inclusions: [
      {
        title: 'Carpentry, Doors & Ironmongery',
        description:
          'Adjusting hinges, door closers, cabinet latches, desk locks, and office partition seals.',
      },
      {
        title: 'Lighting & Minor Electrical Checks',
        description:
          'Safe lamp, LED tube, ballast, and emergency light visual checks across offices and stairwells.',
      },
      {
        title: 'Decorating & Wall Touch-Ups',
        description:
          'Scuff repainting, plaster patching, whiteboard mounting, and TV/monitor bracket installation.',
      },
      {
        title: 'Flat-Pack & Workstation Rebuilds',
        description:
          'Ergonomic desk assembly, monitor arm fitting, cable tray neatening, and office move setups.',
      },
      {
        title: 'Plumbing & Washroom Snags',
        description:
          'Fixing dripping taps, toilet flush mechanisms, silicone resealing, and dispenser mounting.',
      },
      {
        title: 'Scheduled Preventative Walkthroughs',
        description:
          'Monthly or fortnightly half-day visits that clear your entire facilities snag list in one go.',
      },
    ],
    deliverables: [
      'DBS-vetted, uniformed multi-trade maintenance technicians',
      'Pre-visit task list tracking & digital completion photos',
      'Full RAMS documentation and £10M Public & Staff Liability cover',
      'Direct coordination with your Dazzle cleaning supervisor for snag spotting',
      'Transparent hourly, half-day, or retained monthly pricing',
    ],
    sectorsServed: [
      'Corporate Offices',
      'Managing Agents',
      'Co-Working Spaces',
      'Retail & Showrooms',
      'Schools & Nurseries',
      'Medical Clinics',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Can we book a regular monthly handy person day instead of ad-hoc call-outs?',
        answer:
          'Yes. Many London office managers book a scheduled half-day or full-day monthly visit to clear all accumulated snags predictably.',
      },
      {
        question: 'Do your technicians bring their own tools and standard fixings?',
        answer:
          'Yes. Our electric-van-equipped technicians carry full commercial toolkits, wall fixings, sealants, and PPE as standard.',
      },
      {
        question: 'Can cleaning teams flag maintenance issues directly to the handy person?',
        answer:
          'Yes — our cleaning supervisors log blown lamps, loose fittings, and wall scuffs so your account manager can resolve them fast.',
      },
    ],
    relatedSlugs: [
      'communal-block-cleaning',
      'office-cleaning-london',
      'washroom-services-london',
    ],
    metaTitle: 'Commercial Handy Person Service London | Office Maintenance',
    metaDescription:
      'Reliable London handy person and reactive workplace maintenance for offices, managing agents, and commercial buildings.',
  },
  {
    slug: 'waste-management-solutions-london',
    title: 'Waste Management Specialists',
    shortTitle: 'Waste Management',
    category: 'auxiliary',
    categoryLabel: 'Auxiliary Services',
    heroEyebrow: 'Auxiliary Services · Recycling, Confidential & ESG',
    summary:
      'Compliant commercial waste segregation, dry-mixed recycling, food waste, confidential shredding, and ESG diversion reporting for London workplaces.',
    lead: 'Bridge the gap between internal bin collection and external waste uplift—improving recycling rates, cutting contamination, and backing up your ESG reporting.',
    heroImage: {
      src: '/assets/waste-truck-london.jpg',
      alt: 'Sustainable electric fleet and waste management operations in London',
    },
    iconSrc: '/assets/figma-why-5.svg',
    startingFrom: 'Bespoke estate plans',
    responseSla: '30-min quote response',
    mobilisation: '7 working days or less',
    trustPills: [
      'Zero-to-Landfill Focus',
      'Confidential Shredding',
      'ESG Diversion Data',
      'Licensed Carrier',
    ],
    inclusions: [
      {
        title: 'Multi-Stream Recycling Segregation',
        description:
          'Clear separation of dry-mixed recycling, glass, coffee cups, and food waste across every floor.',
      },
      {
        title: 'Confidential Paper & Media Shredding',
        description:
          'Locked consoles and BS EN 15713 compliant destruction with full certificates for legal & finance teams.',
      },
      {
        title: 'Compostable & Recycled Bin Liners',
        description:
          'Supply and fitting of colour-coded liners matched to landlord and Simpler Recycling rules.',
      },
      {
        title: 'WEEE & Office Clearance Support',
        description:
          'Responsible uplift and certified recycling of redundant IT kit, monitors, batteries, and office furniture.',
      },
      {
        title: 'Landlord & Compactor Coordination',
        description:
          'Accurate transfer of floor waste into building compactors, balers, and loading bay schedules.',
      },
      {
        title: 'Monthly Diversion & ESG Reporting',
        description:
          'Trackable recycling ratios and carbon-saving metrics ready for B Corp and ISO 14001 audits.',
      },
    ],
    deliverables: [
      'Full Environment Agency Waste Carrier compliance & Duty of Care notes',
      'Alignment with UK Simpler Recycling commercial waste regulations',
      'Visual bin-station signage that boosts staff recycling accuracy',
      'Seamless handoff with your nightly or daytime Dazzle cleaning team',
      'Consolidated billing alongside cleaning and washroom services',
    ],
    sectorsServed: [
      'Financial & Legal',
      'Corporate HQs',
      'Managing Agents',
      'Retail & Hospitality',
      'Tech Campuses',
      'Healthcare & Labs',
    ],
    processSteps: STANDARD_PROCESS_STEPS,
    faqs: [
      {
        question: 'Does Dazzle help offices comply with Simpler Recycling legislation?',
        answer:
          'Yes. We design floorplate bin stations, liner colour coding, and stream segregation so your workplace separates dry recycling, food waste, and residual waste cleanly.',
      },
      {
        question: 'Can you integrate with our landlord’s central loading bay waste compactor?',
        answer:
          'Yes. Our operatives routinely coordinate across multi-tenant London loading bays, freight lifts, and landlord waste rooms.',
      },
      {
        question: 'Do you provide recycling and diversion metrics for ESG audits?',
        answer:
          'Yes — we provide clear waste stream and sustainability metrics compatible with corporate ESG, ISO 14001, and B Corp reporting.',
      },
    ],
    relatedSlugs: [
      'washroom-services-london',
      'communal-block-cleaning',
      'office-cleaning-london',
    ],
    metaTitle: 'Commercial Waste Management Solutions London | Recycling & ESG',
    metaDescription:
      'Compliant London office waste segregation, confidential shredding, WEEE recycling, and ESG reporting integrated with your cleaning team.',
  },
];

export const DYNAMIC_SERVICE_SLUGS: string[] = SERVICES_CATALOG.filter(
  (service) => service.slug !== 'office-cleaning-london'
).map((service) => service.slug);

export function getServiceBySlug(slug: string): ServiceEntry | undefined {
  return SERVICES_CATALOG.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: string): ServiceEntry[] {
  const current = getServiceBySlug(slug);
  if (!current) {
    return SERVICES_CATALOG.slice(0, 3);
  }
  const resolved = current.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is ServiceEntry => Boolean(item && item.slug !== slug));

  if (resolved.length >= 3) {
    return resolved.slice(0, 3);
  }

  const fallback = SERVICES_CATALOG.filter(
    (item) => item.slug !== slug && !resolved.some((r) => r.slug === item.slug)
  );
  return [...resolved, ...fallback].slice(0, 3);
}

export const SERVICES_OVERVIEW_DATA: ServicesOverviewData = {
  hero: {
    eyebrow: 'Commercial & Office Cleaning Services · Est. 2011',
    title: 'Commercial & Office Cleaning Services in London',
    lead: 'A fully managed suite of core cleaning and workplace wellbeing solutions — tailored to your building, sector, and hybrid schedule. One supplier, one dedicated account manager, zero guesswork.',
    primaryCta: { label: 'Get a Free Quote', href: '/contactus/' },
    secondaryCta: { label: 'Estimate Monthly Cost', href: '/#pricing' },
    trustPills: [
      '£10M Public & Staff Liability',
      'Real Living Wage Employer',
      'SafeContractor Gold',
      'Mobilisation in ≤ 7 Days',
    ],
  },
  directoryHeading: {
    eyebrow: '12 Specialist Services',
    title: 'Explore every Dazzle workplace service',
    description:
      'Filter between core daily & specialist cleaning and auxiliary facilities & wellbeing programmes, then open any service for full inclusions and FAQs.',
  },
  categoryBlocks: [
    {
      id: 'cleaning',
      label: 'Core Cleaning',
      tagline: 'Daily, daytime, commercial, communal, glazing, and deep carpet programmes.',
      count: SERVICES_CATALOG.filter((s) => s.category === 'cleaning').length,
    },
    {
      id: 'auxiliary',
      label: 'Auxiliary Services',
      tagline: 'Washrooms, consumables, front-of-house reception, wellbeing, maintenance & waste.',
      count: SERVICES_CATALOG.filter((s) => s.category === 'auxiliary').length,
    },
  ],
  standards: {
    eyebrow: 'Delivery Standards',
    title: 'Consistent standards across every service line',
    lead: 'Whether you engage Dazzle for daily office cleaning or a multi-service facilities package, every contract is underpinned by the same operational governance.',
    items: [
      {
        iconSrc: '/assets/figma-why-2.svg',
        title: 'Real Living Wage Teams',
        description:
          'Every operative is paid the Real Living Wage with paid holidays and sick pay — driving stable teams and 98% audit scores.',
      },
      {
        iconSrc: '/assets/figma-why-1.svg',
        title: 'GPS & Live Digital Audits',
        description:
          'Real-time shift check-ins and room-by-room supervisor audit trails visible through your client dashboard.',
      },
      {
        iconSrc: '/assets/figma-why-5.svg',
        title: '100% EV & Eco-Certified',
        description:
          'Electric London fleet, EU Ecolabel plant-derived formulas, and Ecologi carbon-offset operations as standard.',
      },
      {
        iconSrc: '/assets/figma-why-6.svg',
        title: 'SafeContractor Gold & £10M Cover',
        description:
          'Complete COSHH files, site-specific RAMS, DBS vetting where required, and £10M Public & Staff Liability insurance.',
      },
    ],
  },
  ctaBanner: {
    eyebrow: 'London & UK Coverage',
    title: 'Need multi-site coverage or a combined service package?',
    description:
      'Explore our dedicated London districts and UK regional hubs, or request an itemised proposal from our London team within 30 minutes.',
    primaryCta: { label: 'Explore Locations', href: '/locations' },
    secondaryCta: { label: 'Contact Us', href: '/contactus/' },
  },
};
