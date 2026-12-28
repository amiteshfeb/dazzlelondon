import { LOCATIONS_CATALOG } from '@/data/locations';
import { CONTACT_INFO } from '@/data/navigation';
import { SERVICES_CATALOG } from '@/data/services';
import type { ContactPageData } from '@/types/contact';

export const CONTACT_PAGE_DATA: ContactPageData = {
  metaTitle: 'Contact Us | Get a Free Quote Within 30 Minutes',
  metaDescription:
    'Contact Dazzle London for commercial cleaning, office cleaning, and workplace wellbeing quotes. London HQ & Birmingham regional hub — responded to within 30 minutes.',
  hero: {
    eyebrow: 'Quotes responded to within 30 minutes',
    title: 'Let’s talk about your workplace',
    lead: "Tell us about your premises and schedule and our London operations team will reply within 30 minutes with a clear, tailored quote — zero hard sell and no hidden charges.",
  },
  channels: {
    phoneDisplay: CONTACT_INFO.phoneDisplay,
    phoneHref: CONTACT_INFO.phoneHref,
    emailDisplay: CONTACT_INFO.emailDisplay,
    emailHref: CONTACT_INFO.emailHref,
    responseSla: 'Under 30 minutes (Mon–Fri, 08:00–18:30)',
    serviceHours: 'Cleaning operations 24/7 across London & UK hubs',
  },
  offices: [
    {
      id: 'london-hq',
      badge: 'Headquarters',
      title: 'London HQ — Shoreditch',
      address: CONTACT_INFO.offices[0],
      hours: 'Mon–Fri · 08:00–18:30 (Ops support 24/7)',
      coverageNote:
        'Serving City, Shoreditch, West End, Canary Wharf, Holborn, King’s Cross, South London, Stratford & Greater London.',
    },
    {
      id: 'birmingham-hub',
      badge: 'Regional Hub',
      title: 'Birmingham Office — West Midlands',
      address: CONTACT_INFO.offices[1],
      hours: 'Mon–Fri · 08:30–17:30 (Ops support 24/7)',
      coverageNote:
        'Supporting Colmore Business District, Brindleyplace, Jewellery Quarter & regional Midlands estates alongside Manchester and Leeds.',
    },
  ],
  form: {
    title: 'A few details, then we’ll take it from here',
    subtitle: 'No spam. No pushy sales calls. Just an honest, itemised quote from our team.',
    submitLabel: 'Get a Free Quote',
    successMessage: 'Thank you! Our London team will respond within 30 minutes.',
    validationErrorMessage: 'Please complete all required fields before submitting your enquiry.',
    emailErrorMessage: 'Please enter a valid work email address so we can reply.',
    serviceOptions: SERVICES_CATALOG.map((service) => ({
      value: service.slug,
      label: service.title,
    })),
    locationOptions: LOCATIONS_CATALOG.map((location) => ({
      value: location.slug,
      label:
        location.kind === 'uk-hub'
          ? `${location.name} (${location.hq ? 'London HQ' : location.regionLabel})`
          : `${location.name} · ${location.postcodes.split('·')[0].trim()}`,
    })),
  },
  proofs: [
    {
      stars: '★★★★★',
      starsColor: '#fbbf24',
      value: '4.8',
      valueSuffix: '/5',
      label: '108 Google reviews',
    },
    {
      stars: '★★★★★',
      starsColor: '#34d399',
      value: '4.9',
      valueSuffix: '/5',
      label: 'Trustpilot rating',
    },
    {
      value: '500+',
      label: 'London businesses served',
    },
    {
      valuePrefix: 'Est.',
      value: '2011',
      label: '14+ years in London',
    },
    {
      value: '30',
      valueSuffix: 'mins',
      label: 'Quote response time',
    },
  ],
  faqs: {
    eyebrow: 'Before You Enquire',
    title: 'Quick answers about quoting & mobilisation',
    items: [
      {
        question: 'How quickly will I hear back after submitting the contact form?',
        answer:
          'During business hours (Mon–Fri, 08:00–18:30), our London team responds within 30 minutes with initial guidance and survey availability.',
      },
      {
        question: 'Is a site survey free and without obligation?',
        answer:
          'Yes. Every site survey is completely free and produces a written cleaning specification plus a fixed, itemised monthly quote with zero obligation.',
      },
      {
        question: 'How fast can you start a new cleaning contract after approval?',
        answer:
          'Our Governance and Operations teams typically complete RAMS, vetting, and team mobilisation in 7 working days or less.',
      },
      {
        question: 'Can I request a multi-service or multi-site quote in one enquiry?',
        answer:
          'Yes — select your primary service and location above and mention extra sites, daytime porters, consumables, or wellbeing options in the message box.',
      },
    ],
  },
};
