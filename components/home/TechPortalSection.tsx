import { Button } from '@/components/common';
import { TECH_PORTAL_DATA } from '@/data/home';

export function TechPortalSection() {
  return (
    <section className="section section--plum" id={TECH_PORTAL_DATA.id}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{TECH_PORTAL_DATA.eyebrow}</span>
          <h2>{TECH_PORTAL_DATA.title}</h2>
          <p>{TECH_PORTAL_DATA.description}</p>
        </div>

        <div className="portal-shell">
          <div className="portal-window">
            <div className="portal-top">
              <span className="portal-brand">{TECH_PORTAL_DATA.brandName}</span>
              <div className="portal-nav">
                {TECH_PORTAL_DATA.navTabs.map((tab) => (
                  <span
                    key={tab}
                    className={
                      tab === TECH_PORTAL_DATA.activeTab ? 'active' : undefined
                    }
                  >
                    {tab}
                  </span>
                ))}
              </div>
              <span className="live-dot">{TECH_PORTAL_DATA.liveLabel}</span>
            </div>

            <div className="portal-body">
              <div className="portal-kpis">
                {TECH_PORTAL_DATA.kpis.map((kpi) => (
                  <div key={kpi.label} className="kpi-mini">
                    <small>{kpi.label}</small>
                    <strong>{kpi.value}</strong>
                  </div>
                ))}
              </div>

              <div className="portal-table-wrap">
                <table className="portal-table">
                  <thead>
                    <tr>
                      <th>Site</th>
                      <th>Checked in</th>
                      <th>Checked out</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TECH_PORTAL_DATA.rows.map((row) => (
                      <tr key={row.site}>
                        <td>{row.site}</td>
                        <td>{row.checkedIn}</td>
                        <td>{row.checkedOut}</td>
                        <td>
                          <span className="status-ok">{row.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="phone-mock">
            <small className="phone-eyebrow">
              {TECH_PORTAL_DATA.phone.eyebrow}
            </small>
            <div className="phone-time">{TECH_PORTAL_DATA.phone.time}</div>
            <p className="phone-site">{TECH_PORTAL_DATA.phone.site}</p>
            <div className="phone-badge">{TECH_PORTAL_DATA.phone.badge}</div>
            <div className="phone-meta">
              <div className="phone-meta-label">
                {TECH_PORTAL_DATA.phone.statusLabel}
              </div>
              <strong className="phone-meta-status">
                {TECH_PORTAL_DATA.phone.statusValue}
              </strong>
              <span className="phone-meta-team">
                {TECH_PORTAL_DATA.phone.teamMeta}
              </span>
            </div>
            <Button variant="primary" size="sm" fullWidth>
              {TECH_PORTAL_DATA.phone.ctaLabel}
            </Button>
          </div>
        </div>

        <div className="tech-features">
          {TECH_PORTAL_DATA.features.map((feat) => (
            <div key={feat.label} className="tech-feat">
              <img src={feat.iconSrc} alt="" aria-hidden="true" />
              <span>{feat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
