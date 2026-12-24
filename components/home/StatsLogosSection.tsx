import { STATS_LOGOS_DATA } from '@/data/home';

export function StatsLogosSection() {
  return (
    <section className="section section--dark stats-section">
      <div className="container">
        <div className="stats-logos-wrap">
          <h2>{STATS_LOGOS_DATA.title}</h2>
          <div className="logos-row">
            {STATS_LOGOS_DATA.logos.map((logo) => (
              <img key={logo.src} src={logo.src} alt={logo.alt} />
            ))}
          </div>
        </div>

        <div className="stats-cards-grid">
          {STATS_LOGOS_DATA.stats.map((stat) => (
            <div key={stat.id} className="stat-accent-card">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
