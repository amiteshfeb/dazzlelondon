'use client';

import { motion } from 'motion/react';

const LEFT_MODULES = [
  {
    id: 'crm',
    label: 'CRM',
    color: '#fb923c',
    bg: 'rgba(251, 146, 60, 0.14)',
    icon: 'M12 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 5v5m0 0-5.5 5.5M12 10l5.5 5.5',
    delay: 0,
  },
  {
    id: 'recruitment',
    label: 'Recruitment',
    color: '#f472b6',
    bg: 'rgba(244, 114, 182, 0.14)',
    icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    delay: 0.4,
  },
  {
    id: 'operations',
    label: 'Operations',
    color: '#4ade80',
    bg: 'rgba(74, 222, 128, 0.14)',
    icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM9 16l2 2 4-4',
    delay: 0.8,
  },
];

const RIGHT_MODULES = [
  {
    id: 'service-desk',
    label: 'Service Desk',
    color: '#c4b5fd',
    bg: 'rgba(196, 181, 253, 0.14)',
    icon: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z',
    delay: 0.2,
  },
  {
    id: 'hr-payroll',
    label: 'HR & Payroll',
    color: '#f8fafc',
    bg: 'rgba(248, 250, 252, 0.12)',
    icon: 'M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5',
    delay: 0.6,
  },
  {
    id: 'automation',
    label: 'Automation',
    color: '#facc15',
    bg: 'rgba(250, 204, 21, 0.14)',
    icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8Z',
    delay: 1.0,
  },
];

const MAP_PINS = [
  { cx: 34, cy: 52, d: 0 },
  { cx: 78, cy: 38, d: 0.5 },
  { cx: 112, cy: 56, d: 1.0 },
  { cx: 148, cy: 34, d: 1.5 },
  { cx: 178, cy: 48, d: 2.0 },
];

export function TechEcosystemArt() {
  const ringRadius = 32;
  const circumference = 2 * Math.PI * ringRadius;
  const targetOffset = circumference * (1 - 0.98);

  return (
    <div className="te-wrap" role="img" aria-label="Dazzle connected platform: CRM, Recruitment, Operations, Service Desk, HR & Payroll, and Automation">
      <div className="te-glow" aria-hidden="true" />

      {/* Animated connector SVG layer */}
      <svg className="te-lines" viewBox="0 0 900 420" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="teLineGradL" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ee2679" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#f7a1c4" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="teLineGradR" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f7a1c4" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ee2679" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Left connectors */}
        <path className="te-path" d="M 178 96 C 235 96, 235 160, 272 160" stroke="url(#teLineGradL)" strokeWidth="1.5" />
        <path className="te-path" d="M 178 210 C 225 210, 225 210, 272 210" stroke="url(#teLineGradL)" strokeWidth="1.5" />
        <path className="te-path" d="M 178 324 C 235 324, 235 260, 272 260" stroke="url(#teLineGradL)" strokeWidth="1.5" />

        {/* Right connectors */}
        <path className="te-path" d="M 628 160 C 665 160, 665 96, 722 96" stroke="url(#teLineGradR)" strokeWidth="1.5" />
        <path className="te-path" d="M 628 210 C 675 210, 675 210, 722 210" stroke="url(#teLineGradR)" strokeWidth="1.5" />
        <path className="te-path" d="M 628 260 C 665 260, 665 324, 722 324" stroke="url(#teLineGradR)" strokeWidth="1.5" />

        {/* Animated pulses along connectors */}
        <path className="te-pulse" d="M 178 96 C 235 96, 235 160, 272 160" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
        <path className="te-pulse te-pulse--d2" d="M 178 210 C 225 210, 225 210, 272 210" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
        <path className="te-pulse te-pulse--d3" d="M 178 324 C 235 324, 235 260, 272 260" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
        <path className="te-pulse te-pulse--d2" d="M 628 160 C 665 160, 665 96, 722 96" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
        <path className="te-pulse te-pulse--d3" d="M 628 210 C 675 210, 675 210, 722 210" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
        <path className="te-pulse" d="M 628 260 C 665 260, 665 324, 722 324" stroke="#ff66b2" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      {/* Left floating modules */}
      <div className="te-col te-col--left">
        {LEFT_MODULES.map((mod) => (
          <motion.div
            key={mod.id}
            className="te-node"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: mod.delay }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="te-node-icon" style={{ background: mod.bg, color: mod.color }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={mod.icon} />
              </svg>
            </span>
            <span className="te-node-label">{mod.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Central Portal Vector */}
      <motion.div
        className="te-portal"
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <div className="te-topbar">
          <span className="te-brand">dazzle</span>
          <div className="te-nav-icons" aria-hidden="true">
            <span className="te-nav-dot active" />
            <span className="te-nav-dot" />
            <span className="te-nav-dot" />
            <span className="te-nav-dot" />
            <span className="te-nav-dot" />
          </div>
          <span className="te-live-badge">
            <i /> Live
          </span>
        </div>

        <div className="te-top-widgets">
          {/* 98% Ring */}
          <div className="te-widget te-widget--ring">
            <svg width="84" height="84" viewBox="0 0 84 84" className="te-ring-svg">
              <defs>
                <linearGradient id="teRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ee2679" />
                  <stop offset="60%" stopColor="#f7a1c4" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              <circle cx="42" cy="42" r={ringRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
              <motion.circle
                cx="42"
                cy="42"
                r={ringRadius}
                fill="none"
                stroke="url(#teRingGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                whileInView={{ strokeDashoffset: targetOffset }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
                transform="rotate(-90 42 42)"
              />
              <text x="42" y="47" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="700">
                98%
              </text>
            </svg>
            <span className="te-widget-cap">SLA Score</span>
          </div>

          {/* London Thames Vector Map */}
          <div className="te-widget te-widget--map">
            <svg viewBox="0 0 210 86" className="te-map-svg" aria-hidden="true">
              <path
                d="M 4 58 Q 36 40 68 50 T 134 44 T 206 38"
                fill="none"
                stroke="rgba(238, 38, 121, 0.45)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M 0 22 L 210 18 M 0 70 L 210 66 M 48 0 L 42 86 M 118 0 L 126 86 M 170 0 L 164 86"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
              {MAP_PINS.map((pin, idx) => (
                <g key={idx}>
                  <motion.circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="8"
                    fill="#22c55e"
                    initial={{ scale: 0.6, opacity: 0.55 }}
                    animate={{ scale: [0.6, 1.5, 0.6], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.6, repeat: Infinity, delay: pin.d }}
                    style={{ transformOrigin: `${pin.cx}px ${pin.cy}px` }}
                  />
                  <circle cx={pin.cx} cy={pin.cy} r="3.6" fill="#4ade80" stroke="#1c0a26" strokeWidth="1.2" />
                </g>
              ))}
            </svg>
            <span className="te-widget-cap">London Sites Live</span>
          </div>

          {/* 180+ Team Trend */}
          <div className="te-widget te-widget--team">
            <strong className="te-big-num">180+</strong>
            <svg viewBox="0 0 88 28" className="te-spark" aria-hidden="true">
              <motion.path
                d="M 4 24 L 22 18 L 38 20 L 58 10 L 84 4"
                fill="none"
                stroke="#4ade80"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>
            <span className="te-widget-cap">Vetted Staff</span>
          </div>
        </div>

        <div className="te-bottom-kpis">
          <div className="te-kpi">
            <span className="te-kpi-icon">📅</span>
            <strong>42</strong>
          </div>
          <div className="te-kpi">
            <span className="te-kpi-icon">🏷</span>
            <strong>3</strong>
          </div>
          <div className="te-kpi">
            <span className="te-kpi-icon">👤</span>
            <i className="te-check">✓</i>
          </div>
          <div className="te-kpi">
            <span className="te-kpi-icon">💳</span>
            <i className="te-check">✓</i>
          </div>
        </div>
      </motion.div>

      {/* Right floating modules */}
      <div className="te-col te-col--right">
        {RIGHT_MODULES.map((mod) => (
          <motion.div
            key={mod.id}
            className="te-node"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: mod.delay }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="te-node-icon" style={{ background: mod.bg, color: mod.color }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={mod.icon} />
              </svg>
            </span>
            <span className="te-node-label">{mod.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
