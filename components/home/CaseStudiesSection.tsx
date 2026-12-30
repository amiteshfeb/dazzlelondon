import Link from 'next/link';
import { Button } from '@/components/common';
import { Reveal, Scroll3D, Stagger, StaggerItem } from '@/components/motion';
import { CASE_STUDIES_DATA } from '@/data/home';

export function CaseStudiesSection() {
  return (
    <section className="section section--blush cases-modern">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{CASE_STUDIES_DATA.eyebrow}</span>
          <h2>{CASE_STUDIES_DATA.title}</h2>
        </Reveal>

        <Scroll3D rotateX={6} y={26}>
          <Stagger className="case-grid" staggerDelay={0.1}>
            {CASE_STUDIES_DATA.cases.map((item) => {
              const card = (
                <article className="case-card">
                  <div className="case-media">
                    <img src={item.imageSrc} alt={item.imageAlt} />
                  </div>
                  <div className="case-body">
                    <div className="case-head">
                      <div>
                        <h3>{item.clientType}</h3>
                        <div className="case-loc">📍 {item.area}</div>
                      </div>
                    </div>
                    <div className="case-meta">
                      <div className="case-row">
                        <span>Size of site</span>
                        <strong>{item.size}</strong>
                      </div>
                      <div className="case-row">
                        <span>How often we clean</span>
                        <strong>{item.frequency}</strong>
                      </div>
                      <div className="case-row">
                        <span>With us for</span>
                        <strong>{item.duration}</strong>
                      </div>
                    </div>
                    <div className="case-quote-mark" aria-hidden="true">
                      “
                    </div>
                    <p className="case-quote">{item.quote}</p>{item.href && <span className="case-read-link">Read case study <span aria-hidden="true">&rarr;</span></span>}
                  </div>
                </article>
              );

              return (
                <StaggerItem
                  key={item.imageSrc}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22 }}
                >
                  {item.href ? (
                    <Link
                      href={item.href}
                      style={{ display: 'block', color: 'inherit', textDecoration: 'none', height: '100%' }}
                    >
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </Scroll3D>

        <div style={{ marginTop: '36px', textAlign: 'center' }}>
          <Button variant="primary" href="/case-studies" showArrow>
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
}
