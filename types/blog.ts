export type BlogCategorySlug =
  | 'office-cleaning'
  | 'costs-procurement'
  | 'esg-wellbeing'
  | 'sector-guides';

export interface BlogCategory {
  slug: BlogCategorySlug;
  label: string;
  description: string;
}

export interface BlogTag {
  slug: string;
  label: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
  avatarSrc: string;
}

export type BlogHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export type BlogParagraphSection =
  | {
      type: 'paragraph';
      id?: string;
      heading?: undefined;
      headingLevel?: BlogHeadingLevel;
      body: string[];
    }
  | {
      type: 'paragraph';
      id: string;
      heading: string;
      headingLevel?: BlogHeadingLevel;
      body: string[];
    };

export interface BlogListSection {
  type: 'list';
  id: string;
  heading: string;
  headingLevel?: BlogHeadingLevel;
  ordered?: boolean;
  intro?: string;
  items: {
    title?: string;
    text: string;
  }[];
}

export interface BlogCalloutSection {
  type: 'callout';
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface BlogChecklistSection {
  type: 'checklist';
  id: string;
  heading: string;
  items: string[];
}

export type BlogContentSection =
  | BlogParagraphSection
  | BlogListSection
  | BlogCalloutSection
  | BlogChecklistSection;

export interface BlogPost {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: BlogCategorySlug;
  categoryLabel: string;
  tags: string[];
  publishedAt: string;
  dateDisplay: string;
  readTimeMinutes: number;
  author: BlogAuthor;
  heroImage: {
    src: string;
    alt: string;
  };
  keyTakeaways: string[];
  sections: BlogContentSection[];
  relatedSlugs: string[];
  metaTitle: string;
  metaDescription: string;
}
