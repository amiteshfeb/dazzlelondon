import { Button } from '@/components/common';
import { Reveal, Scroll3D, Stagger, StaggerItem } from '@/components/motion';
import { HAPPY_PEOPLE_DATA } from '@/data/home';
import type { HappyBenefitIconKey } from '@/types/dazzle';

function BenefitIcon({ iconKey }: { iconKey: HappyBenefitIconKey }) {
  switch (iconKey) {
    case 'pay':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="12" x="2" y="6" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'holidays':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      );
    case 'sick':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v6M9 11h6" />
        </svg>
      );
    case 'training':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 10l-10-5L2 10l10 5 10-5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'rewards':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'wellbeing':
      return (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z" />
        </svg>
      );
  }
}

export function HappyPeopleSection() {
  return (
    <section className="happy-people-section">
      <div className="hp-soft-glow" aria-hidden="true" />
      <div className="hp-wrap">
        <div className="hp-grid">
          <Reveal className="hp-content" y={18}>
            <h2>
              <span className="hp-title-main">{HAPPY_PEOPLE_DATA.titleMain}</span>
              {' '}
              <span className="hp-title-accent">
                {HAPPY_PEOPLE_DATA.titleAccent}
              </span>
            </h2>
            <p className="hp-lead">{HAPPY_PEOPLE_DATA.lead}</p>

            <div
              style={{
                marginTop: '20px',
                marginBottom: '24px',
                padding: '18px 20px',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              <h3
                style={{
                  margin: '0 0 8px',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.3,
                }}
              >
                Great office cleaners are in demand
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '14.5px',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.85)',
                }}
              >
                The{' '}
                <a
                  href="https://www.weforum.org/publications/the-future-of-jobs-report-2027/infographics"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#ffffff',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  World Economic Forum
                </a>{' '}
                lists building cleaners among the 15 jobs set to grow most
                worldwide by 2032. We pay the Real Living Wage and invest in
                training, so your London office gets a cleaning team it can rely
                on.
              </p>
            </div>

            <Stagger className="hp-benefits" staggerDelay={0.06}>
              {HAPPY_PEOPLE_DATA.benefits.map((benefit) => (
                <StaggerItem
                  key={benefit.id}
                  className="hp-benefit-card"
                  whileHover={{ y: -3 }}
                >
                  <span className="hp-benefit-icon">
                    <BenefitIcon iconKey={benefit.iconKey} />
                  </span>
                  <span className="hp-benefit-label">{benefit.label}</span>
                </StaggerItem>
              ))}
            </Stagger>

            <Button
              variant="primary"
              href={HAPPY_PEOPLE_DATA.ctaHref}
              showArrow
              className="hp-cta"
            >
              {HAPPY_PEOPLE_DATA.ctaLabel}
            </Button>
          </Reveal>

          <Scroll3D className="hp-media" rotateX={7} y={28}>
            <div className="hp-star-glow" aria-hidden="true">
              <svg
                width="420"
                height="420"
                viewBox="0 0 420 420"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="hpGlowStar"
                    x1="4.12"
                    y1="4.12"
                    x2="415.88"
                    y2="415.88"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#EE2679" stopOpacity="0.85" />
                    <stop offset="1" stopColor="#B8105C" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
                <path
                  d="M210 4.12C222.36 135.88 284.12 197.65 415.88 210C284.12 222.36 222.36 284.12 210 415.88C197.65 284.12 135.88 222.36 4.12 210C135.88 197.65 197.65 135.88 210 4.12Z"
                  fill="url(#hpGlowStar)"
                />
              </svg>
            </div>

            <div className="hp-photo-frame">
              <img
                src={HAPPY_PEOPLE_DATA.imageSrc}
                alt={HAPPY_PEOPLE_DATA.imageAlt}
              />
            </div>

            <div className="hp-star-outline" aria-hidden="true">
              <svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="hpOutlineStar"
                    x1="1.96"
                    y1="1.96"
                    x2="198.04"
                    y2="198.04"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FFFFFF" stopOpacity="0.75" />
                    <stop offset="1" stopColor="#F9C6DC" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path
                  d="M100 1.96C106.03 66.22 133.78 93.97 198.04 100C133.78 106.03 106.03 133.78 100 198.04C93.97 133.78 66.22 106.03 1.96 100C66.22 93.97 93.97 66.22 100 1.96Z"
                  stroke="url(#hpOutlineStar)"
                  strokeWidth="1.47"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <div className="hp-sparkle-lg" aria-hidden="true">
              <svg
                width="40"
                height="40"
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="hpSparkleLg"
                    x1="0.39"
                    y1="0.39"
                    x2="39.61"
                    y2="39.61"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#F7A1C4" />
                    <stop offset="1" stopColor="#B8105C" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 0.39C21.17 12.94 27.06 18.82 39.61 20C27.06 21.17 21.17 27.06 20 39.61C18.82 27.06 12.94 21.17 0.39 20C12.94 18.82 18.82 12.94 20 0.39Z"
                  fill="url(#hpSparkleLg)"
                />
              </svg>
            </div>

            <div className="hp-sparkle-sm" aria-hidden="true">
              <img
                src="/assets/figma-svc-sparkle-sm.svg"
                alt=""
                width={16}
                height={16}
              />
            </div>
          </Scroll3D>
        </div>
      </div>
    </section>
  );
}
