import { HOW_IT_WORKS_DATA } from '@/data/home';

export function HowItWorksSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{HOW_IT_WORKS_DATA.eyebrow}</span>
          <h2>{HOW_IT_WORKS_DATA.title}</h2>
        </div>

        <div className="steps-grid">
          {HOW_IT_WORKS_DATA.steps.map((step) => (
            <div key={step.num} className="step-card">
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>

        <div className="guarantees-bar">
          {HOW_IT_WORKS_DATA.guarantees.map((item) => (
            <div key={item.value} className="guarantee-item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
