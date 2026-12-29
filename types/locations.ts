export type LocationKind = 'uk-hub' | 'london-district';

export type LondonSubRegionId =
  | 'all'
  | 'city'
  | 'central'
  | 'west'
  | 'north'
  | 'east'
  | 'south';

export interface LondonAreaRegion {
  id: LondonSubRegionId;
  label: string;
  count: number;
}

export interface LondonAreaItem {
  slug: string;
  name: string;
  regionId: Exclude<LondonSubRegionId, 'all'>;
  regionLabel: string;
  postcodeHint: string;
  parentDistrictSlug: string;
  href: string;
  quoteHref: string;
}

export interface LocationHighlight {
  title: string;
  description: string;
}

export interface LocationFaqItem {
  question: string;
  answer: string;
}

export interface LocationEntry {
  slug: string;
  name: string;
  regionLabel: string;
  postcodes: string;
  kind: LocationKind;
  hq?: boolean;
  area?: string;
  heroEyebrow: string;
  summary: string;
  lead: string;
  heroImage: {
    src: string;
    alt: string;
  };
  officeAddress?: string;
  localTeamCount: string;
  responseTime: string;
  mobilisation: string;
  keyAreas: string[];
  localHighlights: LocationHighlight[];
  popularServiceSlugs: string[];
  sectors: string[];
  faqs: LocationFaqItem[];
  nearbySlugs: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface LocationsOverviewData {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trustPills: string[];
  };
  ukHubsSection: {
    eyebrow: string;
    title: string;
    description: string;
  };
  londonDistrictsSection: {
    eyebrow: string;
    title: string;
    description: string;
  };
  multiSiteBanner: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
}
