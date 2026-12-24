import { Button } from '@/components/common';
import { INSIGHTS_DATA } from '@/data/home';

export function InsightsSection() {
  return (
    <section className="section section--blush" id={INSIGHTS_DATA.id}>
      <div className="container">
        <div className="insights-header">
          <h2>{INSIGHTS_DATA.title}</h2>
          <Button
            variant="primary"
            size="sm"
            href={INSIGHTS_DATA.ctaHref}
            showArrow
            arrowSize={{ width: 14, height: 14 }}
          >
            {INSIGHTS_DATA.ctaLabel}
          </Button>
        </div>

        <div className="blog-grid">
          {INSIGHTS_DATA.posts.map((post) => (
            <article key={post.title} className="blog-card">
              <img src={post.imageSrc} alt={post.imageAlt} />
              <div className="blog-body">
                <span className="blog-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
