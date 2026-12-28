import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import '@/styles/pages/blog.css';
import '@/styles/pages/blog-detail.css';
import { BlogCard } from '@/components/blog';
import { BlogArticleContent } from '@/components/blog/BlogArticleContent';
import { Button, Footer, Header } from '@/components/common';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import {
  BLOG_POSTS,
  getAdjacentBlogPosts,
  getBlogPostBySlug,
  getBlogTagBySlug,
  getRelatedBlogPosts,
} from '@/data/blog';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return {
    title: {
      absolute: post.metaTitle,
    },
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `/blog/${post.slug}`,
      siteName: 'Dazzle London',
      locale: 'en_GB',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.heroImage.src,
          alt: post.heroImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.heroImage.src],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogPosts(post.slug, 3);
  const { newer, older } = getAdjacentBlogPosts(post.slug);

  const tocItems = post.sections.filter(
    (
      section
    ): section is typeof section & { id: string; heading: string } =>
      'heading' in section &&
      typeof section.heading === 'string' &&
      section.heading.length > 0 &&
      typeof section.id === 'string' &&
      section.id.length > 0
  );

  return (
    <>
      <Header variant="solid" ctaHref="/contact" />
      <main id="top">
        <section className="page-hero bd-hero">
          <div className="container">
            <div className="page-hero-content bd-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog">Blog</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{post.shortTitle}</span>
              </nav>

              <div className="bd-hero-meta-top">
                <Link
                  href={`/blog?category=${post.category}`}
                  className="eyebrow bd-hero-category"
                >
                  {post.categoryLabel}
                </Link>
                <span className="bd-readtime-pill">
                  {post.readTimeMinutes} min read
                </span>
              </div>

              <h1>{post.title}</h1>
              <p className="bd-hero-lead">{post.excerpt}</p>

              <div className="bd-author-strip">
                <div className="bd-author-strip-person">
                  <img
                    src={post.author.avatarSrc}
                    alt={post.author.name}
                    width={48}
                    height={48}
                    className="bd-author-avatar"
                    decoding="async"
                  />
                  <div className="bd-author-strip-text">
                    <span className="bd-author-strip-name">
                      {post.author.name}
                    </span>
                    <span className="bd-author-strip-role">
                      {post.author.role}
                    </span>
                  </div>
                </div>

                <div className="bd-published-meta">
                  <span className="bd-published-label">Published</span>
                  <time
                    className="bd-published-date"
                    dateTime={post.publishedAt}
                  >
                    {post.dateDisplay}
                  </time>
                </div>
              </div>

              {post.tags.length > 0 && (
                <div className="bd-hero-tags" aria-label="Article topic tags">
                  {post.tags.map((tagSlug) => {
                    const tagLabel =
                      getBlogTagBySlug(tagSlug)?.label ?? tagSlug;
                    return (
                      <Link
                        key={tagSlug}
                        href={`/blog?tag=${tagSlug}`}
                        className="bd-hero-tag"
                      >
                        {tagLabel}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section bd-section">
          <div className="container">
            <div className="bd-layout">
              <article className="bd-article">
                <figure className="bd-featured-frame">
                  <div className="bd-featured-img-wrap">
                    <img
                      src={post.heroImage.src}
                      alt={post.heroImage.alt}
                      width={960}
                      height={600}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </figure>

                {post.keyTakeaways.length > 0 && (
                  <section
                    className="bd-takeaways"
                    aria-labelledby="key-takeaways-heading"
                  >
                    <span className="eyebrow">Key Takeaways</span>
                    <h2
                      id="key-takeaways-heading"
                      className="bd-takeaways-heading"
                    >
                      At a glance
                    </h2>
                    <ul className="bd-takeaways-list">
                      {post.keyTakeaways.map((takeaway) => (
                        <li key={takeaway} className="bd-takeaways-item">
                          <span
                            className="bd-takeaways-bullet"
                            aria-hidden="true"
                          />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <BlogArticleContent sections={post.sections} />

                {post.tags.length > 0 && (
                  <div className="bd-article-tags">
                    <span className="bd-article-tags-label">
                      Explore related topics:
                    </span>
                    {post.tags.map((tagSlug) => {
                      const tagLabel =
                        getBlogTagBySlug(tagSlug)?.label ?? tagSlug;
                      return (
                        <Link
                          key={tagSlug}
                          href={`/blog?tag=${tagSlug}`}
                          className="bd-topic-pill"
                        >
                          {tagLabel}
                        </Link>
                      );
                    })}
                  </div>
                )}

                <section
                  className="bd-author-card"
                  aria-label="About the author"
                >
                  <img
                    src={post.author.avatarSrc}
                    alt={post.author.name}
                    width={64}
                    height={64}
                    className="bd-author-card-avatar"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="bd-author-card-body">
                    <span className="bd-author-card-kicker">Written by</span>
                    <h2 className="bd-author-card-name">{post.author.name}</h2>
                    <p className="bd-author-card-role">{post.author.role}</p>
                    <p className="bd-author-card-bio">{post.author.bio}</p>
                  </div>
                </section>

                {(newer || older) && (
                  <nav
                    className="bd-post-nav"
                    aria-label="Article navigation"
                  >
                    {newer && (
                      <Link
                        href={`/blog/${newer.slug}`}
                        className="bd-post-nav-card bd-post-nav-card--prev"
                      >
                        <span className="bd-post-nav-dir">
                          ← Newer article
                        </span>
                        <span className="bd-post-nav-title">
                          {newer.shortTitle}
                        </span>
                      </Link>
                    )}
                    {older && (
                      <Link
                        href={`/blog/${older.slug}`}
                        className="bd-post-nav-card bd-post-nav-card--next"
                      >
                        <span className="bd-post-nav-dir">
                          Older article →
                        </span>
                        <span className="bd-post-nav-title">
                          {older.shortTitle}
                        </span>
                      </Link>
                    )}
                  </nav>
                )}
              </article>

              <aside
                className="bd-sidebar"
                aria-label="Article navigation and related guides"
              >
                {tocItems.length > 0 && (
                  <div className="bd-side-card">
                    <h2 className="bd-side-heading">In this article</h2>
                    <nav aria-label="Table of contents">
                      <ul className="bd-toc-list">
                        {tocItems.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="bd-toc-link"
                            >
                              {item.heading}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                )}

                <div className="bd-side-card">
                  <h2 className="bd-side-heading">Article details</h2>
                  <dl className="bd-facts-list">
                    <div className="bd-fact-row">
                      <dt>Category</dt>
                      <dd>{post.categoryLabel}</dd>
                    </div>
                    <div className="bd-fact-row">
                      <dt>Reading time</dt>
                      <dd>{post.readTimeMinutes} min read</dd>
                    </div>
                    <div className="bd-fact-row">
                      <dt>Published</dt>
                      <dd>
                        <time dateTime={post.publishedAt}>
                          {post.dateDisplay}
                        </time>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="bd-quote-card">
                  <span className="eyebrow">30-Minute Response SLA</span>
                  <h2>Need a tailored London cleaning quote?</h2>
                  <p>
                    Share your square footage and preferred hours—receive an
                    itemised proposal backed by our 90-Day Performance
                    Guarantee.
                  </p>
                  <div className="bd-quote-actions">
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      href="/contact"
                      showArrow
                    >
                      Get a Free Quote
                    </Button>
                    <Link href="/blog" className="bd-quote-secondary">
                      Browse all guides
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section
          className="section section--blush bd-section"
          id="related-articles"
        >
          <div className="container">
            <div className="bd-related-head">
              <div>
                <span className="eyebrow">Related Guides</span>
                <h2>Continue reading</h2>
              </div>
              <Button variant="outline-dark" href="/blog" showArrow>
                View All Articles
              </Button>
            </div>

            <div className="bl-grid">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section--plum bd-section" id="article-cta">
          <div className="container">
            <div className="bd-cta-box">
              <div>
                <span className="eyebrow">SafeContractor Gold · 100% EV</span>
                <h2>Ready to elevate your London workplace standards?</h2>
                <p>
                  Speak with our London operations team for a free site survey
                  and transparent, Real Living Wage proposal within 30 minutes.
                </p>
              </div>
              <div className="bd-cta-actions">
                <Button variant="primary" href="/contact" showArrow>
                  Get a Free Quote
                </Button>
                <Button variant="outline" href="/blog" showArrow>
                  All Blog Guides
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
