import type { CaseStudy } from '@/types/case-studies';

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sony',
    client: 'Sony',
    sector: 'Electronics and entertainment',
    location: 'London',
    shortTitle: 'Sony',
    cardTitle: 'Office cleaning for Sony in London',
    cardSummary:
      'A reliable cleaning team and proactive management for one of the world’s best-known brands.',
    withUsFor: '4 years',
    metaTitle: 'Sony Case Study | Office Cleaning in London | Dazzle',
    metaDescription:
      'How Dazzle London keeps Sony’s London offices immaculate with reliable cleaning teams and proactive management for 4 years.',
    heroImage: {
      src: '/assets/case-studies/sony-1-office-building.jpg',
      alt: 'Modern London office building exterior (illustrative stock photo)',
      caption: 'London office environment (stock photo for illustration).',
    },
    photos: [
      {
        src: '/assets/case-studies/sony-1-office-building.jpg',
        alt: 'Modern London office building exterior (illustrative stock photo)',
        caption: 'Modern commercial office building.',
      },
      {
        src: '/assets/case-studies/sony-2-reception.jpg',
        alt: 'Contemporary office reception area (illustrative stock photo)',
        caption: 'Immaculate front-of-house reception standards.',
      },
      {
        src: '/assets/case-studies/sony-3-meeting-room.jpg',
        alt: 'Clean office meeting room (illustrative stock photo)',
        caption: 'Meeting rooms kept presentation-ready.',
      },
    ],
    stockPhotoNote:
      'Stock photos for illustration. They do not show the real office.',
    facts: [
      { label: 'Client', value: 'Sony' },
      { label: 'Sector', value: 'Electronics and entertainment' },
      { label: 'Location', value: 'London' },
      { label: 'With us for', value: '4 years' },
    ],
    story: [
      {
        id: 'the-client',
        heading: 'The client',
        body: 'Sony Corporation is a global name in electronics, music, film and games.',
      },
      {
        id: 'the-brief',
        heading: 'The brief',
        body: 'Keep Sony’s London offices clean and well run, with no fuss.',
      },
      {
        id: 'what-we-do',
        heading: 'What we do',
        body: 'We provide the cleaning team for the offices, backed by managers who stay ahead of problems.',
      },
      {
        id: 'the-result',
        heading: 'The result',
        body: 'Four years on, Sony’s offices stay immaculate.',
      },
    ],
    quote: {
      text: 'Dazzle have kept our offices immaculate with zero fuss. Reliable teams, proactive management, and standards that never slip.',
    },
    highlights: [
      '4 years of continuous office cleaning partnership',
      'Dedicated cleaning team with proactive account management',
      'Consistently high standards across London offices',
    ],
  },
  {
    slug: 'vitabiotics',
    client: 'Vitabiotics',
    sector: 'Health',
    location: 'North-west London',
    shortTitle: 'Vitabiotics',
    cardTitle: 'Three cleans a day, every weekday',
    cardSummary:
      'Morning, afternoon and evening cleaners look after the vitamin brand’s head office. Two sites, one cleaning company.',
    withUsFor: 'Over 6 years',
    metaTitle: 'Vitabiotics Case Study | Multi-Shift Office Cleaning | Dazzle',
    metaDescription:
      'Since 2019, Dazzle London has delivered 52.5 hours of cleaning per week across Vitabiotics’ north-west London head office and Hemel Hempstead warehouse.',
    heroImage: {
      src: '/assets/case-studies/vitabiotics-1-reception.jpg',
      alt: 'Bright head office reception area (illustrative stock photo)',
      caption: 'Head office reception (stock photo for illustration).',
    },
    photos: [
      {
        src: '/assets/case-studies/vitabiotics-1-reception.jpg',
        alt: 'Bright head office reception area (illustrative stock photo)',
        caption: 'Reception areas kept ready all day.',
      },
      {
        src: '/assets/case-studies/vitabiotics-2-kitchen.jpg',
        alt: 'Clean office kitchen and breakout area (illustrative stock photo)',
        caption: 'Kitchens refreshed across three daily shifts.',
      },
      {
        src: '/assets/case-studies/vitabiotics-3-meeting-room.jpg',
        alt: 'Head office meeting room (illustrative stock photo)',
        caption: 'Meeting rooms prepared for a busy team.',
      },
    ],
    stockPhotoNote:
      'Stock photos for illustration. They do not show the real office.',
    facts: [
      { label: 'Client', value: 'Vitabiotics' },
      { label: 'Sector', value: 'Health' },
      { label: 'Location', value: 'North-west London' },
      { label: 'With us for', value: 'Over 6 years (since 2019)' },
      { label: 'Cleaning hours', value: '52.5 hours / week' },
      { label: 'Schedule', value: 'Morning, afternoon & evening (Mon–Fri)' },
    ],
    story: [
      {
        id: 'the-client',
        heading: 'The client',
        body: 'Vitabiotics is the vitamin company behind Wellwoman and Pregnacare. Its head office is in north-west London.',
      },
      {
        id: 'the-brief',
        heading: 'The brief',
        body: 'Keep a busy head office clean all day, with reception, kitchens, toilets and meeting rooms always ready.',
      },
      {
        id: 'what-we-do',
        heading: 'What we do',
        body: 'Three cleaners cover the morning, afternoon and evening, Monday to Friday. Together that is 52.5 hours of cleaning a week.',
      },
      {
        id: 'the-result',
        heading: 'The result',
        body: 'We have cleaned for Vitabiotics since 2019. In 2020 they added their Hemel Hempstead warehouse. In 2025 the head office moved from two cleaning shifts a day to three.',
      },
    ],
    quote: {
      text: 'Consistent, high-quality cleaning and a responsive account team. Issues are rare — and fixed the same day when they arise.',
    },
    highlights: [
      'Cleaning for Vitabiotics since 2019',
      'Added Hemel Hempstead warehouse in 2020',
      'Scaled from two to three daily shifts in 2025 (52.5 hrs/week)',
    ],
  },
  {
    slug: 'lovable',
    client: 'Lovable',
    sector: 'AI and tech',
    location: 'Clerkenwell',
    shortTitle: 'Lovable',
    cardTitle: 'A new AI office, cleaned from day one',
    cardSummary:
      '12,000 sq ft, two floors and 10 washrooms, cleaned at lunchtime and in the evening.',
    withUsFor: 'Since October 2026',
    metaTitle: 'Lovable Case Study | AI & Tech Office Cleaning | Dazzle',
    metaDescription:
      'How Dazzle London launched office cleaning from day one for Lovable’s new 12,000 sq ft AI headquarters in Clerkenwell.',
    heroImage: {
      src: '/assets/case-studies/lovable-1-open-plan-office.jpg',
      alt: 'Open-plan tech office space (illustrative stock photo)',
      caption: 'Open-plan workspace (stock photo for illustration).',
    },
    photos: [
      {
        src: '/assets/case-studies/lovable-1-open-plan-office.jpg',
        alt: 'Open-plan tech office space (illustrative stock photo)',
        caption: 'Two floors totalling 12,000 sq ft.',
      },
      {
        src: '/assets/case-studies/lovable-2-desks.jpg',
        alt: 'Modern office desks and workstations (illustrative stock photo)',
        caption: 'Daily care for a fast-growing team.',
      },
      {
        src: '/assets/case-studies/lovable-3-kitchen.jpg',
        alt: 'Contemporary office kitchen (illustrative stock photo)',
        caption: 'Lunchtime and evening resets including supplies.',
      },
    ],
    stockPhotoNote:
      'Stock photos for illustration. They do not show the real office.',
    facts: [
      { label: 'Client', value: 'Lovable' },
      { label: 'Sector', value: 'AI and tech' },
      { label: 'Location', value: 'Clerkenwell' },
      { label: 'Office size', value: '12,000 sq ft (2 floors, 10 washrooms)' },
      { label: 'With us for', value: 'Since October 2026' },
      { label: 'Cleaning hours', value: '47.5 hours / week (up from 40)' },
    ],
    story: [
      {
        id: 'the-client',
        heading: 'The client',
        body: 'Lovable is an AI company. People use its product to build apps and websites.',
      },
      {
        id: 'the-brief',
        heading: 'The brief',
        body: 'Look after a new 12,000 sq ft London office, with two floors, 10 washrooms and a growing team.',
      },
      {
        id: 'what-we-do',
        heading: 'What we do',
        body: 'One cleaner works at lunchtime and up to three work in the evening, Monday to Friday. We also supply the cleaning products and materials.',
      },
      {
        id: 'the-result',
        heading: 'The result',
        body: 'We started in October 2026. Within a week, Lovable’s cleaning went up from 40 to 47.5 hours a week, with a third evening cleaner three days a week.',
      },
    ],
    pendingQuoteNote: 'Client testimonial coming soon.',
    highlights: [
      'Mobilised from day one in October 2026',
      '12,000 sq ft across two floors and 10 washrooms',
      'Rapidly scaled from 40 to 47.5 hours/week within the first week',
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export function getRelatedCaseStudies(slug: string): CaseStudy[] {
  return CASE_STUDIES.filter((item) => item.slug !== slug);
}

export function getAdjacentCaseStudies(slug: string): {
  prev: CaseStudy | null;
  next: CaseStudy | null;
} {
  const idx = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? CASE_STUDIES[idx - 1] : null,
    next: idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null,
  };
}
