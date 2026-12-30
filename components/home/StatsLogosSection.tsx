import { Reveal, Stagger, StaggerItem } from '@/components/motion';
import { STATS_LOGOS_DATA } from '@/data/home';

export function StatsLogosSection() {
  return (
    <section className="section section--dark stats-section">
      <div className="container">
        <Reveal className="stats-logos-wrap">
          <h2>{STATS_LOGOS_DATA.title}</h2>
          <div className="logo-marquee">
            <div className="logo-track">
              {[0, 1].map((copy) => (
                <div className="logo-group" key={copy} aria-hidden={copy === 1 || undefined}>
                  {STATS_LOGOS_DATA.logos.map((logo) => (
                    <img key={logo.src} src={logo.src} alt={copy ? '' : logo.alt} />
                  ))}
                </div>
              ))}
            </div>
          </div>

        </Reveal>

        <Stagger className="stats-cards-grid" staggerDelay={0.08}>
          {STATS_LOGOS_DATA.stats.map((stat) => (
            <StaggerItem
              key={stat.id}
              className="stat-accent-card"
              whileHover={{ y: -4 }}
            >
              <div className="stat-accent-bar" />
              <div
                className={
                  stat.accentOnly
                    ? 'stat-accent-value stat-accent-value--accent'
                    : 'stat-accent-value'
                }
              >
                {stat.value}
                {stat.suffix && (
                  <span className="stat-accent-suffix">{stat.suffix}</span>
                )}
              </div>
              <div className="stat-accent-desc">{stat.description}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
