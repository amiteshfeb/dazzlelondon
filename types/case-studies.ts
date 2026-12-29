export interface CaseStudyPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyFact {
  label: string;
  value: string;
}

export interface CaseStudyStoryBlock {
  id: string;
  heading: string;
  body: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  location: string;
  cardTitle: string;
  cardSummary: string;
  withUsFor: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: CaseStudyPhoto;
  photos: CaseStudyPhoto[];
  stockPhotoNote: string;
  facts: CaseStudyFact[];
  story: CaseStudyStoryBlock[];
  quote?: {
    text: string;
    attribution?: string;
  };
  pendingQuoteNote?: string;
  highlights: string[];
}
