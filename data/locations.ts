import { CONTACT_INFO } from '@/data/navigation';
import type {
  LocationEntry,
  LocationsOverviewData,
  LondonAreaItem,
  LondonAreaRegion,
} from '@/types/locations';

export const LOCATIONS_CATALOG: LocationEntry[] = [
  // 4 UK Regional Hubs
  {
    slug: 'london',
    name: 'London',
    regionLabel: 'London HQ · Greater London',
    postcodes: 'EC, WC, W1, E14, SE1, SW1, N1C & Greater London',
    kind: 'uk-hub',
    hq: true,
    heroEyebrow: 'London Headquarters · Est. 2011',
    summary:
      'Our Shoreditch headquarters serving 500+ corporate offices, luxury retail stores, and commercial estates across Central and Greater London.',
    lead: 'With 375+ trained Real Living Wage operatives, a 100% electric support fleet, and district supervisors in every central postcode, Dazzle delivers rapid mobilisation across London.',
    heroImage: {
      src: '/assets/img_1e766c26.webp',
      alt: 'Modern London headquarters workspace cleaned by Dazzle',
    },
    officeAddress: CONTACT_INFO.offices[0],
    localTeamCount: '375+ London operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'City of London (EC2–EC4)',
      'Shoreditch & Old Street (EC2A)',
      'West End & Mayfair (W1, WC2)',
      'Canary Wharf (E14)',
      'Holborn & Midtown (WC1)',
      "King's Cross (N1C, NW1)",
      'South London & Victoria (SE1, SW1)',
      'Stratford & East London (E15, E20)',
    ],
    localHighlights: [
      {
        title: 'District-Based Supervision',
        description:
          'Dedicated London area managers within minutes of every Zone 1–3 site for routine audits and rapid cover.',
      },
      {
        title: '100% Electric London Fleet',
        description:
          'ULEZ-compliant zero-emission vans delivering eco-certified supplies and consumables across Central London.',
      },
      {
        title: 'Multi-Tenant Building Expertise',
        description:
          'Experienced navigating loading bays, security passes, landlord waste streams, and out-of-hours keyholding.',
      },
      {
        title: 'Full Auxiliary Workplace Suite',
        description:
          'Pair daily office cleaning with daytime porters, reception hosts, washroom management, and wellbeing perks.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'commercial-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'washroom-services-london',
    ],
    sectors: [
      'Corporate HQs',
      'Financial Services',
      'Technology & AI',
      'Law Firms',
      'Luxury Retail',
      'Co-Working Spaces',
    ],
    faqs: [
      {
        question: 'Which London boroughs and postcodes does Dazzle cover?',
        answer:
          'We cover all Central London commercial districts (EC, WC, W1, SW1, SE1, E1, E14, N1C) as well as Greater London hubs including Stratford, Hammersmith, Camden, and Greenwich.',
      },
      {
        question: 'Where is Dazzle’s London headquarters located?',
        answer:
          'Our London HQ is based at 32-38 Scrutton Street, London EC2A 4RQ in the heart of Shoreditch and City fringe.',
      },
      {
        question: 'Can you manage multi-site offices across different London districts?',
        answer:
          'Yes. Multi-site London clients receive one contract, one named account manager, and unified digital reporting across every postcode.',
      },
    ],
    nearbySlugs: ['city-of-london', 'shoreditch', 'west-end'],
    metaTitle: 'Commercial & Office Cleaning in London (HQ)',
    metaDescription:
      'London-headquartered commercial and office cleaning serving 500+ businesses across City, Shoreditch, West End, Canary Wharf, and Greater London.',
  },
  {
    slug: 'manchester-commercial-cleaning',
    name: 'Manchester',
    regionLabel: 'North West Regional Hub',
    postcodes: 'M1, M2, M3, M4, M50 · Greater Manchester',
    kind: 'uk-hub',
    heroEyebrow: 'Regional Hub · North West',
    summary:
      'Dedicated commercial and office cleaning teams across Spinningfields, Deansgate, Ancoats, Piccadilly, and MediaCityUK.',
    lead: 'Bringing Dazzle’s Real Living Wage ethos, live digital audit stack, and SafeContractor Gold governance to Manchester’s fast-growing corporate and creative districts.',
    heroImage: {
      src: '/assets/img_7366beac.webp',
      alt: 'Commercial office cleaning in Manchester city centre',
    },
    localTeamCount: 'Dedicated North West teams',
    responseTime: '30-min quote response',
    mobilisation: '7–10 working days',
    keyAreas: [
      'Spinningfields (M3)',
      'Deansgate & St Peter’s Square (M2)',
      'Northern Quarter & Ancoats (M4)',
      'Piccadilly & Oxford Road (M1)',
      'MediaCityUK & Salford Quays (M50)',
      'Trafford Park Commercial',
    ],
    localHighlights: [
      {
        title: 'Spinningfields & City Centre Focus',
        description:
          'Tailored out-of-hours and daytime programmes for financial, legal, and media headquarters across M1–M4.',
      },
      {
        title: 'Unified Multi-City Reporting',
        description:
          'Shared London–Manchester clients view live GPS attendance and 98% audit KPIs on a single client dashboard.',
      },
      {
        title: 'Creative & Co-Working Ready',
        description:
          'Flexible schedules supporting studio spaces, tech hubs, and shared campuses across Ancoats and MediaCity.',
      },
      {
        title: 'Real Living Wage & Full Vetting',
        description:
          'Locally employed, uniformed operatives backed by full COSHH, RAMS, and £10M liability cover.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'commercial-cleaning-london',
      'daily-office-cleaning-london',
      'window-cleaning-london',
    ],
    sectors: [
      'Media & Broadcast',
      'Technology & Digital',
      'Law & Professional',
      'Financial Services',
      'Co-Working Hubs',
      'Showrooms & Retail',
    ],
    faqs: [
      {
        question: 'Do you cover Salford Quays and MediaCityUK alongside Manchester city centre?',
        answer:
          'Yes. Our North West operations cover Spinningfields, Deansgate, Ancoats, Oxford Road, MediaCityUK, and Trafford Park.',
      },
      {
        question: 'Can London and Manchester offices be managed on one Dazzle contract?',
        answer:
          'Yes. Many multi-city businesses consolidate London, Manchester, Leeds, and Birmingham offices under a single Dazzle account director.',
      },
      {
        question: 'Do Manchester clients get the same digital portal and ESG standards?',
        answer:
          'Yes — GPS check-ins, room-by-room audit scores, Real Living Wage pay, and eco-certified formulas apply across every UK hub.',
      },
    ],
    nearbySlugs: ['leeds-commercial-cleaning', 'birmingham-office-cleaning', 'london'],
    metaTitle: 'Commercial & Office Cleaning Manchester | Dazzle',
    metaDescription:
      'Trusted commercial and office cleaning across Spinningfields, Deansgate, Ancoats, and MediaCityUK with live digital audits and Real Living Wage teams.',
  },
  {
    slug: 'leeds-commercial-cleaning',
    name: 'Leeds',
    regionLabel: 'Yorkshire Regional Hub',
    postcodes: 'LS1, LS2, LS9, LS10, LS11 · West Yorkshire',
    kind: 'uk-hub',
    heroEyebrow: 'Regional Hub · Yorkshire',
    summary:
      'Tailored office, legal, financial, and commercial cleaning throughout Leeds city centre, Wellington Place, Holbeck Urban Village, and Leeds Dock.',
    lead: 'Consistent, audit-verified workplace care supporting Yorkshire’s commercial heartland—combining local supervision with national Dazzle compliance.',
    heroImage: {
      src: '/assets/office-cleaning-london-stock.jpg',
      alt: 'Modern Leeds commercial office maintained by Dazzle',
    },
    localTeamCount: 'Dedicated Yorkshire teams',
    responseTime: '30-min quote response',
    mobilisation: '7–10 working days',
    keyAreas: [
      'Wellington Place & Park Row (LS1)',
      'Civic Quarter & Headrow (LS1–LS2)',
      'Holbeck Urban Village (LS11)',
      'Leeds Dock & South Bank (LS10)',
      'Calls & Waterfront Offices',
      'Thorpe Park & White Rose',
    ],
    localHighlights: [
      {
        title: 'Grade-A Office Presentation',
        description:
          'Bespoke care for Leeds’ flagship sustainable commercial developments around Wellington Place and South Bank.',
      },
      {
        title: 'Legal & Financial Compliance',
        description:
          'DBS-screened operatives trained in GDPR-aligned clean-desk protocols and secure building access.',
      },
      {
        title: 'Eco-Certified Operations',
        description:
          'Low-impact EU Ecolabel cleaning chemicals and recycling stream management aligned with BREEAM/NABERS targets.',
      },
      {
        title: 'Consumables & Specialist Add-Ons',
        description:
          'Bundle washroom supplies, carpet extraction, and internal glazing cleanly into one monthly invoice.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'commercial-cleaning-london',
      'office-carpet-cleaning-london',
      'washroom-services-london',
    ],
    sectors: [
      'Legal Practices',
      'Financial & Insurance',
      'Digital & FinTech',
      'Public Sector & Healthcare',
      'Retail & Hospitality',
      'Managed Estates',
    ],
    faqs: [
      {
        question: 'Which areas of Leeds do your commercial cleaning teams cover?',
        answer:
          'We service Leeds city centre (LS1–LS2), Wellington Place, Holbeck, Leeds Dock, and major outer business parks across West Yorkshire.',
      },
      {
        question: 'Can you support early morning or evening schedules in Grade-A multi-tenant buildings?',
        answer:
          'Yes. Our teams coordinate cleanly with building concierge and security schedules for morning, evening, or daytime porter shifts.',
      },
      {
        question: 'Do you offer a site survey before quoting in Leeds?',
        answer:
          'Yes — every Leeds enquiry receives a rapid initial estimate followed by a complimentary on-site survey and fixed itemised specification.',
      },
    ],
    nearbySlugs: ['manchester-commercial-cleaning', 'birmingham-office-cleaning', 'london'],
    metaTitle: 'Commercial & Office Cleaning Leeds | Dazzle',
    metaDescription:
      'Accredited commercial and office cleaning in Leeds city centre, Wellington Place, Holbeck, and Leeds Dock. Real Living Wage & live audits.',
  },
  {
    slug: 'birmingham-office-cleaning',
    name: 'Birmingham',
    regionLabel: 'West Midlands Regional Hub',
    postcodes: 'B1, B2, B3, B4, B5 · Greater Birmingham',
    kind: 'uk-hub',
    heroEyebrow: 'Regional Hub · West Midlands',
    summary:
      'Dedicated West Midlands hub at Regent Place delivering reliable office, commercial, and multi-site cleaning across Colmore Business District, Brindleyplace, and Jewellery Quarter.',
    lead: 'Anchored by our Birmingham office at Izabella House, our Midlands teams bring responsive local oversight, digital reporting, and sustainable workplace care.',
    heroImage: {
      src: '/assets/img_52c4f188.webp',
      alt: 'Birmingham office space cleaned by Dazzle regional team',
    },
    officeAddress: CONTACT_INFO.offices[1],
    localTeamCount: 'Midlands hub & field teams',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Jewellery Quarter (B1, B18)',
      'Colmore Business District (B3)',
      'Brindleyplace & Paradise (B1)',
      'Snow Hill & Eastside (B4)',
      'Digbeth Creative Quarter (B5)',
      'Edgbaston & Solihull Parks',
    ],
    localHighlights: [
      {
        title: 'Local Hub at Regent Place',
        description:
          'Based directly in B1 at Izabella House for rapid Midlands site walks, client meetings, and supervisor cover.',
      },
      {
        title: 'Corporate, Legal & Showroom Care',
        description:
          'Trusted across Colmore Row professional firms, Paradise offices, and flagship retail spaces.',
      },
      {
        title: 'SafeContractor Gold Governance',
        description:
          'Full site-specific RAMS, COSHH compliance, and £10M Public & Staff Liability insurance delivered as standard.',
      },
      {
        title: 'Integrated Workplace Solutions',
        description:
          'Combine daily office cleaning with washroom replenishment, window cleaning, and reactive handy person cover.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daily-office-cleaning-london',
      'communal-block-cleaning',
      'handy-person-service',
    ],
    sectors: [
      'Legal & Advisory',
      'Corporate HQs',
      'Property & Estates',
      'Creative & Tech',
      'Medical & Clinics',
      'Education & Training',
    ],
    faqs: [
      {
        question: 'Where is Dazzle’s Birmingham office located?',
        answer:
          'Our West Midlands regional hub is at 1, Izabella House, 24-26 Regent Place, Birmingham, B1 3NJ.',
      },
      {
        question: 'Can your Birmingham team service multi-site offices across the Midlands?',
        answer:
          'Yes. We support single-floor studios as well as multi-site portfolios across Birmingham, Solihull, and the wider West Midlands.',
      },
      {
        question: 'How fast can you start a new cleaning contract in Birmingham?',
        answer:
          'From survey to team onboarding, most Birmingham contracts mobilise cleanly in 7 working days or less.',
      },
    ],
    nearbySlugs: ['london', 'manchester-commercial-cleaning', 'leeds-commercial-cleaning'],
    metaTitle: 'Office & Commercial Cleaning Birmingham | Dazzle',
    metaDescription:
      'Birmingham office cleaning from our Regent Place B1 hub. Serving Colmore Business District, Brindleyplace, Jewellery Quarter, and West Midlands.',
  },

  // 8 London Commercial Districts
  {
    slug: 'city-of-london',
    name: 'City of London',
    regionLabel: 'Central London · Square Mile',
    postcodes: 'EC2, EC3, EC4 · Moorgate, Bank & Liverpool Street',
    kind: 'london-district',
    area: 'city',
    heroEyebrow: 'London District · Square Mile',
    summary:
      'High-security, audit-verified office and corporate cleaning across Moorgate, Liverpool Street, Bank, Bishopsgate, and Fenchurch Street.',
    lead: 'Built for financial institutions, insurance underwriters, and Square Mile law firms demanding impeccable boardrooms, DBS vetting, and zero-defect reliability.',
    heroImage: {
      src: '/assets/img_7cbbe398.webp',
      alt: 'Corporate Square Mile office in the City of London',
    },
    localTeamCount: '90+ Square Mile operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Bank & Threadneedle Street',
      'Liverpool Street & Bishopsgate',
      'Moorgate & Finsbury Circus',
      'Fenchurch Street & Aldgate',
      'Cannon Street & St Paul’s',
      'Fleet Street & Blackfriars',
    ],
    localHighlights: [
      {
        title: 'Regulated Sector Governance',
        description:
          'Enhanced DBS checks, GDPR clean-desk awareness, and audited keyholding for FCA- and SRA-regulated firms.',
      },
      {
        title: 'Pre-08:00 Client Readiness',
        description:
          'Early-morning and overnight schedules ensuring trading floors and client suites gleam before market open.',
      },
      {
        title: 'Multi-Floor Tower Experience',
        description:
          'Seamless coordination with Square Mile building management, freight lifts, and security desks.',
      },
      {
        title: 'Live Digital Scorecards',
        description:
          'Nightly GPS attendance verification and 98% average digital room audits visible to facilities teams.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daily-office-cleaning-london',
      'london-reception-security-services',
      'washroom-services-london',
    ],
    sectors: [
      'Investment & Banking',
      'Insurance & Lloyd’s Brokers',
      'Law Firms',
      'FinTech',
      'Management Consultancies',
      'Accountancy Practices',
    ],
    faqs: [
      {
        question: 'Are your City of London cleaners experienced with building security passes?',
        answer:
          'Yes. Our Square Mile teams work daily inside major managed towers around Bishopsgate, Moorgate, and Bank, following strict pass and sign-in protocols.',
      },
      {
        question: 'Can you provide daytime porters for City client meeting suites?',
        answer:
          'Yes — we provide discreet uniformed daytime porters for rapid boardroom resets, kitchen upkeep, and VIP hospitality support.',
      },
      {
        question: 'Do you support ESG vendor questionnaires for financial firms?',
        answer:
          'Yes. We supply SafeContractor Gold, Real Living Wage, Ecologi, 100% EV fleet, and ISO-aligned compliance packs on request.',
      },
    ],
    nearbySlugs: ['shoreditch', 'holborn', 'canary-wharf'],
    metaTitle: 'Office Cleaning City of London | Square Mile Commercial Cleaners',
    metaDescription:
      'Trusted City of London office cleaning for Bank, Moorgate, Liverpool Street, and Bishopsgate. DBS-vetted teams, live digital audits, and £10M cover.',
  },
  {
    slug: 'shoreditch',
    name: 'Shoreditch & Old Street',
    regionLabel: 'East Central London · Tech City',
    postcodes: 'EC2A, EC1V, E1, E2 · Silicon Roundabout',
    kind: 'london-district',
    area: 'shoreditch',
    heroEyebrow: 'London District · Home of Dazzle HQ',
    summary:
      'Flexible workplace cleaning and wellbeing support for tech companies, creative agencies, architectural studios, and co-working spaces around Scrutton Street and Old Street.',
    lead: 'With our own headquarters right on Scrutton Street in EC2A, Dazzle offers unmatched responsiveness across Shoreditch, Hoxton, and Clerkenwell.',
    heroImage: {
      src: '/assets/multi-site-london-offices.webp',
      alt: 'Creative Shoreditch brick and glass workspace cleaned by Dazzle',
    },
    officeAddress: CONTACT_INFO.offices[0],
    localTeamCount: '65+ local EC2A operatives',
    responseTime: 'Same-day local survey',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Scrutton Street & Curtain Road',
      'Old Street & Silicon Roundabout',
      'Redchurch Street & Brick Lane',
      'Hoxton Square & Pitfield Street',
      'Clerkenwell & St John Street',
      'Spitalfields & Worship Street',
    ],
    localHighlights: [
      {
        title: 'Right Around the Corner',
        description:
          'Headquartered at 32-38 Scrutton Street EC2A, giving Shoreditch offices immediate supervisor proximity.',
      },
      {
        title: 'Hybrid-Friendly Schedules',
        description:
          'Adaptable 2–7 day schedules calibrated to peak mid-week attendance, dog-friendly floors, and studio events.',
      },
      {
        title: 'Exposed Brick, Timber & Concrete',
        description:
          'Surface-safe specialist care for Shoreditch warehouse conversions, Crittall glazing, and terrazzo bars.',
      },
      {
        title: 'Wellbeing & Pantry Perks',
        description:
          'Add weekly fresh fruit boxes, healthy snacks, and office yoga to keep creative and engineering teams energised.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'office-wellbeing-solutions-london',
      'waste-management-solutions-london',
    ],
    sectors: [
      'Technology & AI',
      'Creative & Design Agencies',
      'Co-Working Spaces',
      'Architecture Studios',
      'Media & Production',
      'Venture & Startups',
    ],
    faqs: [
      {
        question: 'Can you clean warehouse-style Shoreditch offices with exposed brick and timber floors?',
        answer:
          'Yes. Our teams use neutral-pH wood cleaners, HEPA extraction, and microfibre dusting tailored to converted EC2A studio buildings.',
      },
      {
        question: 'Do you support event clean-ups or flexible Friday schedules?',
        answer:
          'Yes — we regularly tailor intensity for Tuesday–Thursday peak office days and provide post-event cleans for product launches or meetups.',
      },
      {
        question: 'How fast can you survey an office in Shoreditch or Old Street?',
        answer:
          'Because our headquarters is on Scrutton Street, an operations manager can often visit within 24 hours of your enquiry.',
      },
    ],
    nearbySlugs: ['city-of-london', 'kings-cross', 'holborn'],
    metaTitle: 'Office Cleaning Shoreditch & Old Street | Tech & Studio Cleaners',
    metaDescription:
      'Shoreditch & Old Street office cleaning from our EC2A Scrutton Street HQ. Flexible schedules for tech scale-ups, agencies, and studios.',
  },
  {
    slug: 'west-end',
    name: 'West End & Mayfair',
    regionLabel: 'Central London · W1 & WC2',
    postcodes: 'W1, WC2 · Mayfair, Soho, Marylebone & Covent Garden',
    kind: 'london-district',
    area: 'westend',
    heroEyebrow: 'London District · West End & Mayfair',
    summary:
      'Immaculate presentation for luxury retail flagships, private equity offices, embassies, galleries, and boutique headquarters across W1 and WC2.',
    lead: 'Discreet, detail-obsessed teams trained in fine architectural finishes—marble, brass, bespoke joinery, and high-visibility retail glazing.',
    heroImage: {
      src: '/assets/img_66b6f9d9.webp',
      alt: 'Luxury West End retail and boutique office space in Mayfair',
    },
    localTeamCount: '75+ West End operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Mayfair & Bond Street (W1K, W1S)',
      'Soho & Carnaby (W1F, W1D)',
      'Marylebone & Fitzrovia (W1U, W1T)',
      'St James’s & Piccadilly (SW1Y, W1J)',
      'Covent Garden & Strand (WC2)',
      'Oxford Street & Regent Street',
    ],
    localHighlights: [
      {
        title: 'Luxury Retail & Flagship Ready',
        description:
          'Pre-opening daily care for Bond Street, Regent Street, and Soho boutiques—spotless glass, mirrors, and stone.',
      },
      {
        title: 'Boutique Private Equity & Family Offices',
        description:
          'Vetted, discreet operatives trusted inside heritage Georgian townhouses and discrete Mayfair reception suites.',
      },
      {
        title: 'Fine Stone & Joinery Care',
        description:
          'Non-abrasive, pH-neutral products protecting marble lobbies, parquet flooring, and bespoke brass fixtures.',
      },
      {
        title: 'Front-of-House & Wellbeing Integration',
        description:
          'Pair pristine housekeeping with reception concierge hosts and weekly fresh fruit or washroom luxuries.',
      },
    ],
    popularServiceSlugs: [
      'commercial-cleaning-london',
      'office-cleaning-london',
      'window-cleaning-london',
      'london-reception-security-services',
    ],
    sectors: [
      'Luxury Retail & Fashion',
      'Private Equity & Hedge Funds',
      'Media & Film Post-Production',
      'Embassies & Heritage',
      'Private Clinics & Aesthetics',
      'Galleries & Showrooms',
    ],
    faqs: [
      {
        question: 'Can you clean Mayfair retail stores early before 09:00 opening?',
        answer:
          'Yes. Our West End morning teams complete shopfloors, fitting rooms, mirrors, and external shopfronts well ahead of trading hours.',
      },
      {
        question: 'Do you use safe products on natural marble, limestone, and hardwood?',
        answer:
          'Yes. Every site specification matches chemical pH to your exact stone, timber, and upholstery finishes.',
      },
      {
        question: 'Are teams vetted for private client and embassy environments?',
        answer:
          'Yes — we provide enhanced DBS screening, confidentiality agreements, and consistent named operatives.',
      },
    ],
    nearbySlugs: ['holborn', 'south-london', 'city-of-london'],
    metaTitle: 'Office & Luxury Retail Cleaning West End & Mayfair | Dazzle',
    metaDescription:
      'Discreet commercial, office, and luxury retail cleaning across Mayfair, Soho, Marylebone, and Covent Garden (W1 & WC2).',
  },
  {
    slug: 'canary-wharf',
    name: 'Canary Wharf & Docklands',
    regionLabel: 'East London · Financial District',
    postcodes: 'E14 · Canary Wharf, Isle of Dogs & Greenwich Peninsula',
    kind: 'london-district',
    area: 'canary',
    heroEyebrow: 'London District · Canary Wharf E14',
    summary:
      'Large-scale corporate office cleaning, daytime porter cover, and multi-floor estate management for Canary Wharf and Docklands commercial towers.',
    lead: 'Engineered for high-density corporate floors in E14—combining multi-person evening crews, daytime janitorial porters, and live dashboard governance.',
    heroImage: {
      src: '/assets/london-corporate-office-cleaning.webp',
      alt: 'High-density corporate office floor in Canary Wharf E14',
    },
    localTeamCount: '55+ Docklands operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Canada Square & Cabot Square',
      'Bank Street & Churchill Place',
      'South Quay & Marsh Wall',
      'Wood Wharf Mixed-Use Estate',
      'Crossharbour & Isle of Dogs',
      'North Greenwich Peninsula',
    ],
    localHighlights: [
      {
        title: 'Multi-Floor Scale & Speed',
        description:
          'Coordinated 4-to-12-person evening cleaning teams led by an on-site supervisor for large corporate footprints.',
      },
      {
        title: 'Daytime Janitorial & Kitchen Porters',
        description:
          'Continuous daytime support managing high-volume coffee points, shower suites, and client conference floors.',
      },
      {
        title: 'Estate & Landlord Alignment',
        description:
          'Experienced working alongside Canary Wharf Group loading bay, security, and segregated waste rules.',
      },
      {
        title: 'Automated Washroom & Consumables',
        description:
          'Zero-stockout replenishment of executive washrooms, end-of-trip cyclist showers, and kitchen supplies.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'washroom-services-london',
      'office-carpet-cleaning-london',
    ],
    sectors: [
      'Global Banking & FinTech',
      'Corporate HQs',
      'Energy & Engineering',
      'Legal & Consulting',
      'Co-Working & Flex Offices',
      'Managed Residential Towers',
    ],
    faqs: [
      {
        question: 'Can you staff multi-floor corporate offices in Canary Wharf?',
        answer:
          'Yes. We deploy supervised multi-operative teams tailored to 10,000–50,000+ sq ft floors across Canada Square, Bank Street, and Wood Wharf.',
      },
      {
        question: 'Do you cover end-of-trip cyclist showers and locker rooms?',
        answer:
          'Yes — deep sanitisation of showers, changing suites, drying rooms, and automated towel/soap restocking are included.',
      },
      {
        question: 'How do you track attendance across large E14 cleaning teams?',
        answer:
          'Every team member checks in and out via GPS on our proprietary app, with floor-by-floor sign-offs visible in your live client dashboard.',
      },
    ],
    nearbySlugs: ['stratford', 'city-of-london', 'south-london'],
    metaTitle: 'Office & Corporate Cleaning Canary Wharf E14 | Dazzle',
    metaDescription:
      'Scalable corporate office cleaning, daytime porters, and washroom management across Canary Wharf, Wood Wharf, and Docklands (E14).',
  },
  {
    slug: 'south-london',
    name: 'South London & Victoria',
    regionLabel: 'South Bank & Westminster · SE1 & SW1',
    postcodes: 'SE1, SW1 · London Bridge, Waterloo, Victoria & Nine Elms',
    kind: 'london-district',
    area: 'south',
    heroEyebrow: 'London District · SE1 & SW1',
    summary:
      'Dedicated office, communal block, and commercial cleaning across London Bridge, Bermondsey, Waterloo, Southwark, Victoria, and Nine Elms.',
    lead: 'Serving the fast-transforming South Bank and Victoria commercial corridors with reliable Real Living Wage crews, communal estate care, and sustainable operations.',
    heroImage: {
      src: '/assets/img_06b49aa2.webp',
      alt: 'Modern South London and Victoria commercial office building',
    },
    localTeamCount: '60+ South & SW1 operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'London Bridge & More London (SE1)',
      'Victoria & Nova Estate (SW1E)',
      'Waterloo & Southbank (SE1)',
      'Bermondsey & Borough (SE1)',
      'Vauxhall & Nine Elms (SW8)',
      'Battersea Power Station',
    ],
    localHighlights: [
      {
        title: 'Commercial & Communal Coverage',
        description:
          'Supporting both corporate office tenants and managing agents running mixed-use Southwark and Battersea developments.',
      },
      {
        title: 'Zero-Emission Supply Runs',
        description:
          '100% electric London vans servicing SE1 and SW1 sites across Congestion Charge and ULEZ zones cleanly.',
      },
      {
        title: 'Wellbeing & Hospitality Focus',
        description:
          'Keep busy creative studios, food-brand offices, and healthcare clinics sparkling from reception to breakout.',
      },
      {
        title: 'Reactive Handy Person Support',
        description:
          'Add scheduled maintenance visits to clear minor building snags alongside your cleaning contract.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'communal-block-cleaning',
      'commercial-cleaning-london',
      'handy-person-service',
    ],
    sectors: [
      'Corporate & Public Sector',
      'Managing Agents & Estates',
      'Creative & Consumer Brands',
      'Healthcare & Medical',
      'Retail & Hospitality',
      'Co-Working & Studios',
    ],
    faqs: [
      {
        question: 'Do you cover both Victoria SW1 and London Bridge SE1?',
        answer:
          'Yes. Our South London & Victoria teams operate daily across SE1, SW1, Vauxhall, Nine Elms, and Battersea.',
      },
      {
        question: 'Can you clean shared commercial building lobbies as well as individual office suites?',
        answer:
          'Yes — we serve both managing agents for communal lobbies/stairwells and individual business tenants on dedicated office floors.',
      },
      {
        question: 'Do you offer eco-friendly cleaning products in South London?',
        answer:
          'Yes, all Dazzle sites use biodegradable, EU Ecolabel formulas and carbon-offset operations as standard.',
      },
    ],
    nearbySlugs: ['west-end', 'city-of-london', 'canary-wharf'],
    metaTitle: 'Office & Commercial Cleaning South London & Victoria (SE1/SW1)',
    metaDescription:
      'Reliable office, commercial, and communal block cleaning across London Bridge, Southwark, Waterloo, Victoria, and Nine Elms.',
  },
  {
    slug: 'holborn',
    name: 'Holborn & Midtown',
    regionLabel: 'Central London · WC1 & WC2',
    postcodes: 'WC1, WC2 · Holborn, Bloomsbury, Chancery Lane & Lincoln’s Inn',
    kind: 'london-district',
    area: 'holborn',
    heroEyebrow: 'London District · Holborn & Midtown',
    summary:
      'Confidential, checklist-verified office cleaning tailored to law firms, barristers’ chambers, publishers, and professional consultancies across WC1 and WC2.',
    lead: 'Combining GDPR-aligned clean-desk confidentiality, DBS-checked staff, and quiet evening or morning shifts for Midtown’s legal and academic quarter.',
    heroImage: {
      src: '/assets/img_52c4f188.webp',
      alt: 'Professional Midtown law firm office in Holborn',
    },
    localTeamCount: '45+ Midtown operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Chancery Lane & Lincoln’s Inn',
      'High Holborn & Kingsway',
      'Bloomsbury & Russell Square',
      'Farringdon & Mid-Town',
      'Temple & Fleet Street Fringe',
      'Gray’s Inn Road',
    ],
    localHighlights: [
      {
        title: 'Legal & Chambers Confidentiality',
        description:
          'Teams trained never to disturb active legal bundles, paired with confidential shredding console coordination.',
      },
      {
        title: 'Heritage & Modern Chambers',
        description:
          'Gentle specialist care for period panelling and libraries as well as contemporary glass client suites.',
      },
      {
        title: 'Boardroom & Seminar Readiness',
        description:
          'Immaculate presentation for client mediations, partner briefings, and daytime catering clearances.',
      },
      {
        title: 'Consistent Named Teams',
        description:
          'Real Living Wage retention means familiar faces your reception and security staff know by name.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daily-office-cleaning-london',
      'office-carpet-cleaning-london',
      'waste-management-solutions-london',
    ],
    sectors: [
      'Law Firms & Chambers',
      'Publishing & Media',
      'Academic & Institutions',
      'Patent & IP Practices',
      'Accountancy & Advisory',
      'Professional Associations',
    ],
    faqs: [
      {
        question: 'Are your Holborn cleaners trained in legal clean-desk confidentiality?',
        answer:
          'Yes. All Midtown operatives follow strict non-disturbance rules for papers and whiteboards, backed by GDPR-aligned policies and DBS vetting.',
      },
      {
        question: 'Can you care for both period chambers and modern Grade-A offices?',
        answer:
          'Yes — we adapt equipment and pH-neutral products for heritage timber, stone staircases, and modern acoustic glass.',
      },
      {
        question: 'Can you integrate confidential paper shredding and recycling consoles?',
        answer:
          'Yes, our waste management service coordinates securely with your office recycling and confidential waste streams.',
      },
    ],
    nearbySlugs: ['city-of-london', 'west-end', 'kings-cross'],
    metaTitle: 'Office Cleaning Holborn & Midtown (WC1/WC2) | Law & Corporate',
    metaDescription:
      'Confidential, DBS-vetted office cleaning for law firms, chambers, and corporate offices across Holborn, Chancery Lane, and Bloomsbury.',
  },
  {
    slug: 'kings-cross',
    name: "King's Cross & Euston",
    regionLabel: 'North Central London · N1C & NW1',
    postcodes: 'N1C, NW1, WC1X · Knowledge Quarter & St Pancras',
    kind: 'london-district',
    area: 'kingscross',
    heroEyebrow: "London District · King's Cross Knowledge Quarter",
    summary:
      "Sustainability-first commercial cleaning and daytime porters for corporate HQs, life-science labs, tech campuses, and co-working hubs in N1C and NW1.",
    lead: "Built for King's Cross’s modern net-zero buildings—combining 100% EV logistics, Real Living Wage teams, and live digital audit transparency.",
    heroImage: {
      src: '/assets/img_6af07208.webp',
      alt: "Modern tech and corporate campus in King's Cross London",
    },
    localTeamCount: '40+ N1C & NW1 operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'Pancras Square & Granary Square (N1C)',
      'Coal Drops Yard Commercial',
      'Euston Road & Regent’s Place (NW1)',
      'St Pancras International Corridor',
      'Camden & Mornington Crescent',
      'Caledonian Road & Pentonville',
    ],
    localHighlights: [
      {
        title: 'Aligned With Net-Zero Estates',
        description:
          'Eco-certified chemicals, Ecologi carbon offsetting, and 100% EV fleet supporting BREEAM-certified N1C buildings.',
      },
      {
        title: 'Tech & Life-Science Workplaces',
        description:
          'High-frequency touchpoint sanitisation and HEPA filtration protecting indoor air quality in busy campuses.',
      },
      {
        title: 'Daytime Porters & Wellbeing',
        description:
          'Keep active kitchens, collaboration hubs, and podcast/meeting rooms immaculate all day long.',
      },
      {
        title: 'Live Client Dashboard',
        description:
          'Track nightly shift check-ins, audit trends, and consumables par levels from a single portal.',
      },
    ],
    popularServiceSlugs: [
      'office-cleaning-london',
      'daytime-office-cleaning-janitorial-services-london',
      'office-wellbeing-solutions-london',
      'window-cleaning-london',
    ],
    sectors: [
      'Technology & AI Campuses',
      'Life Sciences & Biotech',
      'Publishing & Creative',
      'Co-Working & Flex Space',
      'Corporate HQs',
      'Higher Education',
    ],
    faqs: [
      {
        question: "Do your operations align with King's Cross estate sustainability rules?",
        answer:
          'Yes. Our 100% EV London fleet, biodegradable EU Ecolabel formulas, and zero-to-landfill waste segregation support strict N1C ESG benchmarks.',
      },
      {
        question: 'Can you provide daytime porters for high-attendance tech campuses?',
        answer:
          'Yes — we supply uniformed daytime porters managing coffee stations, meeting turnovers, and continuous washroom checks.',
      },
      {
        question: 'Do you cover Euston Road and Regent’s Place in NW1 as well?',
        answer:
          'Yes. Our local supervisors cover N1C, Euston Road, Regent’s Place, Warren Street, and Camden.',
      },
    ],
    nearbySlugs: ['holborn', 'shoreditch', 'west-end'],
    metaTitle: "Office Cleaning King's Cross & Euston (N1C/NW1) | Dazzle",
    metaDescription:
      "Sustainable office cleaning, daytime porters, and wellbeing services for tech campuses and corporate HQs in King's Cross and Euston.",
  },
  {
    slug: 'stratford',
    name: 'Stratford & East London',
    regionLabel: 'East London · Olympic Park & E15/E20',
    postcodes: 'E15, E20, E3 · Stratford, Here East & Hackney Wick',
    kind: 'london-district',
    area: 'stratford',
    heroEyebrow: 'London District · Stratford & E20',
    summary:
      'Modern commercial, educational, retail, and office cleaning across Stratford International Quarter, Here East, Westfield, and Hackney Wick.',
    lead: 'Supporting East London’s growing innovation, campus, and commercial district with scalable teams, daytime cover, and fast 7-day mobilisation.',
    heroImage: {
      src: '/assets/img_ace02cdc.webp',
      alt: 'Modern East London workspace in Stratford E20',
    },
    localTeamCount: '35+ East London operatives',
    responseTime: '30-min quote response',
    mobilisation: '7 working days or less',
    keyAreas: [
      'International Quarter London (E20)',
      'Queen Elizabeth Olympic Park & Here East',
      'Stratford High Street & Town Centre (E15)',
      'Hackney Wick Studios (E9)',
      'Bow & Bromley-by-Bow (E3)',
      'Royal Docks & Excel Corridor',
    ],
    localHighlights: [
      {
        title: 'Innovation & Campus Ready',
        description:
          'Flexible daily and daytime cleaning across IQL, Here East tech studios, and East Bank cultural/university spaces.',
      },
      {
        title: 'Education & DBS-Vetted Staff',
        description:
          'Enhanced DBS-screened teams safeguarding schools, university campuses, and community venues.',
      },
      {
        title: 'Retail, Leisure & Block Care',
        description:
          'From commercial gyms and retail units to residential/commercial communal blocks across E15 and E20.',
      },
      {
        title: 'Transparent Fixed Pricing',
        description:
          'Itemised monthly proposals with zero hidden call-out fees and a 90-Day Performance Guarantee.',
      },
    ],
    popularServiceSlugs: [
      'commercial-cleaning-london',
      'office-cleaning-london',
      'communal-block-cleaning',
      'washroom-services-london',
    ],
    sectors: [
      'Tech & Innovation Hubs',
      'Higher Education & Schools',
      'Retail & Leisure',
      'Managing Agents & Blocks',
      'Broadcast & Media',
      'Public Sector Offices',
    ],
    faqs: [
      {
        question: 'Do you cover Here East and International Quarter London (IQL)?',
        answer:
          'Yes. Our East London teams service E15, E20, Here East, Stratford town centre, Hackney Wick, and surrounding commercial estates.',
      },
      {
        question: 'Can you clean university, training, or school premises in Stratford?',
        answer:
          'Yes — we provide enhanced DBS-vetted operatives, low-VOC products, and SafeContractor Gold-certified H&S documentation.',
      },
      {
        question: 'Can you bundle consumables and waste segregation for Stratford offices?',
        answer:
          'Yes. We supply automated washroom consumables and multi-stream recycling support on one consolidated monthly invoice.',
      },
    ],
    nearbySlugs: ['canary-wharf', 'shoreditch', 'city-of-london'],
    metaTitle: 'Commercial & Office Cleaning Stratford & East London (E15/E20)',
    metaDescription:
      'Accredited office, campus, retail, and communal cleaning across Stratford, IQL, Here East, and East London.',
  },
];

export function getLocationBySlug(slug: string): LocationEntry | undefined {
  return LOCATIONS_CATALOG.find((location) => location.slug === slug);
}

export function getRelatedLocations(slug: string): LocationEntry[] {
  const current = getLocationBySlug(slug);
  if (!current) {
    return LOCATIONS_CATALOG.slice(0, 3);
  }
  const resolved = current.nearbySlugs
    .map((relSlug) => getLocationBySlug(relSlug))
    .filter((item): item is LocationEntry => Boolean(item && item.slug !== slug));

  if (resolved.length >= 3) {
    return resolved.slice(0, 3);
  }

  const fallback = LOCATIONS_CATALOG.filter(
    (item) => item.slug !== slug && !resolved.some((r) => r.slug === item.slug)
  );
  return [...resolved, ...fallback].slice(0, 3);
}

export const LOCATIONS_OVERVIEW_DATA: LocationsOverviewData = {
  hero: {
    eyebrow: 'London HQ & UK Regional Hubs',
    title: 'Commercial Cleaning Across London & UK Hubs',
    lead: 'Headquartered in Shoreditch EC2A with dedicated local supervisors across every major London commercial district — plus regional hubs in Manchester, Leeds, and Birmingham.',
    primaryCta: { label: 'Request a Site Survey', href: '/contactus/' },
    secondaryCta: { label: 'Explore Services', href: '/services' },
    trustPills: [
      'London HQ · Est. 2011',
      '4 UK Regional Hubs',
      '8 Central London Districts',
      '100% EV London Fleet',
    ],
  },
  ukHubsSection: {
    eyebrow: 'National Footprint',
    title: 'UK Regional Hubs',
    description:
      'Consistent Real Living Wage standards, SafeContractor Gold governance, and one live client dashboard across our four core UK cities.',
  },
  londonDistrictsSection: {
    eyebrow: 'Where We Work in London',
    title: 'Dedicated London Commercial Districts',
    description:
      'Local teams, area supervisors, and electric supply vans dedicated to every key London business postcode.',
  },
  multiSiteBanner: {
    eyebrow: 'Multi-Site Estates',
    title: 'Operating offices across multiple postcodes or UK cities?',
    description:
      'Consolidate your entire workplace estate under one contract, one named account director, and standardised digital quality audits.',
    highlights: [
      'Single contract & consolidated monthly invoicing',
      'Identical SLAs across London, Manchester, Leeds & Birmingham',
      'Live GPS check-in & audit dashboard for every site',
      'Mobilisation in 7 working days or less',
    ],
    primaryCta: { label: 'Office Cleaning London', href: '/services/office-cleaning-london' },
    secondaryCta: { label: 'Contact Our Team', href: '/contactus/' },
  },
};

export const LONDON_AREA_REGIONS: LondonAreaRegion[] = [
  { id: 'all', label: 'All Areas', count: 49 },
  { id: 'city', label: 'City of London', count: 15 },
  { id: 'central', label: 'Central / West End', count: 9 },
  { id: 'west', label: 'West London', count: 6 },
  { id: 'north', label: 'North London', count: 4 },
  { id: 'east', label: 'East London', count: 7 },
  { id: 'south', label: 'South London', count: 8 },
];

type LondonAreaSeed = {
  slug: string;
  name: string;
  regionId: LondonAreaItem['regionId'];
  regionLabel: string;
  postcodeHint: string;
  parentDistrictSlug: string;
};

const LONDON_AREA_SEEDS: LondonAreaSeed[] = [
  // City of London (15)
  { slug: 'city-of-london', name: 'City of London', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2 · EC3 · EC4', parentDistrictSlug: 'city-of-london' },
  { slug: 'barbican', name: 'Barbican', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2Y · EC1', parentDistrictSlug: 'city-of-london' },
  { slug: 'liverpool-street', name: 'Liverpool Street', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2M · EC2A', parentDistrictSlug: 'city-of-london' },
  { slug: 'old-street', name: 'Old Street', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC1V · EC2A', parentDistrictSlug: 'shoreditch' },
  { slug: 'moorgate', name: 'Moorgate', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2M · EC2Y', parentDistrictSlug: 'city-of-london' },
  { slug: 'cannon-street', name: 'Cannon Street', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC4N · EC4R', parentDistrictSlug: 'city-of-london' },
  { slug: 'fenchurch-street', name: 'Fenchurch Street', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC3M · EC3N', parentDistrictSlug: 'city-of-london' },
  { slug: 'bishopsgate', name: 'Bishopsgate', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2N · EC2M', parentDistrictSlug: 'city-of-london' },
  { slug: 'monument', name: 'Monument', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC3R · EC4R', parentDistrictSlug: 'city-of-london' },
  { slug: 'bank-station', name: 'Bank', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2V · EC3V', parentDistrictSlug: 'city-of-london' },
  { slug: 'st-pauls', name: "St Paul's", regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC4M · EC4V', parentDistrictSlug: 'city-of-london' },
  { slug: 'blackfriars', name: 'Blackfriars', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC4V · EC4Y', parentDistrictSlug: 'city-of-london' },
  { slug: 'farringdon', name: 'Farringdon', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC1M · EC1R', parentDistrictSlug: 'holborn' },
  { slug: 'clerkenwell', name: 'Clerkenwell', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC1R · EC1V', parentDistrictSlug: 'shoreditch' },
  { slug: 'finsbury', name: 'Finsbury', regionId: 'city', regionLabel: 'City of London', postcodeHint: 'EC2A · EC1Y', parentDistrictSlug: 'city-of-london' },

  // Central / West End (9)
  { slug: 'west-end', name: 'West End', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'W1 · WC2', parentDistrictSlug: 'west-end' },
  { slug: 'soho', name: 'Soho', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'W1F · W1D', parentDistrictSlug: 'west-end' },
  { slug: 'covent-garden', name: 'Covent Garden', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'WC2E · WC2H', parentDistrictSlug: 'west-end' },
  { slug: 'the-strand', name: 'The Strand', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'WC2R · WC2N', parentDistrictSlug: 'west-end' },
  { slug: 'bloomsbury', name: 'Bloomsbury', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'WC1A · WC1B', parentDistrictSlug: 'holborn' },
  { slug: 'holborn', name: 'Holborn', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'WC1V · WC2A', parentDistrictSlug: 'holborn' },
  { slug: 'regent-street', name: 'Regent Street', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'W1B · W1S', parentDistrictSlug: 'west-end' },
  { slug: 'bond-street', name: 'Bond Street', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'W1S · W1K', parentDistrictSlug: 'west-end' },
  { slug: 'piccadilly-circus', name: 'Piccadilly Circus', regionId: 'central', regionLabel: 'Central / West End', postcodeHint: 'W1J · SW1Y', parentDistrictSlug: 'west-end' },

  // West London (6)
  { slug: 'west-london', name: 'West London', regionId: 'west', regionLabel: 'West London', postcodeHint: 'W1 · SW1 · W2', parentDistrictSlug: 'west-end' },
  { slug: 'mayfair', name: 'Mayfair', regionId: 'west', regionLabel: 'West London', postcodeHint: 'W1K · W1J', parentDistrictSlug: 'west-end' },
  { slug: 'marylebone', name: 'Marylebone', regionId: 'west', regionLabel: 'West London', postcodeHint: 'W1U · W1G', parentDistrictSlug: 'west-end' },
  { slug: 'belgravia', name: 'Belgravia', regionId: 'west', regionLabel: 'West London', postcodeHint: 'SW1X · SW1W', parentDistrictSlug: 'south-london' },
  { slug: 'pimlico', name: 'Pimlico', regionId: 'west', regionLabel: 'West London', postcodeHint: 'SW1V · SW1P', parentDistrictSlug: 'south-london' },
  { slug: 'westminster', name: 'Westminster', regionId: 'west', regionLabel: 'West London', postcodeHint: 'SW1A · SW1H', parentDistrictSlug: 'south-london' },

  // North London (4)
  { slug: 'north-london', name: 'North London', regionId: 'north', regionLabel: 'North London', postcodeHint: 'N1 · NW1 · N1C', parentDistrictSlug: 'kings-cross' },
  { slug: 'camden', name: 'Camden', regionId: 'north', regionLabel: 'North London', postcodeHint: 'NW1 · NW5', parentDistrictSlug: 'kings-cross' },
  { slug: 'angel', name: 'Angel', regionId: 'north', regionLabel: 'North London', postcodeHint: 'N1 · EC1V', parentDistrictSlug: 'kings-cross' },
  { slug: 'kings-cross-euston', name: "King's Cross & Euston", regionId: 'north', regionLabel: 'North London', postcodeHint: 'N1C · NW1', parentDistrictSlug: 'kings-cross' },

  // East London (7)
  { slug: 'east-london', name: 'East London', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E1 · E14 · E20', parentDistrictSlug: 'stratford' },
  { slug: 'shoreditch', name: 'Shoreditch', regionId: 'east', regionLabel: 'East London', postcodeHint: 'EC2A · E1', parentDistrictSlug: 'shoreditch' },
  { slug: 'bethnal-green', name: 'Bethnal Green', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E2 · E1', parentDistrictSlug: 'shoreditch' },
  { slug: 'whitechapel', name: 'Whitechapel', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E1 · E1W', parentDistrictSlug: 'shoreditch' },
  { slug: 'hackney', name: 'Hackney', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E8 · E9 · E5', parentDistrictSlug: 'shoreditch' },
  { slug: 'canary-wharf', name: 'Canary Wharf', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E14 · Wood Wharf', parentDistrictSlug: 'canary-wharf' },
  { slug: 'stratford-olympic-park', name: 'Stratford & Olympic Park', regionId: 'east', regionLabel: 'East London', postcodeHint: 'E15 · E20', parentDistrictSlug: 'stratford' },

  // South London (8)
  { slug: 'south-london', name: 'South London', regionId: 'south', regionLabel: 'South London', postcodeHint: 'SE1 · SW1 · South', parentDistrictSlug: 'south-london' },
  { slug: 'southwark', name: 'Southwark', regionId: 'south', regionLabel: 'South London', postcodeHint: 'SE1 · SE1P', parentDistrictSlug: 'south-london' },
  { slug: 'vauxhall-nine-elms', name: 'Vauxhall & Nine Elms', regionId: 'south', regionLabel: 'South London', postcodeHint: 'SW8 · SE11', parentDistrictSlug: 'south-london' },
  { slug: 'london-bridge-bermondsey', name: 'London Bridge & Bermondsey', regionId: 'south', regionLabel: 'South London', postcodeHint: 'SE1 · SE16', parentDistrictSlug: 'south-london' },
  { slug: 'croydon', name: 'Croydon', regionId: 'south', regionLabel: 'South London', postcodeHint: 'CR0 · CR9', parentDistrictSlug: 'london' },
  { slug: 'brighton', name: 'Brighton', regionId: 'south', regionLabel: 'South London', postcodeHint: 'BN1 · BN2', parentDistrictSlug: 'london' },
  { slug: 'bromley', name: 'Bromley', regionId: 'south', regionLabel: 'South London', postcodeHint: 'BR1 · BR2', parentDistrictSlug: 'london' },
  { slug: 'crawley-gatwick', name: 'Crawley Gatwick', regionId: 'south', regionLabel: 'South London', postcodeHint: 'RH10 · RH6', parentDistrictSlug: 'london' },
];

export const LONDON_AREAS_DIRECTORY: LondonAreaItem[] = LONDON_AREA_SEEDS.map((seed) => ({
  ...seed,
  href: `/locations/london/${seed.slug}/`,
  quoteHref: `/contactus/?location=${seed.parentDistrictSlug}&area=${seed.slug}`,
}));

export const LONDON_KEY_AREA_HREFS: Record<string, string> = {
  'City of London (EC2–EC4)': '/locations/london/city-of-london/',
  'Shoreditch & Old Street (EC2A)': '/locations/london/shoreditch/',
  'West End & Mayfair (W1, WC2)': '/locations/london/west-end/',
  'Canary Wharf (E14)': '/locations/london/canary-wharf/',
  'Holborn & Midtown (WC1)': '/locations/london/holborn/',
  "King's Cross (N1C, NW1)": '/locations/london/kings-cross-euston/',
  'South London & Victoria (SE1, SW1)': '/locations/london/south-london/',
  'Stratford & East London (E15, E20)': '/locations/london/stratford-olympic-park/',
};

/** Preferred live-site URL for a catalog location; flat district paths remain redirect aliases. */
export function getLocationHref(slug: string): string {
  const location = getLocationBySlug(slug);
  if (location?.kind === 'london-district') {
    const area = LONDON_AREAS_DIRECTORY.find((item) => item.slug === slug)
      ?? LONDON_AREAS_DIRECTORY.find((item) => item.parentDistrictSlug === slug && ['kings-cross-euston', 'stratford-olympic-park'].includes(item.slug));
    if (area) return area.href;
  }
  return `/locations/${slug}/`;
}
