import { CASE_STUDIES_DATA } from '@/data/home';

export function CaseStudiesSection() {
  return (
    <section className="section section--dark">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{CASE_STUDIES_DATA.eyebrow}</span>
          <h2>{CASE_STUDIES_DATA.title}</h2>
        </div>

        <div className="case-grid">
          {CASE_STUDIES_DATA.cases.map((item) => (
            <article key={item.imageSrc} className="case-card">
              <div className="case-media">
                <img src={item.imageSrc} alt={item.imageAlt} />
              </div>
              <div className="case-body">
                <div className="case-head">
                  <div className="case-icon" aria-hidden="true">
                    {item.icon}
                  </div>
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
                <p className="case-quote">{item.quote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
