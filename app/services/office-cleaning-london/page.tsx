import type { Metadata } from 'next';
import '@/styles/pages/office-cleaning.css';
import '@/styles/home.css';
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
    canonical: '/services/office-cleaning-london',
  },
  openGraph: {
    title: 'Office Cleaning London | Dazzle',
    description:
      'Professional, reliable, and sustainable office cleaning services across London. Dedicated Real Living Wage teams, live digital audits, and transparent monthly pricing.',
    url: '/services/office-cleaning-london',
  },
};

export default function OfficeCleaningLondonPage() {
  return (
    <>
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
      <Footer />
      <ScrollReveal />
    </>
  );
}
