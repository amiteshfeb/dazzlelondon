import type { Metadata } from 'next';
import '@/styles/home.css';
import '@/styles/pages/office-cleaning.css';
import { Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  OfficeComplianceSustainabilitySection,
  OfficeEstimateSection,
  OfficeFaqSection,
  OfficeHeroSection,
  OfficeMultiSiteSection,
  OfficeProductivitySection,
  OfficeProgrammesSection,
  OfficeQuoteSection,
  OfficeWhyChooseSection,
} from '@/components/office-cleaning';

export const metadata: Metadata = {
  title: 'Office Cleaning London',
  description:
    'Professional, reliable, and sustainable office cleaning services across London. Dedicated Real Living Wage teams, live digital audits, £10M cover, and mobilisation in 7 working days or less.',
  alternates: {
    canonical: '/services/office-cleaning-london/',
  },
  openGraph: {
    title: 'Office Cleaning London | Dazzle',
    description:
      'Professional, reliable, and sustainable office cleaning services across London. Dedicated Real Living Wage teams, live digital audits, and transparent monthly pricing.',
    url: '/services/office-cleaning-london/',
    images: [
      {
        url: '/assets/office-cleaning-london-team.webp',
        width: 720,
        height: 405,
        alt: 'Dazzle London office cleaning team wiping a glass-walled workspace desk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Office Cleaning London | Dazzle',
    description:
      'Professional, reliable, and sustainable office cleaning services across London. Dedicated Real Living Wage teams, live digital audits, and transparent monthly pricing.',
    images: ['/assets/office-cleaning-london-team.webp'],
  },
};

const OFFICE_CLEANING_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Office Cleaning London',
  url: 'https://dazzle.london/services/office-cleaning-london',
  provider: {
    '@type': 'LocalBusiness',
    name: 'Dazzle London',
    url: 'https://dazzle.london',
    telephone: '+442035519997',
    email: 'hello@dazzle.london',
  },
  areaServed: 'London',
  image: [
    {
      '@type': 'ImageObject',
      url: 'https://dazzle.london/assets/office-cleaning-london-team.webp',
      width: 720,
      height: 405,
      caption: 'Dazzle London office cleaning team sanitising a glass-walled workspace desk',
    },
    {
      '@type': 'ImageObject',
      url: 'https://dazzle.london/assets/office-cleaning-london-operative.webp',
      width: 618,
      height: 348,
      caption: 'Consistent, site-trained Dazzle London office cleaning operative',
    },
    {
      '@type': 'ImageObject',
      url: 'https://dazzle.london/assets/office-boardroom-cleaning-london.webp',
      width: 453,
      height: 287,
      caption: 'Client-ready London office boardroom presentation before 08:30 AM',
    },
    {
      '@type': 'ImageObject',
      url: 'https://dazzle.london/assets/multi-site-london-offices.webp',
      width: 454,
      height: 340,
      caption: 'Multi-site office cleaning coverage across London commercial districts',
    },
  ],
};

export default function OfficeCleaningLondonPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(OFFICE_CLEANING_JSON_LD).replace(/</g, '\\u003c'),
        }}
      />
      <Header variant="solid" ctaHref="#quote" ctaLabel="Get a Quote" />
      <main id="top">
        <OfficeHeroSection />
        <OfficeWhyChooseSection />
        <OfficeProgrammesSection />
        <OfficeProductivitySection />
        <OfficeComplianceSustainabilitySection />
        <OfficeMultiSiteSection />
        <OfficeEstimateSection />
        <OfficeFaqSection />
        <OfficeQuoteSection />
      </main>
      <Footer showTrustStrip={false} />
      <ScrollReveal />
    </>
  );
}
