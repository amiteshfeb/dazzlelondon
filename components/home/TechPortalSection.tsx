import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { TECH_PORTAL_DATA } from '@/data/home';

const capabilities = [
  ['Workflow automation', 'Connected tasks and reporting', 'M3 6h18M3 12h18M3 18h18M7 3v6M17 9v6M10 15v6'],
  ['Talent & recruitment', 'The right people, supported', 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M17 15l2 2 4-5M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'],
  ['Real-time operations', 'Visibility across every site', 'M3 17l5-6 5 3 7-9M3 21h18M17 5h4v4'],
];

export function TechPortalSection() {
  return (
    <section className="section section--plum tech-modern" id={TECH_PORTAL_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{TECH_PORTAL_DATA.eyebrow}</span>
          <h2>{TECH_PORTAL_DATA.title}</h2>
          <p>{TECH_PORTAL_DATA.description}</p>
        </Reveal>
        <Reveal className="tech-visual-image" y={18}>
          <img
            src="/assets/powered-by-technology.png"
            alt="Powered by technology. Delivered by people."
            style={{
              display: 'block',
              width: '100%',
              maxWidth: '1040px',
              height: 'auto',
              margin: '0 auto 32px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
            }}
          />
        </Reveal>
        <Stagger className="tech-features" staggerDelay={0.06}>
          {TECH_PORTAL_DATA.features.map((feat) => (
            <StaggerItem key={feat.label} className="tech-feat"><img src={feat.iconSrc} alt="" aria-hidden="true"/><span>{feat.label}</span></StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
