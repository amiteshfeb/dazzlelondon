import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_WHY_CHOOSE_DATA } from '@/data/office-cleaning';
import { WhyPillar3DIcon } from './OfficeCleaning3DArt';

export function OfficeWhyChooseSection() {
  return (
    <section className="section section--blush oc-section oc-why-redesign">
      <div className="container">
        <Reveal className="oc-why-head">
          <span className="eyebrow">{OFFICE_WHY_CHOOSE_DATA.eyebrow}</span>
          <h2>{OFFICE_WHY_CHOOSE_DATA.title}</h2>
          <p>{OFFICE_WHY_CHOOSE_DATA.lead}</p>
          <div className="oc-why-bridge">{OFFICE_WHY_CHOOSE_DATA.bridgeNote}</div>
        </Reveal>

        <Stagger className="oc-why-grid" staggerDelay={0.07}>
          {OFFICE_WHY_CHOOSE_DATA.pillars.map((pillar) => (
            <StaggerItem key={pillar.id}>
              <article className={`oc-clay-card oc-why-card ${pillar.id === 'account-managers' ? 'oc-why-card--feature' : ''}`}>
                <div className="oc-clay-badge" aria-hidden="true">
                  <WhyPillar3DIcon iconKey={pillar.iconKey} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
