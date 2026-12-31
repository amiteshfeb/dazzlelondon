import { EstimateSection } from '@/components/common';
import { OFFICE_ESTIMATE_DATA } from '@/data/office-cleaning';

export function OfficeEstimateSection() {
  return (
    <EstimateSection
      id={OFFICE_ESTIMATE_DATA.id}
      eyebrow={OFFICE_ESTIMATE_DATA.eyebrow}
      title={OFFICE_ESTIMATE_DATA.title}
      subtitle={OFFICE_ESTIMATE_DATA.subtitle}
      className="oc-section"
    />
  );
}
