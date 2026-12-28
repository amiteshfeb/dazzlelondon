import { PriceCalculator } from '@/components/home/PriceCalculator';
import { OFFICE_ESTIMATE_DATA } from '@/data/office-cleaning';

export function OfficeEstimateSection() {
  return (
    <section
      className="section section--blush oc-section"
      id={OFFICE_ESTIMATE_DATA.id}
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{OFFICE_ESTIMATE_DATA.eyebrow}</span>
          <h2>{OFFICE_ESTIMATE_DATA.title}</h2>
          <p>{OFFICE_ESTIMATE_DATA.subtitle}</p>
        </div>

        <PriceCalculator mode="hero" />
      </div>
    </section>
  );
}
