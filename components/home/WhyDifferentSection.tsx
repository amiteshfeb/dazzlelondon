import { Reveal, Scroll3D, Stagger, StaggerItem } from '@/components/motion';
import { WHY_DIFFERENT_DATA } from '@/data/home';

export function WhyDifferentSection() {
  return (
    <section className="section why-section">
      <div className="container">
        <Reveal className="why-head-grid">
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
        </Reveal>

        <div className="why-body-grid">
          <Scroll3D className="why-photo" rotateX={7} y={28}>
            <img
              src={WHY_DIFFERENT_DATA.imageSrc}
              alt={WHY_DIFFERENT_DATA.imageAlt}
            />
            <div className="why-photo-overlay" aria-hidden="true" />
          </Scroll3D>

          <Stagger className="why-list" staggerDelay={0.07}>
            {WHY_DIFFERENT_DATA.items.map((item) => (
              <StaggerItem key={item.title} className="why-item">
                <img src={item.iconSrc} alt="" aria-hidden="true" />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
