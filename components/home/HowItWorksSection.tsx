import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { HOW_IT_WORKS_DATA } from '@/data/home';

export function HowItWorksSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{HOW_IT_WORKS_DATA.eyebrow}</span>
          <h2>{HOW_IT_WORKS_DATA.title}</h2>
        </Reveal>

        <Stagger className="steps-grid" staggerDelay={0.09}>
          {HOW_IT_WORKS_DATA.steps.map((step) => (
            <StaggerItem
              key={step.num}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <div className="step-card">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Stagger
          className="guarantees-bar"
          staggerDelay={0.07}
          delayChildren={0.1}
        >
          {HOW_IT_WORKS_DATA.guarantees.map((item) => (
            <StaggerItem key={item.value}>
              <div className="guarantee-item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
