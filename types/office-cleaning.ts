export type ProgrammeCategory = 'all' | 'workspace' | 'hygiene' | 'specialist';

export type ProgrammeIconKey =
  | 'daily'
  | 'desk'
  | 'kitchen'
  | 'washroom'
  | 'carpet'
  | 'floor'
  | 'window'
  | 'waste';

export type WhyPillarIconKey =
  | 'manager'
  | 'team'
  | 'audit'
  | 'schedule'
  | 'rapid'
  | 'compliance';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type HeroZoneId = 'desks' | 'kitchens' | 'washrooms' | 'floors';

export interface OfficeImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  focal?: 'center' | 'portrait';
}

export interface OfficeHeroZone {
  id: HeroZoneId;
  label: string;
  badge: string;
  title: string;
  detail: string;
  metric: string;
  image: OfficeImageAsset;
}

export interface OfficeHeroData {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  trustPills: string[];
  zones: OfficeHeroZone[];
}

export interface OfficeWhyPillar {
  id: string;
  iconKey: WhyPillarIconKey;
  badge?: string;
  metric?: string;
  title: string;
  description: string;
  highlights?: string[];
  footerNote?: string;
}

export interface OfficeWhyAnchorCard {
  eyebrow: string;
  liveAuditScore: string;
  liveAuditLabel: string;
  auditBadges: string[];
  image: OfficeImageAsset;
  features: OfficeWhyPillar[];
}

export interface OfficeWhyChooseData {
  eyebrow: string;
  title: string;
  lead: string;
  bridgeNote: string;
  anchorCard: OfficeWhyAnchorCard;
  pillars: OfficeWhyPillar[];
}

export interface OfficeProgrammeFilter {
  id: ProgrammeCategory;
  label: string;
}

export interface OfficeProgrammeItem {
  id: string;
  category: Exclude<ProgrammeCategory, 'all'>;
  categoryLabel: string;
  tag: string;
  iconKey: ProgrammeIconKey;
  title: string;
  description: string;
  highlights: string[];
  image: OfficeImageAsset;
}

export interface OfficeProgrammesData {
  eyebrow: string;
  title: string;
  subtitle: string;
  filters: OfficeProgrammeFilter[];
  programmes: OfficeProgrammeItem[];
}

export interface OfficeReadinessCard {
  id: string;
  time: string;
  title: string;
  status: string;
  detail: string;
}

export interface OfficeFocusItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface OfficeProductivityData {
  eyebrow: string;
  title: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  showcaseImage: OfficeImageAsset;
  readinessCards: OfficeReadinessCard[];
  items: OfficeFocusItem[];
}

export interface OfficeGovernancePoint {
  title: string;
  detail: string;
}

export interface OfficeGovernanceBlock {
  eyebrow: string;
  title: string;
  description: string;
  closingNote: string;
  points: OfficeGovernancePoint[];
}

export interface OfficeComplianceSustainabilityData {
  compliance: OfficeGovernanceBlock;
  sustainability: OfficeGovernanceBlock;
  ctaLabel: string;
  ctaHref: string;
}

export interface OfficeMultiSiteItem {
  id: string;
  title: string;
  description: string;
}

export interface OfficeDifferentiatorItem {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface OfficeMultiSiteData {
  eyebrow: string;
  title: string;
  lead: string;
  galleryImages: OfficeImageAsset[];
  capabilities: OfficeMultiSiteItem[];
  differentiatorsTitle: string;
  differentiatorsSubtitle: string;
  differentiators: OfficeDifferentiatorItem[];
}

export interface OfficeEstimateData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  sizeLabel: string;
  minLabel: string;
  maxLabel: string;
  daysLabel: string;
  extrasLabel: string;
  outputLabel: string;
  perMonthSuffix: string;
  note: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface OfficeFaqItem {
  question: string;
  answer: string;
}

export interface OfficeFaqData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: OfficeFaqItem[];
}

export interface OfficeQuoteProof {
  valuePrefix?: string;
  value: string;
  valueSuffix?: string;
  stars?: string;
  starsColor?: 'gold' | 'emerald';
  label: string;
}

export interface OfficeQuoteData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
  emailDisplay: string;
  emailHref: string;
  formTitle: string;
  formSubtitle: string;
  defaultScope: string;
  scopeOptions: string[];
  submitLabel: string;
  successMessage: string;
  validationErrorMessage: string;
  emailErrorMessage: string;
  proofs: OfficeQuoteProof[];
}
