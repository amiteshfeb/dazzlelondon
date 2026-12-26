export type ServiceCategory = 'cleaning' | 'auxiliary';

export interface ServiceInclusion {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceEntry {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  categoryLabel: string;
  badge?: string;
  hasDedicatedRoute?: boolean;
  heroEyebrow: string;
  summary: string;
  lead: string;
  heroImage: {
    src: string;
    alt: string;
  };
  iconSrc: string;
  startingFrom: string;
  responseSla: string;
  mobilisation: string;
  trustPills: string[];
  inclusions: ServiceInclusion[];
  deliverables: string[];
  sectorsServed: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface ServicesOverviewCategoryBlock {
  id: ServiceCategory;
  label: string;
  tagline: string;
  count: number;
}

export interface ServicesOverviewStandard {
  iconSrc: string;
  title: string;
  description: string;
}

export interface ServicesOverviewData {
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
  categoryBlocks: ServicesOverviewCategoryBlock[];
  standards: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ServicesOverviewStandard[];
  };
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}
