import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import '@/styles/pages/blog.css';
import { BlogDirectory } from '@/components/blog';
import { Button, Footer, Header, HeroSocialLinks } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  BLOG_TAGS,
  getBlogCategoryBySlug,
  getBlogTagBySlug,
} from '@/data/blog';

export const metadata: Metadata = {
  title: 'Insights & Workplace Cleaning Blog',
  description:
    'London commercial cleaning guides, 2026 pricing benchmarks, ESG compliance checklists, daytime porter playbooks, and sector insights from Dazzle London.',
  alternates: {
    canonical: '/blog/',
  },
  openGraph: {
    title: 'Insights & Workplace Cleaning Blog | Dazzle',
    description:
      'London commercial cleaning guides, 2026 pricing benchmarks, ESG compliance checklists, and workplace wellbeing insights.',
    url: '/blog/',
    siteName: 'Dazzle London',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/assets/img_e88a280c.webp',
        alt: 'Dazzle London commercial cleaning insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights & Workplace Cleaning Blog | Dazzle',
    description:
      'London commercial cleaning guides, 2026 pricing benchmarks, ESG compliance checklists, and workplace wellbeing insights.',
    images: ['/assets/img_e88a280c.webp'],
  },
};

const POSITIVE_INT_RE = /^[1-9]\d*$/;

function pickSingleParam(
  value: string | string[] | undefined
): string | undefined {
  if (typeof value === 'string') return value;
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
  return undefined;
}

function BlogDirectoryFallback() {
  return (
    <section className="section bl-section" id="blog-directory">
      <div className="container">
        <div className="bl-loading-box">Loading London workplace articles…</div>
      </div>
    </section>
  );
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawCategory = pickSingleParam(resolvedSearchParams.category);
  const rawTag = pickSingleParam(resolvedSearchParams.tag);
  const rawPage = pickSingleParam(resolvedSearchParams.page);

  const initialCategory =
    rawCategory && getBlogCategoryBySlug(rawCategory) ? rawCategory : 'all';
  const initialTag = rawTag && getBlogTagBySlug(rawTag) ? rawTag : 'all';
  const initialPage =
    rawPage && POSITIVE_INT_RE.test(rawPage)
      ? Number.parseInt(rawPage, 10)
      : 1;

  return (
    <>
      <Header variant="solid" ctaHref="/contactus/" />
      <main id="top">
        <section className="page-hero bl-hero">
          <div className="container">
            <div className="page-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Blog</span>
              </nav>

              <span className="eyebrow">Insights &amp; London Guides</span>
              <h1>Workplace Cleaning, ESG &amp; London Office Insights</h1>
              <p>
                Transparent pricing benchmarks, ESG audit checklists, daytime
                porterage playbooks, and sector cleaning protocols for London
                workplace leaders.
              </p>

              <div className="bl-hero-actions">
                <Button variant="primary" href="/contactus/" showArrow>
                  Get a Free Quote
                </Button>
                <Button variant="outline" href="#blog-directory" showArrow>
                  Browse All Guides
                </Button>
              </div>
              <HeroSocialLinks />
            </div>
          </div>
        </section>

        <Suspense fallback={<BlogDirectoryFallback />}>
          <BlogDirectory
            posts={BLOG_POSTS}
            categories={BLOG_CATEGORIES}
            tags={BLOG_TAGS}
            initialCategory={initialCategory}
            initialTag={initialTag}
            initialPage={initialPage}
          />
        </Suspense>

        <section className="section section--plum bl-section" id="blog-cta">
          <div className="container">
            <div className="bl-cta-box">
              <div>
                <span className="eyebrow">90-Day Performance Guarantee</span>
                <h2>Ready for cleaner, ESG-compliant London offices?</h2>
                <p>
                  Tell us about your premises and receive a transparent,
                  itemised monthly quote within 30 minutes—with mobilisation in
                  7 working days or less.
                </p>
              </div>

              <div className="bl-cta-actions">
                <Button variant="primary" href="/contactus/" showArrow>
                  Get a Free Quote
                </Button>
                <Button variant="outline" href="/services" showArrow>
                  Explore Services
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
