import type {
  BlogAuthor,
  BlogCategory,
  BlogCategorySlug,
  BlogPost,
  BlogTag,
} from '@/types/blog';

export const POSTS_PER_PAGE = 6;

export const BLOG_CATEGORIES: BlogCategory[] = [
  {
    slug: 'office-cleaning',
    label: 'Office Cleaning',
    description:
      'Practical scheduling, daytime porterage, washroom hygiene, and operational playbooks for London workplaces.',
  },
  {
    slug: 'costs-procurement',
    label: 'Costs & Procurement',
    description:
      'Transparent London pricing benchmarks, contract mobilisation checklists, and multi-site audit frameworks.',
  },
  {
    slug: 'esg-wellbeing',
    label: 'ESG & Wellbeing',
    description:
      'Real Living Wage standards, low-VOC sustainable supplies, EV logistics, and healthier workplace environments.',
  },
  {
    slug: 'sector-guides',
    label: 'Sector Guides',
    description:
      'Tailored cleaning protocols for luxury retail, legal chambers, financial towers, and high-traffic commercial estates.',
  },
];

export const BLOG_TAGS: BlogTag[] = [
  { slug: 'london-offices', label: 'London Offices' },
  { slug: 'pricing-budgets', label: 'Pricing & Budgets' },
  { slug: 'hygiene-compliance', label: 'Hygiene & Compliance' },
  { slug: 'esg-sustainability', label: 'ESG & Sustainability' },
  { slug: 'workplace-wellbeing', label: 'Workplace Wellbeing' },
  { slug: 'daytime-porters', label: 'Daytime Porters' },
  { slug: 'audit-standards', label: 'Audit Standards' },
  { slug: 'retail-legal', label: 'Retail & Legal' },
];

const AUTHORS: Record<'elena' | 'marcus' | 'priya', BlogAuthor> = {
  elena: {
    name: 'Elena Vance',
    role: 'Head of Workplace Standards & ESG',
    bio: 'Leads Dazzle’s SafeContractor Gold governance, Real Living Wage programmes, and low-VOC chemical transition across 500+ London client sites.',
    avatarSrc: '/assets/img_f6adba87.webp',
  },
  marcus: {
    name: 'Marcus Reid',
    role: 'Operations Director, Greater London',
    bio: 'Oversees London mobilisation, GPS attendance audits, and multi-site supervisor teams across the City, Shoreditch, Canary Wharf, and the West End.',
    avatarSrc: '/assets/img_48416308.webp',
  },
  priya: {
    name: 'Priya Nair',
    role: 'Commercial & Procurement Lead',
    bio: 'Advises London facilities managers on transparent contract scoping, daytime vs out-of-hours resourcing, and SLA-backed cost optimisation.',
    avatarSrc: '/assets/img_48067c86.webp',
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'retail-cleaning-welcoming-professional-store',
    title: 'Retail Cleaning: How to Maintain a Clean, Welcoming and Professional Store',
    shortTitle: 'Retail Cleaning Store Guide',
    excerpt:
      'A clean retail environment is essential for creating a positive customer experience. Retail cleaning helps businesses maintain attractive premises, protect their products, and support staff wellbeing.',
    category: 'sector-guides',
    categoryLabel: 'Sector Guides',
    tags: ['retail-legal', 'hygiene-compliance', 'daytime-porters'],
    publishedAt: '2026-12-02',
    dateDisplay: 'December 2, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.elena,
    heroImage: {
      src: '/assets/img_e88a280c.webp',
      alt: 'Retail Cleaning',
    },
    keyTakeaways: [
      'Pre-opening window, entrance threshold, and display glass resets protect first impressions before trading begins.',
      'High-touch fitting rooms, POS counters, and customer washrooms require scheduled mid-day touchpoints on peak days.',
      'Non-abrasive, low-fragrance products prevent residue on luxury stone, brass, timber, and delicate merchandise.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'first-impressions-on-the-shop-floor',
        heading: 'Why shop-floor presentation directly drives retail dwell time',
        body: [
          'On London high streets from Regent Street and Bond Street to Covent Garden and Westfield Stratford, shoppers make an unconscious judgement about store quality within seconds of crossing the threshold. Smudged entrance glass, scuffed stone floors, or dusty display plinths undermine even the strongest visual merchandising.',
          'Unlike standard corporate offices, retail spaces balance constant street-level footfall with fragile fixtures, mirrored fitting rooms, and stockrooms that double as rapid fulfilment hubs. A generic cleaning routine quickly falls short when rain, street grit, and high weekend footfall peak simultaneously.',
        ],
      },
      {
        type: 'list',
        id: 'key-retail-zones-to-prioritise',
        heading: 'Five high-impact retail zones to schedule daily',
        intro:
          'Separating front-of-house sparkle duties from back-of-house hygiene ensures every trading hour opens cleanly:',
        items: [
          {
            title: 'Entrance glazing & threshold matting',
            text: 'Fingerprint removal on push plates, brass handles, and full-height glass panes paired with wet-vac extraction on recessed barrier mats.',
          },
          {
            title: 'Display tables, rails & lighting tracks',
            text: 'Microfibre dry-dusting around merchandise and acrylic risers using lint-free cloths that leave zero static or chemical mist on stock.',
          },
          {
            title: 'Fitting rooms & customer seating',
            text: 'Mirrors, upholstered benches, hooks, and floor corners cleared of pins, tags, and dust bunnies between morning and afternoon waves.',
          },
          {
            title: 'Point-of-sale counters & card terminals',
            text: 'Alcohol-safe sanitising wipes around screens, tills, and wrapping stations so staff handovers remain hygienic without damaging coatings.',
          },
          {
            title: 'Stockrooms & staff welfare areas',
            text: 'Clear fire exits, flattened cardboard baling bays, and sanitised staff tea points that support morale across long retail shifts.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'retail-porterage-callout',
        eyebrow: 'Flagship Support',
        title: 'Need discreet pre-opening or mid-day retail cover?',
        body: 'Dazzle supplies DBS-vetted, uniformed retail teams across West End, City, and destination shopping centres with £10M Public & Staff Liability cover.',
        ctaLabel: 'Request a retail quote',
        ctaHref: '/contact?service=commercial-cleaning-london',
      },
      {
        type: 'checklist',
        id: 'pre-opening-retail-checklist',
        heading: 'Pre-opening 30-minute store readiness checklist',
        items: [
          'Buff entrance glass inside and out to eye level and polish push plates.',
          'Damp-mop or auto-scrub stone and hardwood walkways using neutral pH cleaner.',
          'Inspect fitting room mirrors, benches, and curtain tracks for marks or debris.',
          'Restock staff washroom soap, paper towels, and sanitiser dispensers.',
          'Confirm stockroom aisles and waste holding bays are clear prior to deliveries.',
        ],
      },
    ],
    relatedSlugs: [
      'high-traffic-floor-glass-partition-care-london',
      'daytime-porters-vs-out-of-hours-office-cleaning',
      'washroom-hygiene-consumables-compliance-uk',
    ],
    metaTitle: 'Retail Cleaning Guide for London Stores | Dazzle London',
    metaDescription:
      'Learn how London retailers maintain spotless entrance glazing, fitting rooms, stone floors, and staff welfare spaces with structured pre-opening and daytime cleaning.',
  },
  {
    slug: 'how-often-should-office-be-cleaned-london-guide',
    title: 'How Often Should an Office Be Cleaned? A London Guide',
    shortTitle: 'Office Cleaning Frequency Guide',
    excerpt:
      'Ask ten facilities managers how often their office should be cleaned and you’ll get ten different replies. The honest answer is it is contingent upon your footfall and occupancy.',
    category: 'office-cleaning',
    categoryLabel: 'Office Cleaning',
    tags: ['london-offices', 'hygiene-compliance', 'audit-standards'],
    publishedAt: '2026-11-03',
    dateDisplay: 'November 3, 2026',
    readTimeMinutes: 7,
    author: AUTHORS.marcus,
    heroImage: {
      src: '/assets/img_b5305c4d.webp',
      alt: 'How Often Should an Office Be Cleaned',
    },
    keyTakeaways: [
      'Hybrid London offices running Tuesday–Thursday peaks benefit from weighted schedules rather than flat 5-day staffing.',
      'Kitchens, washrooms, and hot-desking zones still need daily sanitisation even at 40–60% occupancy.',
      'Monthly digital audit scores let facilities teams adjust visit frequency based on evidence rather than guesswork.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'hybrid-attendance-changed-schedules',
        heading: 'Why rigid pre-2020 schedules waste budget or miss peak mess',
        body: [
          'Across Shoreditch, Holborn, and the City of London, Tuesday through Thursday often sees 85% desk utilisation while Mondays and Fridays hover around 35%. Locking into an identical two-hour specification every evening can leave meeting rooms under-serviced mid-week while over-cleaning quiet bays on Friday night.',
          'The right cleaning frequency starts with actual badge-swipe data, washroom headcount, kitchen usage, and client hospitality calendars. Rather than asking simply how many days a week you need, map high-footfall zones against low-touch storage or archive floors.',
        ],
      },
      {
        type: 'list',
        id: 'london-office-frequency-benchmarks',
        heading: 'Recommended cleaning frequency by workplace profile',
        ordered: true,
        items: [
          {
            title: '2–3 visits per week (under 2,000 sq ft, low visitor traffic)',
            text: 'Suitable for smaller studios of 10–20 staff with light kitchen use, provided staff empty food waste bins before non-clean days.',
          },
          {
            title: '5 days per week (2,000–10,000 sq ft corporate & tech offices)',
            text: 'Essential where hot-desking, breakout pantries, coffee machines, and client boardrooms are in daily use.',
          },
          {
            title: '5 days + daytime porterage (10,000+ sq ft or client-facing hubs)',
            text: 'Combines thorough out-of-hours floor, desk, and washroom resets with daytime top-ups for boardrooms, dishwashers, and receptions.',
          },
          {
            title: 'Quarterly deep & specialist resets',
            text: 'Hot-water carpet extraction, high-level dust removal, internal glass polishing, and kitchen appliance descaling.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'frequency-calculator-callout',
        eyebrow: 'Instant Planning',
        title: 'Model 2-day vs 5-day office costs in 10 seconds',
        body: 'Test different weekly visit counts and square footages in our interactive London pricing estimator before requesting a site walk.',
        ctaLabel: 'Open pricing estimator',
        ctaHref: '/#pricing',
      },
      {
        type: 'checklist',
        id: 'signs-your-schedule-needs-review',
        heading: 'Five signs your current frequency needs rebalancing',
        items: [
          'Tuesday afternoon washroom soap or paper towels run dry before close of play.',
          'Client boardrooms show coffee rings or smeared glass partitions by midday.',
          'Breakout fridges and microwaves accumulate odours ahead of weekly clears.',
          'Desks remain spotless on Mondays while Thursday bins overflow.',
          'Your provider cannot share time-stamped floor sign-off or audit scores.',
        ],
      },
    ],
    relatedSlugs: [
      'office-cleaning-cost-london-2026-pricing-guide',
      'daytime-porters-vs-out-of-hours-office-cleaning',
      'multi-site-office-cleaning-audit-scoring-london',
    ],
    metaTitle: 'How Often Should an Office Be Cleaned? London Guide | Dazzle',
    metaDescription:
      'Discover how London facilities managers match office cleaning frequency to hybrid occupancy, footfall peaks, washroom demand, and budget.',
  },
  {
    slug: 'office-cleaning-cost-london-2026-pricing-guide',
    title: 'How Much Does Office Cleaning Cost in London? A 2026 Pricing Guide',
    shortTitle: '2026 London Pricing Guide',
    excerpt:
      'If you’re researching office cleaning costs in London, one of the first questions you’ll probably ask is: How much should I actually expect to pay?',
    category: 'costs-procurement',
    categoryLabel: 'Costs & Procurement',
    tags: ['london-offices', 'pricing-budgets', 'esg-sustainability'],
    publishedAt: '2026-10-07',
    dateDisplay: 'October 7, 2026',
    readTimeMinutes: 8,
    author: AUTHORS.priya,
    heroImage: {
      src: '/assets/img_416626e6.webp',
      alt: 'Office Cleaning Cost London',
    },
    keyTakeaways: [
      'Real Living Wage compliance in London sets an ethical floor for hourly labour; abnormally cheap quotes hide unpaid prep time or high staff turnover.',
      'Typical 3,000 sq ft five-day London contracts range around £860–£1,050/month before consumables and specialist extras.',
      'Comparing itemised hours, supervision ratios, and mobilisation fees prevents surprise add-ons in month three.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'what-drives-london-cleaning-quotes',
        heading: 'The four cost drivers behind every legitimate London quote',
        body: [
          'Two 5,000 sq ft offices in the same EC2 postcode can require markedly different cleaning hours. A quiet architectural studio with single-occupant desks cleans far faster than a 120-person sales floor with two espresso bars, four washroom cores, and daily client lunches.',
          'When evaluating commercial cleaning proposals in London, look beneath the headline monthly figure to verify productive hours per visit, London Living Wage pay rates, employer National Insurance and holiday accrual, and the cost of eco-certified chemicals and equipment.',
        ],
      },
      {
        type: 'list',
        id: 'typical-london-monthly-cost-bands',
        heading: 'Indicative 2026 London monthly budgets (5 visits/week)',
        items: [
          {
            title: 'Small offices (1,000–2,000 sq ft)',
            text: 'Typically £450–£750 per month for evening or early-morning cleans covering workstations, one tea point, and shared washrooms.',
          },
          {
            title: 'Mid-sized offices (3,000–6,000 sq ft)',
            text: 'Typically £860–£1,900 per month depending on kitchen volume, glass meeting rooms, and shower facilities.',
          },
          {
            title: 'Larger corporate floors (10,000+ sq ft)',
            text: 'Typically £2,800+ per month with multi-operative teams, on-site supervisor checks, and optional daytime porter cover.',
          },
          {
            title: 'Common optional add-ons',
            text: 'Washroom consumables management (£100–£180/mo), sanitary bins, quarterly carpet extraction, and external window glazing.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'pricing-red-flags-callout',
        eyebrow: 'Procurement Warning',
        title: 'Why the lowest hourly quote rarely stays cheapest',
        body: 'Quotes priced below London Living Wage cost floors frequently rely on under-hours staffing, missed sick cover, or rotating unvetted operatives—triggering costly re-tendering within six months.',
        ctaLabel: 'Get a fixed, itemised quote',
        ctaHref: '/contact',
      },
      {
        type: 'checklist',
        id: 'tender-comparison-checklist',
        heading: 'Questions to ask before signing any cleaning contract',
        items: [
          'Are productive cleaning hours per visit clearly stated alongside hourly rates?',
          'Is Real Living Wage accreditation guaranteed for every operative on site?',
          'Does the monthly fee include supervisor audits, DBS vetting, and holiday cover?',
          'Are eco-friendly chemicals and microfibre colour-coding included as standard?',
          'What is the notice period and performance guarantee during the first 90 days?',
        ],
      },
    ],
    relatedSlugs: [
      'real-living-wage-cleaning-retention-standards',
      'how-to-switch-commercial-cleaning-providers-london',
      'how-often-should-office-be-cleaned-london-guide',
    ],
    metaTitle: 'Office Cleaning Cost in London: 2026 Pricing Guide | Dazzle',
    metaDescription:
      'Transparent 2026 London office cleaning cost benchmarks by square footage, weekly frequency, Real Living Wage labour standards, and optional add-ons.',
  },
  {
    slug: 'esg-cleaning-checklist-london-corporates',
    title: 'ESG Cleaning Checklist for London Corporates & Supply Chain Audits',
    shortTitle: 'ESG Cleaning Checklist',
    excerpt:
      'Procurement teams across London increasingly score facilities suppliers on Scope 3 emissions, Real Living Wage pay, and chemical safety. Here is what documentation to verify.',
    category: 'esg-wellbeing',
    categoryLabel: 'ESG & Wellbeing',
    tags: ['esg-sustainability', 'audit-standards', 'workplace-wellbeing'],
    publishedAt: '2026-09-18',
    dateDisplay: 'September 18, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.elena,
    heroImage: {
      src: '/assets/office-eco-supplies-london.webp',
      alt: 'Eco-certified office cleaning supplies in London',
    },
    keyTakeaways: [
      'Replace unverified "green" claims with concrete evidence: EV fleet logistics, Ecoli-verified carbon offsetting, and concentrated refill systems.',
      'Social governance matters just as much as environmental metrics—verify Real Living Wage accreditation and sick-pay policies.',
      'SafeContractor Gold and ISO 14001 alignment streamline annual supplier ESG questionnaires.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'esg-expectations-in-london-procurement',
        heading: 'Moving beyond generic green claims in facilities tenders',
        body: [
          'Corporate ESG reporting no longer stops at energy meters and business travel. Facilities and procurement leaders in financial services, law firms, and tech scale-ups now audit their Scope 3 supply chain—including how cleaning teams commute, what chemicals enter indoor air, and how operatives are paid.',
          'When preparing for B Corp assessments, ISO 14001 audits, or tenant sustainability disclosures, having verifiable evidence from your cleaning partner turns an annual compliance scramble into a straightforward upload.',
        ],
      },
      {
        type: 'list',
        id: 'three-pillars-of-esg-cleaning',
        heading: 'The three pillars of an ESG-compliant cleaning partner',
        items: [
          {
            title: 'Environmental: Zero-emission transport & low-VOC chemistry',
            text: '100% electric London fleet vehicles, super-concentrated dosing systems that cut single-use plastic bottles by over 80%, and biodegradable plant-derived detergents.',
          },
          {
            title: 'Social: Real Living Wage & operative wellbeing',
            text: 'Independent Living Wage Foundation accreditation, paid annual leave, sick pay, structured training, and transparent progression pathways.',
          },
          {
            title: 'Governance: H&S accreditations & digital audit trails',
            text: 'SafeContractor Gold status, £10M Public & Staff Liability cover, COSHH data sheets stored centrally, and GPS-verified attendance logs.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'esg-pack-callout',
        eyebrow: 'Supplier Due Diligence',
        title: 'Need ESG credentials for a board or landlord audit?',
        body: 'Dazzle provides full SafeContractor Gold, Real Living Wage, 100% EV fleet, and Ecologi partner documentation with every corporate proposal.',
        ctaLabel: 'Request ESG documentation',
        ctaHref: '/contact',
      },
      {
        type: 'checklist',
        id: 'esg-vendor-audit-checklist',
        heading: 'ESG documents to request during supplier onboarding',
        items: [
          'Current Real Living Wage Foundation employer certificate.',
          'SafeContractor Gold and £10M Public & Staff Liability insurance schedules.',
          'London fleet electrification confirmation and carbon-offset partnership details.',
          'COSHH register confirming low-VOC, phosphate-free chemical formulations.',
          'Waste segregation and Simpler Recycling compliance reporting format.',
        ],
      },
    ],
    relatedSlugs: [
      'real-living-wage-cleaning-retention-standards',
      'workplace-wellbeing-office-hygiene-productivity',
      'office-cleaning-cost-london-2026-pricing-guide',
    ],
    metaTitle: 'ESG Cleaning Checklist for London Corporates | Dazzle London',
    metaDescription:
      'Verify Scope 3 emissions, 100% EV logistics, Real Living Wage compliance, and SafeContractor Gold governance in your London cleaning supply chain.',
  },
  {
    slug: 'daytime-porters-vs-out-of-hours-office-cleaning',
    title: 'Daytime Porters vs Out-of-Hours Office Cleaning: Which Fits Your Building?',
    shortTitle: 'Daytime Porters vs Evening',
    excerpt:
      'Should your London office rely on evening teams, early-morning shifts, or a visible daytime porter? Compare cost, disruption, energy savings, and service quality.',
    category: 'office-cleaning',
    categoryLabel: 'Office Cleaning',
    tags: ['daytime-porters', 'london-offices', 'workplace-wellbeing'],
    publishedAt: '2026-09-04',
    dateDisplay: 'September 4, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.marcus,
    heroImage: {
      src: '/assets/office-cleaning-london-operative.webp',
      alt: 'Daytime office cleaning operative in London',
    },
    keyTakeaways: [
      'Out-of-hours cleaning remains best for uninterrupted vacuuming, deep washroom sanitisation, and floor scrubbing.',
      'Daytime porters transform busy hubs by resetting meeting rooms, managing dishwashers, and responding to spills within minutes.',
      'Hybrid schedules—evening core teams plus a 3–4 hour midday porter—deliver the highest staff satisfaction scores.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'when-evening-cleaning-alone-falls-short',
        heading: 'The midday standards gap in high-traffic workplaces',
        body: [
          'Even the best evening team finishes by dawn. By 11:30 am on a busy Wednesday in Canary Wharf or Soho, three back-to-back client meetings, a shared coffee station, and 80 lunches can leave breakout zones looking neglected long before the evening shift arrives.',
          'At the same time, noisy floor buffers and heavy vacuuming cannot run beside live client calls. Understanding where daytime porterage shines versus where out-of-hours crews are non-negotiable prevents both disruption and midday clutter.',
        ],
      },
      {
        type: 'list',
        id: 'comparing-daytime-and-out-of-hours',
        heading: 'Where each model delivers maximum value',
        items: [
          {
            title: 'Out-of-hours cleaning (early morning or evening)',
            text: 'Ideal for full workstation desk wipes, thorough washroom descaling, floor mopping, carpet vacuuming, and empty-building waste runs.',
          },
          {
            title: 'Dedicated daytime porters & janitorial cover',
            text: 'Best for continuous kitchen resets, dishwasher loading, meeting-room turnarounds between bookings, reception touchpoints, and washroom restocking.',
          },
          {
            title: 'Blended hybrid coverage',
            text: 'Reduces evening hours slightly while placing a uniformed daytime operative on site from 10:00 to 14:00 across peak occupancy days.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'daytime-porter-service-callout',
        eyebrow: 'Front-of-House Care',
        title: 'See how Dazzle daytime porters integrate with office teams',
        body: 'Uniformed, DBS-vetted operatives equipped with quiet cordless tools keep receptions, kitchens, and boardrooms immaculate all day.',
        ctaLabel: 'Explore daytime porterage',
        ctaHref: '/services/daytime-office-cleaning-janitorial-services-london',
      },
      {
        type: 'checklist',
        id: 'daytime-porter-daily-tasks',
        heading: 'Core tasks for a 4-hour London daytime porter shift',
        items: [
          'Reset and sanitise boardrooms and huddle pods between calendar bookings.',
          'Clear coffee cups, cycle dishwashers, and wipe breakout counters at 11:00 and 14:00.',
          'Perform hourly washroom checks for tissue, hand soap, and floor dryness.',
          'Wipe lift call buttons, reception glass, and stair handrails.',
          'Respond immediately to spills, courier packaging, or event setups.',
        ],
      },
    ],
    relatedSlugs: [
      'how-often-should-office-be-cleaned-london-guide',
      'washroom-hygiene-consumables-compliance-uk',
      'retail-cleaning-welcoming-professional-store',
    ],
    metaTitle: 'Daytime Porters vs Out-of-Hours Office Cleaning | Dazzle London',
    metaDescription:
      'Compare daytime office porters and out-of-hours cleaning in London across disruption, cost efficiency, meeting-room turnarounds, and staff experience.',
  },
  {
    slug: 'real-living-wage-cleaning-retention-standards',
    title: 'How Real Living Wage Pay Directly Improves Cleaning Quality & Retention',
    shortTitle: 'Real Living Wage & Retention',
    excerpt:
      'Why does one office cleaning team stay reliable for years while another misses shifts every month? Ethical pay and operative support are the decisive operational variable.',
    category: 'esg-wellbeing',
    categoryLabel: 'ESG & Wellbeing',
    tags: ['esg-sustainability', 'pricing-budgets', 'workplace-wellbeing'],
    publishedAt: '2026-08-21',
    dateDisplay: 'August 21, 2026',
    readTimeMinutes: 5,
    author: AUTHORS.elena,
    heroImage: {
      src: '/assets/office-cleaning-london-team.webp',
      alt: 'Dazzle London Real Living Wage cleaning team',
    },
    keyTakeaways: [
      'High operative turnover is the number-one cause of declining cleaning standards and security key-handling risks.',
      'Real Living Wage accreditation, paid holidays, and sick pay attract experienced career operatives rather than transient agency cover.',
      'Stable site teams learn your building’s quirks, reducing supervisor complaints and contract churn.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'hidden-cost-of-cleaning-turnover',
        heading: 'The operational link between fair pay and spotless floors',
        body: [
          'Every time a cleaner leaves a contract after six weeks, institutional knowledge walks out the door: which boardroom lock sticks, where confidential waste bins sit, and which stone surfaces need neutral pH care. Constant retraining drains supervisor time and erodes trust with office managers.',
          'When cleaners earn the statutory minimum rather than the London Real Living Wage, many juggle two or three exhausting shifts across the city with zero sick pay safety net. Predictably, absenteeism rises and quality drops.',
        ],
      },
      {
        type: 'list',
        id: 'what-supported-teams-deliver',
        heading: 'Four measurable gains from Real Living Wage contracts',
        items: [
          {
            title: 'Consistent familiar faces on site',
            text: 'Higher retention means DBS-vetted operatives stay on your site long term, protecting security and building rapport with your team.',
          },
          {
            title: 'Lower sickness-related missed shifts',
            text: 'Proper sick pay prevents ill operatives from struggling in or leaving shifts unstaffed at the last minute.',
          },
          {
            title: 'Faster issue resolution',
            text: 'Experienced staff spot leaking taps, damaged dispensers, or low stock early and flag them through our check-in app.',
          },
          {
            title: 'Stronger corporate ESG reporting',
            text: 'Accredited Living Wage supply chains satisfy modern slavery and ethical procurement audits effortlessly.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'living-wage-pledge-callout',
        eyebrow: 'People-First Operations',
        title: 'Every Dazzle operative earns the Real Living Wage—no exceptions',
        body: 'Across 375+ trained operatives, fair pay, paid holidays, and wellbeing support underpin our 90-Day Performance Guarantee.',
        ctaLabel: 'Book a consultation',
        ctaHref: '/contact',
      },
      {
        type: 'checklist',
        id: 'evaluating-employer-standards',
        heading: 'How to verify a supplier’s workforce standards',
        items: [
          'Confirm active Living Wage Foundation accreditation—not vague "competitive pay" wording.',
          'Ask for average operative tenure across London contracts.',
          'Check whether mobile cover supervisors are directly employed rather than sub-contracted.',
          'Verify paid training hours prior to placing staff in secure client offices.',
        ],
      },
    ],
    relatedSlugs: [
      'esg-cleaning-checklist-london-corporates',
      'office-cleaning-cost-london-2026-pricing-guide',
      'workplace-wellbeing-office-hygiene-productivity',
    ],
    metaTitle: 'Real Living Wage & Cleaning Quality in London | Dazzle London',
    metaDescription:
      'Discover why Real Living Wage pay, sick pay, and training reduce cleaner turnover and elevate security and standards in London offices.',
  },
  {
    slug: 'law-firm-gdpr-clean-desk-confidentiality',
    title: 'Confidential Cleaning for Law Firms: GDPR, Clean-Desk & Security Protocols',
    shortTitle: 'Law Firm Confidentiality Guide',
    excerpt:
      'Legal chambers and City law firms require far more than sparkling boardrooms. Here is how vetted teams protect privileged documents, access cards, and GDPR compliance.',
    category: 'sector-guides',
    categoryLabel: 'Sector Guides',
    tags: ['retail-legal', 'audit-standards', 'esg-sustainability'],
    publishedAt: '2026-08-06',
    dateDisplay: 'August 6, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.marcus,
    heroImage: {
      src: '/assets/office-boardroom-cleaning-london.webp',
      alt: 'Law firm boardroom cleaning in London',
    },
    keyTakeaways: [
      'Enhanced DBS vetting, signed non-disclosure agreements, and fixed site teams are baseline requirements for legal offices.',
      'Clean-desk protocols forbid operatives from moving loose papers or opening locked drawers—cleaning strictly around active case files.',
      'GPS check-in/out logs and colour-coded confidential waste handling provide an auditable compliance trail.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'confidentiality-risks-in-legal-offices',
        heading: 'Why legal environments demand strict operational boundaries',
        body: [
          'Across Holborn, Temple, and the Square Mile, partners and associates handle M&A term sheets, litigation bundles, and client correspondence late into the evening. Allowing unvetted agency cleaners onto those floors introduces unacceptable GDPR and SRA governance exposure.',
          'Effective legal cleaning combines five-star front-of-house hospitality in client suites with rigid physical and digital security controls back-of-house.',
        ],
      },
      {
        type: 'list',
        id: 'non-negotiable-legal-cleaning-controls',
        heading: 'Five controls every London law firm should mandate',
        items: [
          {
            title: 'DBS-checked permanent teams + individual NDAs',
            text: 'No rotating casual staff; every operative assigned to your building completes background screening and confidentiality training.',
          },
          {
            title: 'Strict "do-not-disturb paper" clean-desk rules',
            text: 'Operatives sanitise clear desk zones, monitors, and chairs without lifting, stacking, or photographing paperwork.',
          },
          {
            title: 'Controlled key & pass-card custody',
            text: 'Named access fobs logged at security desks and tracked via our real-time check-in/check-out app.',
          },
          {
            title: 'Locked confidential shredder-console respect',
            text: 'General recycling and confidential console bins are strictly separated so sensitive paper never enters general waste streams.',
          },
          {
            title: 'Executive boardroom & client-suite polish',
            text: 'Streak-free acoustic glass partitions, polished conference tables, and spotless private washrooms ahead of 08:00 client hearings.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'legal-sector-callout',
        eyebrow: 'Regulated Environments',
        title: 'Trusted by sensitive offices and professional chambers',
        body: 'Learn how Dazzle delivers discreet, NDA-backed teams with full GPS attendance reporting for law firms and sensitive workspaces.',
        ctaLabel: 'View sensitive sector standards',
        ctaHref: '/industries/embassies-sensitive-environments',
      },
      {
        type: 'checklist',
        id: 'legal-cleaning-audit-checklist',
        heading: 'Pre-mobilisation security checklist for legal offices',
        items: [
          'Verify DBS certificate numbers and right-to-work records for all assigned staff.',
          'Define restricted partner suites or archive rooms requiring escorted daytime access.',
          'Mark confidential shredding consoles clearly on floor plans.',
          'Establish emergency out-of-hours keyholder escalation contacts.',
        ],
      },
    ],
    relatedSlugs: [
      'multi-site-office-cleaning-audit-scoring-london',
      'how-to-switch-commercial-cleaning-providers-london',
      'high-traffic-floor-glass-partition-care-london',
    ],
    metaTitle: 'Confidential Cleaning for London Law Firms | Dazzle London',
    metaDescription:
      'Protect client privilege and GDPR compliance with DBS-vetted cleaners, NDA protocols, clean-desk rules, and GPS audit logs for London law firms.',
  },
  {
    slug: 'how-to-switch-commercial-cleaning-providers-london',
    title: 'How to Switch Commercial Cleaning Providers in London Without Disruption',
    shortTitle: 'Switching Cleaning Providers',
    excerpt:
      'Frustrated by missed shifts or creeping fees? Follow this step-by-step TUPE, site-survey, and 7-day mobilisation roadmap to switch cleaning partners smoothly.',
    category: 'costs-procurement',
    categoryLabel: 'Costs & Procurement',
    tags: ['pricing-budgets', 'audit-standards', 'london-offices'],
    publishedAt: '2026-07-22',
    dateDisplay: 'July 22, 2026',
    readTimeMinutes: 7,
    author: AUTHORS.priya,
    heroImage: {
      src: '/assets/london-corporate-office-cleaning.webp',
      alt: 'Corporate office cleaning handover in London',
    },
    keyTakeaways: [
      'Review notice periods, TUPE obligations, and current consumable stock levels before serving termination notice.',
      'A structured site survey converts vague complaints into a room-by-room cleaning specification and KPI baseline.',
      'Dedicated governance teams can mobilise a compliant replacement contract in 7 working days or less.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'why-offices-delay-switching',
        heading: 'Why facilities managers stay too long with underperforming suppliers',
        body: [
          'Most office managers tolerate declining standards for months because they assume switching cleaning providers means weeks of disruption, alarm-code headaches, and difficult TUPE paperwork.',
          'In reality, a well-managed transition is largely invisible to building occupants. When your incoming partner handles TUPE consultation, RAMS documentation, and supervised Day-1 inductions, standards noticeably improve within the very first week.',
        ],
      },
      {
        type: 'list',
        id: 'four-step-transition-roadmap',
        heading: 'The 4-step London contract transition timeline',
        ordered: true,
        items: [
          {
            title: 'Step 1: Contract & notice audit',
            text: 'Check existing termination notice windows (often 30–90 days), rolling renewal clauses, and any rented sanitary or mat equipment.',
          },
          {
            title: 'Step 2: Site walk & specification reset',
            text: 'Walk every floor with your prospective operations manager to document flooring types, problem areas, key access, and realistic task timings.',
          },
          {
            title: 'Step 3: TUPE & compliance handover',
            text: 'Where existing site staff qualify under TUPE, your incoming provider manages employee consultation, payroll onboarding, and Real Living Wage alignment.',
          },
          {
            title: 'Step 4: Supervised Day-1 launch & 90-day review',
            text: 'An operations supervisor attends the first clean to sign off checklists, calibrate equipment, and confirm GPS attendance reporting.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'switch-guarantee-callout',
        eyebrow: '7-Day Mobilisation',
        title: 'Backed by our 90-Day Performance Guarantee',
        body: 'Dazzle manages site surveys, RAMS, TUPE onboarding, and supervised launches in 7 working days or less across London.',
        ctaLabel: 'Book your free site survey',
        ctaHref: '/contact',
      },
      {
        type: 'checklist',
        id: 'handover-preparation-checklist',
        heading: 'What to prepare before your outgoing contract ends',
        items: [
          'Locate the original cleaning agreement and confirm written notice delivery rules.',
          'Request anonymised TUPE employee liability information (ELI) if applicable.',
          'Audit landlord-owned vs contractor-owned dispensers and janitor cupboard equipment.',
          'Schedule a 15-minute access and alarm induction with building security.',
        ],
      },
    ],
    relatedSlugs: [
      'office-cleaning-cost-london-2026-pricing-guide',
      'multi-site-office-cleaning-audit-scoring-london',
      'real-living-wage-cleaning-retention-standards',
    ],
    metaTitle: 'How to Switch Commercial Cleaning Providers in London | Dazzle',
    metaDescription:
      'Step-by-step guide to switching office cleaning providers in London cleanly: notice checks, TUPE handling, site surveys, and 7-day mobilisation.',
  },
  {
    slug: 'washroom-hygiene-consumables-compliance-uk',
    title: 'Washroom Hygiene & Consumables Management: Avoiding Workplace Stockouts',
    shortTitle: 'Washroom & Consumables Guide',
    excerpt:
      'Few workplace frustrations erode morale faster than empty soap dispensers or overflowing sanitary bins. Learn how automated stock forecasting and colour-coded cleaning keep washrooms compliant.',
    category: 'office-cleaning',
    categoryLabel: 'Office Cleaning',
    tags: ['hygiene-compliance', 'daytime-porters', 'workplace-wellbeing'],
    publishedAt: '2026-07-08',
    dateDisplay: 'July 8, 2026',
    readTimeMinutes: 5,
    author: AUTHORS.marcus,
    heroImage: {
      src: '/assets/office-washroom-commercial-london.jpg',
      alt: 'Clean modern office washroom in London',
    },
    keyTakeaways: [
      'UK Workplace (Health, Safety and Welfare) Regulations require clean, well-ventilated washrooms with hot/cold water, soap, and sanitary disposal.',
      'Consolidating cleaning and consumables under one monthly invoice eliminates emergency Amazon orders by office managers.',
      'Strict red/yellow colour-coded microfibre cloths prevent cross-contamination between toilet fixtures and basins.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'washrooms-define-building-perception',
        heading: 'Why washroom standards disproportionately shape staff and visitor feedback',
        body: [
          'Survey after survey places washroom cleanliness at the top of employee workplace complaints—ahead of desk space or temperature. Even in a Grade A City office, a single afternoon without hand towels or working soap dispensers creates immediate dissatisfaction.',
          'Managing tissue, paper towels, hand soap, and sanitary bin servicing through separate vendors creates ordering gaps and finger-pointing. Combining washroom deep cleaning with automated consumables replenishment keeps stock levels invisible and effortless.',
        ],
      },
      {
        type: 'list',
        id: 'washroom-compliance-essentials',
        heading: 'Four pillars of compliant commercial washroom care',
        items: [
          {
            title: 'Colour-coded infection control',
            text: 'Red cloths and mop heads reserved strictly for toilets and urinals; yellow reserved for washbasins, mirrors, and chrome taps.',
          },
          {
            title: 'Scheduled descaling & odour neutralisation',
            text: 'Enzyme-based biological treatments for urinal traps and drains alongside weekly limescale removal around sensor taps.',
          },
          {
            title: 'Automated consumables par levels',
            text: 'On-site buffer stock tracked by your evening supervisor so paper, soap, and hand sanitiser are replenished before dispensers hit 20%.',
          },
          {
            title: 'Licensed sanitary & clinical waste',
            text: 'Regular discreet exchange of female sanitary units with full Duty of Care waste transfer documentation.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'washroom-service-callout',
        eyebrow: 'One Consolidated Supplier',
        title: 'Automate your washroom cleaning & consumables',
        body: 'Bundle eco-friendly paper products, luxury foaming soaps, and licensed sanitary services into your core Dazzle cleaning contract.',
        ctaLabel: 'Explore washroom services',
        ctaHref: '/services/washroom-services-london',
      },
      {
        type: 'checklist',
        id: 'daily-washroom-inspection-checklist',
        heading: 'Daily washroom sign-off points',
        items: [
          'Sanitise cubicle latches, flush plates, taps, and door push handles.',
          'Polish mirrors and wipe splashbacks dry to prevent water spotting.',
          'Check toilet tissue, hand towel, and soap dispensers across every cubicle.',
          'Empty sanitary and general bins and replace liners cleanly.',
          'Mop floors with slip-safe neutral disinfectant and verify drain traps are odour-free.',
        ],
      },
    ],
    relatedSlugs: [
      'daytime-porters-vs-out-of-hours-office-cleaning',
      'workplace-wellbeing-office-hygiene-productivity',
      'how-often-should-office-be-cleaned-london-guide',
    ],
    metaTitle: 'Washroom Hygiene & Consumables Compliance UK | Dazzle London',
    metaDescription:
      'Prevent workplace stockouts and meet UK washroom regulations with colour-coded hygiene, biological odour control, and automated consumables supply.',
  },
  {
    slug: 'workplace-wellbeing-office-hygiene-productivity',
    title: 'Workplace Wellbeing & Hygiene: Why Clean Offices Reduce Sick Days',
    shortTitle: 'Wellbeing & Office Hygiene',
    excerpt:
      'Cleanliness is more than visual polish—indoor air quality, sanitised breakout kitchens, and thoughtful wellbeing perks directly influence retention and attendance.',
    category: 'esg-wellbeing',
    categoryLabel: 'ESG & Wellbeing',
    tags: ['workplace-wellbeing', 'hygiene-compliance', 'esg-sustainability'],
    publishedAt: '2026-06-24',
    dateDisplay: 'June 24, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.elena,
    heroImage: {
      src: '/assets/office-kitchen-breakout-cleaning-london.webp',
      alt: 'Spotless office kitchen and breakout space in London',
    },
    keyTakeaways: [
      'High-touch shared surfaces—coffee machine buttons, fridge handles, and hot-desk keyboards—drive seasonal respiratory spread.',
      'HEPA-filtered vacuums and low-VOC cleaning agents improve indoor air quality for allergy-prone staff.',
      'Pairing spotless kitchens with fresh fruit boxes, healthy snacks, and office yoga turns workplace care into a retention asset.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'hygiene-as-preventative-wellbeing',
        heading: 'Connecting surface hygiene, air quality, and everyday morale',
        body: [
          'Employees returning to London offices expect workspaces that feel noticeably healthier and calmer than working from a kitchen table. Cluttered breakout sinks, dusty air vents, and harsh chemical odours quietly undermine return-to-office initiatives.',
          'At Dazzle, we treat commercial cleaning as the foundation of workplace wellbeing: removing allergens with HEPA filtration, keeping communal kitchens food-safe, and pairing core hygiene with fresh fruit deliveries and wellness sessions.',
        ],
      },
      {
        type: 'list',
        id: 'high-impact-wellbeing-interventions',
        heading: 'Four practical upgrades that make offices feel healthier immediately',
        items: [
          {
            title: 'Hot-desk & breakout sanitisation',
            text: 'Targeted disinfection of shared mice, monitor arms, microwave handles, and boiling-water taps using fragrance-free, skin-safe solutions.',
          },
          {
            title: 'Low-VOC & asthma-friendly chemistry',
            text: 'Eliminating harsh bleach and aerosol propellants removes lingering fumes that trigger headaches and afternoon fatigue.',
          },
          {
            title: 'Weekly deep kitchen appliance resets',
            text: 'Emptying fridge shelves on Friday afternoons, descaling coffee group heads, and sanitising dishwasher filters.',
          },
          {
            title: 'Integrated workplace wellbeing perks',
            text: 'Coordinated fresh fruit boxes, healthy snack replenishment, and on-site yoga or mindfulness sessions managed under one supplier.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'wellbeing-solutions-callout',
        eyebrow: 'Beyond Cleaning',
        title: 'Explore Dazzle’s Workplace Wellbeing Solutions',
        body: 'Combine spotless daily office care with curated fresh fruit boxes, healthy office snacks, and wellness programmes across London.',
        ctaLabel: 'See wellbeing solutions',
        ctaHref: '/services/office-wellbeing-solutions-london',
      },
      {
        type: 'checklist',
        id: 'breakout-hygiene-checklist',
        heading: 'Weekly office kitchen hygiene standards',
        items: [
          'Clear and sanitise fridge shelves and door seals every Friday.',
          'Descale boiling water taps, kettles, and espresso drip trays.',
          'Wipe inside microwaves, toaster crumb trays, and cupboard handles.',
          'Sort food waste, dry mixed recycling, and glass into labelled bins.',
        ],
      },
    ],
    relatedSlugs: [
      'esg-cleaning-checklist-london-corporates',
      'washroom-hygiene-consumables-compliance-uk',
      'real-living-wage-cleaning-retention-standards',
    ],
    metaTitle: 'Workplace Wellbeing & Office Hygiene Guide | Dazzle London',
    metaDescription:
      'Discover how low-VOC cleaning, HEPA filtration, hygienic breakout kitchens, and wellbeing perks reduce absenteeism and lift London workplace morale.',
  },
  {
    slug: 'multi-site-office-cleaning-audit-scoring-london',
    title: 'Multi-Site Office Cleaning: How Digital Audit Scoring Guarantees Consistency',
    shortTitle: 'Multi-Site Audit Scoring',
    excerpt:
      'Managing three London offices—or hubs across London, Birmingham, and Manchester—requires objective quality scoring rather than sporadic spot checks.',
    category: 'costs-procurement',
    categoryLabel: 'Costs & Procurement',
    tags: ['audit-standards', 'pricing-budgets', 'london-offices'],
    publishedAt: '2026-06-10',
    dateDisplay: 'June 10, 2026',
    readTimeMinutes: 6,
    author: AUTHORS.priya,
    heroImage: {
      src: '/assets/multi-site-london-offices.webp',
      alt: 'Multi-site corporate offices in London',
    },
    keyTakeaways: [
      'Standardised 100-point zone scorecards let facilities directors compare Shoreditch, Canary Wharf, and regional offices side by side.',
      'GPS check-in/out verification confirms contracted hours were actually delivered on site.',
      'Photo-logged snagging tickets close the loop before morning teams arrive.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'challenge-of-multi-site-consistency',
        heading: 'Why multi-site portfolios drift without shared data',
        body: [
          'When a fast-growing business operates two offices in Central London plus a regional hub in Birmingham or Manchester, quality often diverges between sites. One office manager receives proactive support while another spends Friday mornings photographing dusty skirting boards.',
          'Consolidating estates under one unified account director and a live digital audit platform replaces anecdotal feedback with transparent KPIs across every building.',
        ],
      },
      {
        type: 'list',
        id: 'digital-audit-metrics-that-matter',
        heading: 'What a modern cleaning dashboard should show you',
        items: [
          {
            title: 'Live GPS check-in & check-out logs',
            text: 'Verify exact arrival and departure times for every operative against contracted shift hours.',
          },
          {
            title: 'Weighted room-by-room audit scores',
            text: 'Target 95%+ benchmark scores weighted toward high-risk washrooms, kitchens, and client reception areas.',
          },
          {
            title: 'Timestamped corrective photo logs',
            text: 'When a supervisor flags a scuff or consumables issue, actions are logged with completion photos and timestamps.',
          },
          {
            title: 'Quarterly consolidated estate reviews',
            text: 'Compare attendance, consumable spend, and ESG metrics across all London postcodes and UK hubs in one report.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'multi-site-hubs-callout',
        eyebrow: 'London & UK Coverage',
        title: 'Consolidate multi-site offices under one account director',
        body: 'From EC2A and E14 to Birmingham, Manchester, and Leeds, Dazzle runs every building on one proprietary audit stack.',
        ctaLabel: 'Explore multi-site locations',
        ctaHref: '/locations',
      },
      {
        type: 'checklist',
        id: 'quarterly-kpi-review-checklist',
        heading: 'Agenda for your quarterly multi-site cleaning review',
        items: [
          'Compare average monthly audit scores against the 95% target across all sites.',
          'Review GPS attendance punctuality and sickness-cover fulfilment rates.',
          'Reallocate hours between floors where hybrid occupancy has shifted.',
          'Schedule seasonal carpet, window, and high-level deep cleans.',
        ],
      },
    ],
    relatedSlugs: [
      'how-to-switch-commercial-cleaning-providers-london',
      'how-often-should-office-be-cleaned-london-guide',
      'law-firm-gdpr-clean-desk-confidentiality',
    ],
    metaTitle: 'Multi-Site Office Cleaning & Digital Audit Scoring | Dazzle',
    metaDescription:
      'Learn how GPS attendance tracking, 100-point zone audits, and consolidated reporting keep multi-site London and UK offices consistently spotless.',
  },
  {
    slug: 'high-traffic-floor-glass-partition-care-london',
    title: 'High-Traffic Floor & Glass Partition Care for Modern London Offices',
    shortTitle: 'Floor & Glass Partition Care',
    excerpt:
      'Acoustic glass meeting rooms and architectural terrazzo or oak floors look extraordinary on day one—until streaks, grit, and improper chemicals dull the finish.',
    category: 'sector-guides',
    categoryLabel: 'Sector Guides',
    tags: ['retail-legal', 'hygiene-compliance', 'daytime-porters'],
    publishedAt: '2026-05-27',
    dateDisplay: 'May 27, 2026',
    readTimeMinutes: 5,
    author: AUTHORS.marcus,
    heroImage: {
      src: '/assets/office-glass-partition-cleaning-london.webp',
      alt: 'Clean glass partitions in a modern London office',
    },
    keyTakeaways: [
      'Micro-grit tracked off London pavements acts like sandpaper on lacquered oak, resin, and limestone floors.',
      'Ammonia-free, streak-free glass formulas protect acoustic seals and manifestation films on office partitions.',
      'Scheduled dry-buffing and periodic carpet extraction extend expensive landlord fit-out lifespans.',
    ],
    sections: [
      {
        type: 'paragraph',
        id: 'protecting-architectural-finishes',
        heading: 'Why modern Cat-A and Cat-B fit-outs need specialist surface care',
        body: [
          'Contemporary London offices invest heavily in full-height acoustic glazing, brushed brass ironmongery, terrazzo reception slabs, and woven carpet tiles. Yet standard all-purpose spray and over-wet mopping quickly leave cloudy haze on stone and white residue along glass seals.',
          'Matching the exact pH and pad grade to each architectural finish preserves warranty conditions and saves tenants thousands in end-of-lease dilapidations.',
        ],
      },
      {
        type: 'list',
        id: 'surface-specific-care-protocols',
        heading: 'Tailored protocols for high-wear office surfaces',
        items: [
          {
            title: 'Acoustic glass partitions & manifestation strips',
            text: 'Use pure-water or alcohol-balanced streak-free mist applied to microfibre cloths rather than sprayed directly onto silicone joints.',
          },
          {
            title: 'Natural stone, terrazzo & sealed timber',
            text: 'Neutral pH cleaners with damp microfibre flat-mops prevent moisture swelling in engineered oak and etching on marble or limestone.',
          },
          {
            title: 'High-traffic carpet tile corridors',
            text: 'Daily upright brush vacuuming in reception lanes paired with low-moisture encapsulation or hot-water extraction every 3–6 months.',
          },
        ],
      },
      {
        type: 'callout',
        id: 'specialist-glazing-callout',
        eyebrow: 'Specialist Restoration',
        title: 'Book internal glazing, carpet, or hard-floor care',
        body: 'Our specialist window and floor teams work out-of-hours across London to restore glass clarity and lift embedded traffic lane soil.',
        ctaLabel: 'Explore window & glazing care',
        ctaHref: '/services/window-cleaning-london',
      },
      {
        type: 'checklist',
        id: 'floor-and-glass-maintenance-checklist',
        heading: 'Preventative care checklist for high-footfall receptions',
        items: [
          'Vacuum entrance barrier matting twice daily during wet weather.',
          'Spot-wipe glass door handprints and meeting-room finger marks each shift.',
          'Check chair castors and felt pads to avoid black scuffs on timber or LVT.',
          'Schedule quarterly deep extraction on reception carpets and breakout rugs.',
        ],
      },
    ],
    relatedSlugs: [
      'retail-cleaning-welcoming-professional-store',
      'law-firm-gdpr-clean-desk-confidentiality',
      'daytime-porters-vs-out-of-hours-office-cleaning',
    ],
    metaTitle: 'High-Traffic Floor & Glass Partition Care in London | Dazzle',
    metaDescription:
      'Protect acoustic glass partitions, stone receptions, oak flooring, and carpet tiles in busy London offices with surface-safe cleaning protocols.',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const normalizedSlug = slug.toLowerCase();
  return BLOG_POSTS.find((post) => post.slug === normalizedSlug);
}

export function getRelatedBlogPosts(slug: string, count = 3): BlogPost[] {
  const normalizedSlug = slug.toLowerCase();
  const current = getBlogPostBySlug(normalizedSlug);
  if (!current) {
    return BLOG_POSTS.slice(0, count);
  }

  const related = current.relatedSlugs
    .map((relatedSlug) => getBlogPostBySlug(relatedSlug))
    .filter((post): post is BlogPost => Boolean(post && post.slug !== normalizedSlug));

  if (related.length >= count) {
    return related.slice(0, count);
  }

  const seen = new Set<string>([normalizedSlug, ...related.map((post) => post.slug)]);
  for (const candidate of BLOG_POSTS) {
    if (!seen.has(candidate.slug)) {
      related.push(candidate);
      seen.add(candidate.slug);
      if (related.length >= count) {
        break;
      }
    }
  }

  return related;
}

export function getBlogCategoryBySlug(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((cat) => cat.slug === (slug as BlogCategorySlug));
}

export function getBlogTagBySlug(slug: string): BlogTag | undefined {
  return BLOG_TAGS.find((tag) => tag.slug === slug);
}

export function getAdjacentBlogPosts(slug: string): {
  newer: BlogPost | null;
  older: BlogPost | null;
} {
  const normalizedSlug = slug.toLowerCase();
  const index = BLOG_POSTS.findIndex((post) => post.slug === normalizedSlug);
  if (index === -1) {
    return { newer: null, older: null };
  }
  return {
    newer: index > 0 ? BLOG_POSTS[index - 1] : null,
    older: index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null,
  };
}
