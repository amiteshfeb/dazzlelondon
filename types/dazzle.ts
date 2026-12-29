export type MegaMenuKey = 'services' | 'industries' | 'locations' | 'about';

export type NavIconKey =
  | 'office'
  | 'daily'
  | 'commercial'
  | 'daytime'
  | 'communal'
  | 'window'
  | 'carpet'
  | 'handyperson'
  | 'washroom'
  | 'reception'
  | 'wellbeing'
  | 'waste'
  | 'corporate'
  | 'finance'
  | 'legal'
  | 'tech'
  | 'retail'
  | 'hospitality'
  | 'gym'
  | 'coworking'
  | 'property'
  | 'education'
  | 'medical'
  | 'industrial'
  | 'district'
  | 'hub'
  | 'hq'
  | 'people'
  | 'techPortal'
  | 'insights'
  | 'faq'
  | 'shield'
  | 'ev'
  | 'award'
  | 'survey';

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  megaMenuKey?: MegaMenuKey;
}

export type HeaderNavItem = NavItem;

export interface MegaMenuLink {
  label: string;
  href: string;
  description?: string;
  imageSrc?: string;
  badge?: string;
  iconKey?: NavIconKey;
}

export interface MegaMenuCategory {
  id: string;
  label: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  links: MegaMenuLink[];
}

export interface MegaMenuLocationCard {
  city: string;
  region: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  hq?: boolean;
  badge?: string;
  iconKey?: NavIconKey;
}

export interface LondonDistrictNavItem {
  label: string;
  postcodeTag: string;
  href: string;
  description?: string;
  iconKey?: NavIconKey;
}

export interface MegaMenuAboutCard {
  label: string;
  eyebrow: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export interface MegaMenuSpotlightMetric {
  value: string;
  label: string;
}

export interface MegaMenuSpotlight {
  eyebrow: string;
  heading: string;
  body: string;
  primaryCta: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
  metrics?: MegaMenuSpotlightMetric[];
}

export interface MegaMenuOverviewLink {
  label: string;
  href: string;
}

export interface MegaMenuFooterConfig {
  note: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface RatingItem {
  id: 'trustpilot' | 'google';
  score: string;
  label?: string;
  iconSrc: string;
  starSrc?: string;
}

export type SocialIconKey =
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'tiktok'
  | 'messenger'
  | 'whatsapp'
  | 'google-maps';

export interface ContactInfo {
  phoneDisplay: string;
  phoneHref: string;
  emailDisplay: string;
  emailHref: string;
  offices: string[];
  officeAddressLines?: string[][];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  iconKey?: SocialIconKey;
}

export interface FooterMeta {
  logoSrc: string;
  logoAlt: string;
  description: string;
  copyright: string;
  legalLinks: FooterLink[];
}

export interface CalculatorExtra {
  id: string;
  label: string;
  cost: number;
}

export interface CalculatorConfig {
  minSize: number;
  maxSize: number;
  stepSize: number;
  defaultSize: number;
  defaultDays: number;
  dayOptions: number[];
  extras: CalculatorExtra[];
}

export interface CleaningEstimate {
  low: number;
  high: number;
  formattedRange: string;
}

export interface HeroSectionData {
  badge: string;
  title: string;
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  bgImage: { src: string; alt: string };
  trustPills: string[];
  calculator: {
    sizeLabel: string;
    daysLabel: string;
    outputLabel: string;
    perMonthSuffix: string;
    note: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface EsgCardItem {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  metricText?: string;
}

export interface EsgSectionData {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  cards: EsgCardItem[];
}

export interface ClientLogo {
  src: string;
  alt: string;
}

export interface StatCardItem {
  id: string;
  value: string;
  suffix?: string;
  accentOnly?: boolean;
  description: string;
}

export interface StatsLogosSectionData {
  title: string;
  logos: ClientLogo[];
  stats: StatCardItem[];
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  iconSrc: string;
  href: string;
  linkLabel: string;
}

export interface ServicesSectionData {
  id: string;
  title: string;
  subtitle: string;
  services: ServiceCardItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface PortalKpi {
  label: string;
  value: string;
}

export interface PortalSiteRow {
  site: string;
  checkedIn: string;
  checkedOut: string;
  status: string;
}

export interface TechFeatureItem {
  iconSrc: string;
  label: string;
}

export interface TechPortalSectionData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  brandName: string;
  navTabs: string[];
  activeTab: string;
  liveLabel: string;
  kpis: PortalKpi[];
  rows: PortalSiteRow[];
  phone: {
    eyebrow: string;
    time: string;
    site: string;
    badge: string;
    statusLabel: string;
    statusValue: string;
    teamMeta: string;
    ctaLabel: string;
  };
  features: TechFeatureItem[];
}

export interface WhyDifferentItem {
  iconSrc: string;
  title: string;
  description: string;
}

export interface WhyDifferentSectionData {
  title: string;
  lead: string;
  imageSrc: string;
  imageAlt: string;
  items: WhyDifferentItem[];
}

export type HappyBenefitIconKey =
  | 'pay'
  | 'holidays'
  | 'sick'
  | 'training'
  | 'rewards'
  | 'wellbeing';

export interface HappyBenefitItem {
  id: string;
  label: string;
  iconKey: HappyBenefitIconKey;
}

export interface HappyPeopleSectionData {
  titleMain: string;
  titleAccent: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  benefits: HappyBenefitItem[];
}

export interface PersonCardItem {
  imageSrc: string;
  imageAlt: string;
  role: string;
  name: string;
  featured?: boolean;
}

export interface PeopleSectionData {
  id: string;
  eyebrow: string;
  title: string;
  people: PersonCardItem[];
}

export interface IndustryCardItem {
  title: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

export interface IndustriesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  industries: IndustryCardItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface DistrictItem {
  area: string;
  slug: string;
  name: string;
  description: string;
}

export interface LocationsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  defaultArea: string;
  districts: DistrictItem[];
}

export interface CaseStudyItem {
  imageSrc: string;
  imageAlt: string;
  icon: string;
  clientType: string;
  area: string;
  size: string;
  frequency: string;
  duration: string;
  quote: string;
  href?: string;
}

export interface CaseStudiesSectionData {
  eyebrow: string;
  title: string;
  cases: CaseStudyItem[];
}

export interface HowItWorksStep {
  num: string;
  title: string;
  description: string;
}

export interface GuaranteeItem {
  value: string;
  label: string;
}

export interface HowItWorksSectionData {
  eyebrow: string;
  title: string;
  steps: HowItWorksStep[];
  guarantees: GuaranteeItem[];
}

export interface ReviewBadgeItem {
  score: string;
  starsColor: string;
  caption: string;
}

export interface ReviewCardItem {
  author: string;
  quote: string;
}

export interface ReviewsSectionData {
  eyebrow: string;
  title: string;
  badges: ReviewBadgeItem[];
  reviews: ReviewCardItem[];
}

export interface FullPricingSectionData {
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
  note: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export interface BlogPostItem {
  slug: string;
  imageSrc: string;
  imageAlt: string;
  date: string;
  title: string;
  excerpt: string;
}

export interface InsightsSectionData {
  id: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  posts: BlogPostItem[];
}

export interface QuoteProofItem {
  valuePrefix?: string;
  value: string;
  valueSuffix?: string;
  stars?: string;
  starsColor?: string;
  label: string;
}

export interface QuoteSectionData {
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
  serviceOptions: string[];
  submitLabel: string;
  successMessage: string;
  proofs: QuoteProofItem[];
}
