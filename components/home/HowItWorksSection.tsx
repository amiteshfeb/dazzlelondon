import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { HOW_IT_WORKS_DATA } from '@/data/home';

const STEP_IMAGES = [
  '/assets/office-cleaning-london-stock.jpg',
  '/assets/office-cleaning-london-team.webp',
  '/assets/case-studies/sony-2-reception.jpg',
  '/assets/office-cleaning-london-operative.webp',
];

const STEP_ICONS = [
  'M3 4h18v13H3zM1 20h22M8 8h8M8 12h5',
  'M12 22s7-8 7-13a7 7 0 0 0-14 0c0 5 7 13 7 13ZM12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  'M5 2h10l4 4v16H5zM14 2v5h5M8 11h8M8 15h8M8 19h5',
  'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18M8 15l3 3 5-5',
];

const STEP_DAYS = ['Day 1', 'Day 2–3', 'Day 4–5', 'Day 7'];

const GUARANTEE_ICONS = [
  'M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6l-9-4ZM8 12l3 3 5-6',
  'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18',
  'M13 2 3 14h8l-1 8L21 9h-8z',
];

export function HowItWorksSection() {
  return (
    <section className="section hiw2-section">
      <div className="container">
        <div className="hiw2-grid">
          <Reveal className="hiw2-sticky">
            <span className="eyebrow">{HOW_IT_WORKS_DATA.eyebrow}</span>
            <h2>
              From quote to first clean in{' '}
              <span className="hiw-accent">7 working days or less</span>
            </h2>
            <p>
              A clear, zero-hassle onboarding designed around busy London offices.
              We handle the site survey, tailored spec, and vetted team so you can
              get back to work.
            </p>
            <div className="hiw2-trust-list">
              {HOW_IT_WORKS_DATA.guarantees.map((item, index) => (
                <div key={item.value} className="hiw2-trust-item">
                  <div className="hiw2-trust-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      width={20}
                      height={20}
                    >
                      <path d={GUARANTEE_ICONS[index]} />
                    </svg>
                  </div>
                  <div>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Stagger staggerDelay={0.09} className="hiw2-rail-wrap">
            {HOW_IT_WORKS_DATA.steps.map((step, index) => (
              <StaggerItem
                key={step.num}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="hiw2-step"
              >
                <div className="hiw2-node" aria-hidden="true">
                  {step.num}
                </div>
                <article className="hiw2-card">
                  <div className="hiw2-thumb">
                    <img
                      src={STEP_IMAGES[index % STEP_IMAGES.length]}
                      alt=""
                    />
                  </div>
                  <div>
                    <span className="hiw2-meta">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        width={13}
                        height={13}
                        aria-hidden="true"
                      >
                        <path d={STEP_ICONS[index]} />
                      </svg>
                      {STEP_DAYS[index]}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
