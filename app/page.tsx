import '@/styles/home.css';
import { Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  CaseStudiesSection,
  EsgSection,
  FaqSection,
  HappyPeopleSection,
  HeroSection,
  HowItWorksSection,
  IndustriesSection,
  InsightsSection,
  LocationsSection,
  PeopleSection,
  PriceCalculator,
  QuoteSection,
  ReviewsSection,
  ServicesSection,
  StatsLogosSection,
  TechPortalSection,
  WhyDifferentSection,
} from '@/components/home';

export default function HomePage() {
  return (
    <>
      <Header variant="overlay" />
      <main id="top">
        <HeroSection />
        <EsgSection />
        <StatsLogosSection />
        <ServicesSection />
        <TechPortalSection />
        <WhyDifferentSection />
        <HappyPeopleSection />
        <PeopleSection />
        <IndustriesSection />
        <LocationsSection />
        <CaseStudiesSection />
        <HowItWorksSection />
        <ReviewsSection />
        <section className="section section--blush" id="pricing">
          <div className="container">
            <PriceCalculator mode="hero" />
          </div>
        </section>
        <FaqSection />
        <InsightsSection />
        <QuoteSection />
      </main>
      <Footer showTrustStrip={false} />
      <ScrollReveal />
    </>
  );
}
