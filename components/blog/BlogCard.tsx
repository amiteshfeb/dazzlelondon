import Link from 'next/link';
import { getBlogTagBySlug } from '@/data/blog';
import type { BlogPost } from '@/types/blog';

export interface BlogCardProps {
  post: BlogPost;
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  const visibleTags = post.tags.slice(0, 3);

  return (
    <article className="bl-card">
      <div className="bl-card-media">
        <img
          src={post.heroImage.src}
          alt={post.heroImage.alt}
          width={640}
          height={400}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>

      <div className="bl-card-body">
        <div className="bl-card-meta">
          <span className="bl-card-category">{post.categoryLabel}</span>
          <span className="bl-card-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="bl-card-readtime">{post.readTimeMinutes} min read</span>
          <span className="bl-card-meta-sep" aria-hidden="true">
            ·
          </span>
          <time className="bl-card-date" dateTime={post.publishedAt}>
            {post.dateDisplay}
          </time>
        </div>

        <h3 className="bl-card-title">
          <Link href={`/blogs/${post.slug}/`} className="bl-card-title-link">
            {post.title}
          </Link>
        </h3>

        <p className="bl-card-excerpt">{post.excerpt}</p>

        {visibleTags.length > 0 && (
          <ul className="bl-card-tags" aria-label="Article topics">
            {visibleTags.map((tagSlug) => {
              const label = getBlogTagBySlug(tagSlug)?.label ?? tagSlug;
              return (
                <li key={tagSlug} className="bl-card-tag">
                  {label}
                </li>
              );
            })}
          </ul>
        )}

        <div className="bl-card-footer">
          <Link href={`/blogs/${post.slug}/`} className="card-link bl-read-link">
            <span>Read article</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3.75 9H14.25M9.75 4.5L14.25 9L9.75 13.5"
                stroke="currentColor"
                strokeWidth="1.275"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
