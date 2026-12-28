'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useRef } from 'react';
import { BlogCard } from '@/components/blog/BlogCard';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  BLOG_TAGS,
  POSTS_PER_PAGE,
} from '@/data/blog';
import type { BlogCategory, BlogCategorySlug, BlogPost, BlogTag } from '@/types/blog';

export interface BlogDirectoryProps {
  posts?: BlogPost[];
  categories?: BlogCategory[];
  tags?: BlogTag[];
  initialCategory?: string;
  initialTag?: string;
  initialPage?: number;
}

const POSITIVE_INT_RE = /^[1-9]\d*$/;

function parsePageParam(value: string | null | undefined): number {
  if (!value || !POSITIVE_INT_RE.test(value)) {
    return 1;
  }
  return Number.parseInt(value, 10);
}

export function BlogDirectory({
  posts = BLOG_POSTS,
  categories = BLOG_CATEGORIES,
  tags = BLOG_TAGS,
}: BlogDirectoryProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname() || '/blog';

  const sectionRef = useRef<HTMLElement | null>(null);
  const prevButtonRef = useRef<HTMLButtonElement | null>(null);
  const nextButtonRef = useRef<HTMLButtonElement | null>(null);
  const pageButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const rawCategory = searchParams.get('category') ?? undefined;
  const rawTag = searchParams.get('tag') ?? undefined;
  const rawPage = searchParams.get('page') ?? undefined;

  const activeCategory: BlogCategorySlug | 'all' =
    rawCategory && categories.some((cat) => cat.slug === rawCategory)
      ? (rawCategory as BlogCategorySlug)
      : 'all';

  const activeTag: string =
    rawTag && tags.some((tag) => tag.slug === rawTag) ? rawTag : 'all';

  const parsedPage = parsePageParam(rawPage);

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'all' || post.category === activeCategory;
    const matchesTag = activeTag === 'all' || post.tags.includes(activeTag);
    return matchesCategory && matchesTag;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(Math.max(1, parsedPage), totalPages);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  const postsMatchingActiveTag =
    activeTag === 'all'
      ? posts
      : posts.filter((post) => post.tags.includes(activeTag));

  const hasActiveFilter = activeCategory !== 'all' || activeTag !== 'all';
  const rangeStart = filteredPosts.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = startIndex + paginatedPosts.length;
  const statusText =
    filteredPosts.length === 0
      ? 'No articles match the selected filters'
      : `Showing ${rangeStart}–${rangeEnd} of ${filteredPosts.length} ${
          filteredPosts.length === 1 ? 'article' : 'articles'
        }`;

  const activeCategoryMeta =
    activeCategory === 'all'
      ? null
      : (categories.find((cat) => cat.slug === activeCategory) ?? null);

  const updateUrlParams = (
    nextCategory: BlogCategorySlug | 'all',
    nextTag: string,
    nextPage: number
  ) => {
    const params = new URLSearchParams();
    if (nextCategory !== 'all') {
      params.set('category', nextCategory);
    }
    if (nextTag !== 'all') {
      params.set('tag', nextTag);
    }
    if (nextPage > 1) {
      params.set('page', String(nextPage));
    }
    const qs = params.toString();
    const nextUrl = qs ? `${pathname}?${qs}` : pathname;
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', nextUrl);
    }
  };

  const handleCategorySelect = (nextCategory: BlogCategorySlug | 'all') => {
    updateUrlParams(nextCategory, activeTag, 1);
  };

  const handleTagSelect = (nextTag: string) => {
    updateUrlParams(activeCategory, nextTag, 1);
  };

  const handleResetFilters = () => {
    updateUrlParams('all', 'all', 1);
  };

  const handlePageSelect = (
    nextPage: number,
    source: 'prev' | 'next' | 'number'
  ) => {
    const targetPage = Math.min(Math.max(1, nextPage), totalPages);
    if (targetPage === currentPage) return;

    updateUrlParams(activeCategory, activeTag, targetPage);

    const sectionEl = sectionRef.current;
    if (sectionEl) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      sectionEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }

    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        if (source === 'prev' && targetPage === 1) {
          pageButtonRefs.current[1]?.focus({ preventScroll: true });
        } else if (source === 'next' && targetPage === totalPages) {
          pageButtonRefs.current[targetPage]?.focus({ preventScroll: true });
        } else if (source === 'number') {
          pageButtonRefs.current[targetPage]?.focus({ preventScroll: true });
        } else if (source === 'prev') {
          prevButtonRef.current?.focus({ preventScroll: true });
        } else {
          nextButtonRef.current?.focus({ preventScroll: true });
        }
      });
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <section
      ref={sectionRef}
      className="section bl-section"
      suppressHydrationWarning
      id="blog-directory"
      aria-labelledby="blog-directory-heading"
    >
      <div className="container">
        <div className="section-head bl-directory-head">
          <span className="eyebrow">Workplace Intelligence</span>
          <h2 id="blog-directory-heading">
            {activeCategoryMeta
              ? activeCategoryMeta.label
              : 'All London Cleaning & Workplace Guides'}
          </h2>
          <p>
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Practical pricing benchmarks, ESG compliance checklists, daytime porter playbooks, and sector cleaning guides written by our London operations team.'}
          </p>
        </div>

        <div className="bl-controls">
          <div
            className="bl-category-bar"
            role="group"
            aria-label="Filter articles by category"
          >
            <button
              type="button"
              className={
                activeCategory === 'all'
                  ? 'bl-filter-btn is-active'
                  : 'bl-filter-btn'
              }
              aria-pressed={activeCategory === 'all'}
              onClick={() => handleCategorySelect('all')}
            >
              <span>All Articles</span>
              <span className="bl-filter-count">
                {postsMatchingActiveTag.length}
              </span>
            </button>

            {categories.map((cat) => {
              const isActive = activeCategory === cat.slug;
              const count = postsMatchingActiveTag.filter(
                (post) => post.category === cat.slug
              ).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  className={
                    isActive ? 'bl-filter-btn is-active' : 'bl-filter-btn'
                  }
                  aria-pressed={isActive}
                  onClick={() => handleCategorySelect(cat.slug)}
                >
                  <span>{cat.label}</span>
                  <span className="bl-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div
            className="bl-tag-bar"
            role="group"
            aria-label="Filter articles by topic tag"
          >
            <span className="bl-tag-label">Topics:</span>
            <button
              type="button"
              className={
                activeTag === 'all' ? 'bl-tag-btn is-active' : 'bl-tag-btn'
              }
              aria-pressed={activeTag === 'all'}
              onClick={() => handleTagSelect('all')}
            >
              All Topics
            </button>

            {tags.map((tag) => {
              const isActive = activeTag === tag.slug;
              return (
                <button
                  key={tag.slug}
                  type="button"
                  className={
                    isActive ? 'bl-tag-btn is-active' : 'bl-tag-btn'
                  }
                  aria-pressed={isActive}
                  onClick={() => handleTagSelect(tag.slug)}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>

          <div className="bl-status-bar">
            <p className="bl-status-text" aria-live="polite">
              {statusText}
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                className="bl-clear-btn"
                onClick={handleResetFilters}
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {paginatedPosts.length === 0 ? (
          <div className="bl-empty" role="region" aria-label="No matching articles">
            <h3>No articles match the selected filters</h3>
            <p>
              No guides currently match both this category and topic tag. Reset
              your filters to browse all {posts.length} London workplace
              cleaning articles.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--sm bl-empty-reset"
              onClick={handleResetFilters}
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="bl-grid">
            {paginatedPosts.map((post, index) => (
              <BlogCard
                key={post.slug}
                post={post}
                priority={currentPage === 1 && index < 3}
              />
            ))}
          </div>
        )}

        {filteredPosts.length > 0 && totalPages > 1 && (
          <nav className="bl-pagination" aria-label="Blog pagination">
            <button
              ref={prevButtonRef}
              type="button"
              className="bl-page-btn bl-page-nav"
              disabled={currentPage <= 1}
              onClick={() => handlePageSelect(currentPage - 1, 'prev')}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14.25 9H3.75M8.25 4.5L3.75 9L8.25 13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Previous</span>
            </button>

            <div className="bl-page-numbers">
              {pageNumbers.map((page) => {
                const isCurrent = page === currentPage;
                return (
                  <button
                    key={page}
                    ref={(el) => {
                      pageButtonRefs.current[page] = el;
                    }}
                    type="button"
                    className={
                      isCurrent
                        ? 'bl-page-btn bl-page-num is-active'
                        : 'bl-page-btn bl-page-num'
                    }
                    aria-label={`Page ${page}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handlePageSelect(page, 'number')}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              ref={nextButtonRef}
              type="button"
              className="bl-page-btn bl-page-nav"
              disabled={currentPage >= totalPages}
              onClick={() => handlePageSelect(currentPage + 1, 'next')}
            >
              <span>Next</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
