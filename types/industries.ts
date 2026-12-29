export type IndustryCategory = 'corporate' | 'public-retail' | 'specialist';

export interface IndustryChallenge {
  title: string;
  description: string;
}

export interface IndustryProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustryRecommendedService {
  label: string;
  href: string;
}

export interface IndustryEntry {
  slug: string;
  title: string;
  shortTitle: string;
  category: IndustryCategory;
  categoryLabel: string;
  badge?: string;
  heroEyebrow: string;
  summary: string;
  lead: string;
  heroImage: {
    src: string;
    alt: string;
  };
  iconSrc: string;
  scheduleFlexibility: string;
  complianceLevel: string;
  mobilisation: string;
  trustPills: string[];
  challenges: IndustryChallenge[];
  deliverables: string[];
  recommendedServices: IndustryRecommendedService[];
  processSteps: IndustryProcessStep[];
  faqs: IndustryFaqItem[];
  relatedSlugs: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface IndustriesOverviewStandard {
  iconSrc: string;
  title: string;
  description: string;
}

export interface IndustriesOverviewData {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trustPills: string[];
  };
  directoryHeading: {
    eyebrow: string;
    title: string;
    description: string;
  };
  standards: {
    eyebrow: string;
    title: string;
    lead: string;
    items: IndustriesOverviewStandard[];
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}
