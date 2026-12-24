import { Button } from '@/components/common';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { ESG_DATA } from '@/data/home';

export function EsgSection() {
  return (
    <section className="section esg-section">
      <div className="container esg-grid">
        <Reveal className="esg-copy" x={-16} y={0}>
          <span className="eyebrow">{ESG_DATA.eyebrow}</span>
          <h2>{ESG_DATA.title}</h2>
          <p>{ESG_DATA.description}</p>
          <Button variant="primary" href={ESG_DATA.ctaHref} showArrow>
            {ESG_DATA.ctaLabel}
          </Button>
        </Reveal>

        <Stagger className="esg-cards" staggerDelay={0.08}>
          {ESG_DATA.cards.map((card) => (
            <StaggerItem
              key={card.id}
              className="esg-card"
              whileHover={{ y: -4 }}
            >
              {card.imageSrc ? (
                <img src={card.imageSrc} alt={card.imageAlt ?? card.title} />
              ) : (
                <div className="esg-card-metric">{card.metricText}</div>
              )}
              <h4>{card.title}</h4>
              <p>{card.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
