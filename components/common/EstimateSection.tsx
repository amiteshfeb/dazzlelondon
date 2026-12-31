import { PriceCalculator } from '@/components/home/PriceCalculator';

export interface EstimateSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function EstimateSection({
  id = 'pricing',
  eyebrow = 'Instant monthly guide',
  title = 'Estimate your London office cleaning cost',
  subtitle = 'Adjust your office size, weekly cleaning visits, and optional extras for a transparent monthly estimate.',
  className = '',
}: EstimateSectionProps) {
  return (
    <section
      className={`section section--blush ${className}`.trim()}
      id={id}
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        <PriceCalculator mode="hero" />
      </div>
    </section>
  );
}
