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

const GUARANTEE_ICONS = [
  'M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6l-9-4ZM8 12l3 3 5-6',
  'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18',
  'M13 2 3 14h8l-1 8L21 9h-8z',
];

export function HowItWorksSection() {
  return (
    <section
      className="section section--dark process-modern"
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#16061f',
      }}
    >
      {/* Subtle London background image + purple/magenta gradient overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("/assets/office-cleaning-london-stock.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.22,
          filter: 'saturate(1.2)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 88% 18%, rgba(238, 38, 121, 0.38) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(184, 16, 92, 0.32) 0%, transparent 48%), linear-gradient(180deg, rgba(22, 6, 31, 0.88) 0%, rgba(28, 8, 38, 0.92) 55%, rgba(18, 4, 26, 0.96) 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Reveal className="section-head">
          <span
            className="eyebrow"
            style={{
              background: 'rgba(238, 38, 121, 0.16)',
              border: '1px solid rgba(255, 79, 163, 0.35)',
              color: '#ff99c8',
            }}
          >
            {HOW_IT_WORKS_DATA.eyebrow}
          </span>
          <h2 style={{ color: '#ffffff' }}>
            From quote to first clean in{' '}
            <span style={{ color: '#ff3d9a' }}>7 working days or less</span>
          </h2>
        </Reveal>

        <Stagger
          className="steps-grid"
          staggerDelay={0.09}
          style={{ position: 'relative' }}
        >
          {HOW_IT_WORKS_DATA.steps.map((step, index) => (
            <StaggerItem
              key={step.num}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              style={{ position: 'relative', display: 'flex' }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  background: 'rgba(30, 10, 42, 0.72)',
                  border: '1px solid rgba(255, 102, 178, 0.28)',
                  boxShadow: '0 18px 40px rgba(0, 0, 0, 0.38)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              >
                <div
                  style={{
                    height: '128px',
                    overflow: 'hidden',
                    borderBottom: '1px solid rgba(255, 102, 178, 0.2)',
                  }}
                >
                  <img
                    src={STEP_IMAGES[index % STEP_IMAGES.length]}
                    alt=""
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </div>
                <div style={{ padding: '18px 18px 22px', flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '10px',
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ff4fa3"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ width: '20px', height: '20px', flexShrink: 0 }}
                    >
                      <path d={STEP_ICONS[index]} />
                    </svg>
                    <span
                      style={{
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#ff66b2',
                        letterSpacing: '0.02em',
                      }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3
                    style={{
                      margin: '0 0 8px',
                      fontSize: '17px',
                      fontWeight: 700,
                      color: '#ffffff',
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '13.5px',
                      lineHeight: 1.55,
                      color: 'rgba(255, 255, 255, 0.78)',
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </div>

              {index < HOW_IT_WORKS_DATA.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '112px',
                    right: '-18px',
                    zIndex: 5,
                    width: '32px',
                    height: '32px',
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #ee2679 0%, #b8105c 100%)',
                    border: '2px solid rgba(255, 255, 255, 0.28)',
                    color: '#ffffff',
                    fontSize: '15px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(238, 38, 121, 0.48)',
                  }}
                >
                  →
                </span>
              )}
            </StaggerItem>
          ))}
        </Stagger>

        <div
          style={{
            marginTop: '32px',
            borderRadius: '18px',
            padding: '22px 28px',
            background: 'rgba(30, 10, 42, 0.72)',
            border: '1px solid rgba(255, 102, 178, 0.28)',
            boxShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            alignItems: 'center',
          }}
        >
          {HOW_IT_WORKS_DATA.guarantees.map((item, index) => (
            <div
              key={item.value}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '4px 12px',
                borderRight:
                  index < HOW_IT_WORKS_DATA.guarantees.length - 1
                    ? '1px solid rgba(255, 255, 255, 0.14)'
                    : 'none',
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ff4fa3"
                strokeWidth="1.7"
                aria-hidden="true"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ width: '34px', height: '34px', flexShrink: 0 }}
              >
                <path d={GUARANTEE_ICONS[index]} />
              </svg>
              <div>
                <strong
                  style={{
                    display: 'block',
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#ffffff',
                    lineHeight: 1.2,
                  }}
                >
                  {item.value}
                </strong>
                <span
                  style={{
                    display: 'block',
                    fontSize: '13px',
                    color: 'rgba(255, 255, 255, 0.78)',
                    marginTop: '2px',
                  }}
                >
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
