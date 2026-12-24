import { WHY_DIFFERENT_DATA } from '@/data/home';

export function WhyDifferentSection() {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="why-head-grid">
          <div className="why-title-wrap">
            <h2>{WHY_DIFFERENT_DATA.title}</h2>
            <img
              src="/assets/figma-svc-sparkle.svg"
              alt=""
              className="title-sparkle-lg"
              aria-hidden="true"
            />
            <img
              src="/assets/figma-svc-sparkle-sm.svg"
              alt=""
              className="title-sparkle-sm"
              aria-hidden="true"
            />
          </div>
          <p className="why-lead">{WHY_DIFFERENT_DATA.lead}</p>
        </div>

        <div className="why-body-grid">
          <div className="why-photo">
            <img
              src={WHY_DIFFERENT_DATA.imageSrc}
              alt={WHY_DIFFERENT_DATA.imageAlt}
            />
            <div className="why-photo-overlay" aria-hidden="true" />
          </div>

          <div className="why-list">
            {WHY_DIFFERENT_DATA.items.map((item) => (
              <div key={item.title} className="why-item">
                <img src={item.iconSrc} alt="" aria-hidden="true" />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
