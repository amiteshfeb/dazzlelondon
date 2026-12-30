import Link from 'next/link';
import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { INSIGHTS_DATA } from '@/data/home';

export function InsightsSection() {
  return (
    <section className="section section--blush" id={INSIGHTS_DATA.id}>
      <div className="container">
        <Reveal className="insights-header">
          <h2>{INSIGHTS_DATA.title}</h2>
          <Button
            variant="primary"
            size="sm"
            href={INSIGHTS_DATA.ctaHref}
            showArrow
          >
            {INSIGHTS_DATA.ctaLabel}
          </Button>
        </Reveal>

        <Stagger className="blog-grid" staggerDelay={0.09}>
          {INSIGHTS_DATA.posts.map((post) => (
            <StaggerItem
              key={post.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <article className="blog-card">
                <img src={post.imageSrc} alt={post.imageAlt} />
                <div className="blog-body">
                  <span className="blog-date">{post.date}</span>
                  <h3>
                    <Link href={`/blogs/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
