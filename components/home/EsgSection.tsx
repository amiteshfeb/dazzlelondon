import { Button } from '@/components/common';
import { ESG_DATA } from '@/data/home';

export function EsgSection() {
  return (
    <section className="section esg-section">
      <div className="container esg-grid">
        <div className="esg-copy">
          <span className="eyebrow">{ESG_DATA.eyebrow}</span>
          <h2>{ESG_DATA.title}</h2>
          <p>{ESG_DATA.description}</p>
          <Button variant="primary" href={ESG_DATA.ctaHref} showArrow>
            {ESG_DATA.ctaLabel}
          </Button>
        </div>

        <div className="esg-cards">
          {ESG_DATA.cards.map((card) => (
            <div key={card.id} className="esg-card">
              {card.imageSrc ? (
                <img src={card.imageSrc} alt={card.imageAlt ?? card.title} />
              ) : (
                <div className="esg-card-metric">{card.metricText}</div>
              )}
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
