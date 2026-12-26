'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/common';
import { EASE_OUT, Reveal } from '@/components/motion';
import {
  CALCULATOR_CONFIG,
  OFFICE_ESTIMATE_DATA,
  calculateCleaningEstimate,
} from '@/data/office-cleaning';

export function OfficeEstimateSection() {
  const [size, setSize] = useState<number>(CALCULATOR_CONFIG.defaultSize);
  const [days, setDays] = useState<number>(CALCULATOR_CONFIG.defaultDays);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const extrasTotal = CALCULATOR_CONFIG.extras.reduce(
    (sum, extra) => (selectedExtras.includes(extra.id) ? sum + extra.cost : sum),
    0
  );

  const estimate = calculateCleaningEstimate(size, days, extrasTotal);

  const progress =
    ((size - CALCULATOR_CONFIG.minSize) /
      (CALCULATOR_CONFIG.maxSize - CALCULATOR_CONFIG.minSize)) *
    100;

  const sliderBackground = `linear-gradient(90deg, #8e1f5e 0%, #ee2679 ${progress}%, #f1e2ea ${progress}%, #f1e2ea 100%)`;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      className="section section--blush oc-section"
      id={OFFICE_ESTIMATE_DATA.id}
    >
      <div className="container">
        <div className="oc-clay-card oc-est-shell">
          <Reveal x={-16} y={0} className="oc-est-controls">
            <span className="eyebrow">{OFFICE_ESTIMATE_DATA.eyebrow}</span>
            <h2>{OFFICE_ESTIMATE_DATA.title}</h2>
            <p className="oc-est-sub">{OFFICE_ESTIMATE_DATA.subtitle}</p>

            <div className="oc-est-row">
              <div className="oc-est-label">
                <label htmlFor="oc-est-size">
                  {OFFICE_ESTIMATE_DATA.sizeLabel}
                </label>
                <span className="oc-est-size-val">
                  {size.toLocaleString('en-GB')} sq ft
                </span>
              </div>
              <input
                type="range"
                id="oc-est-size"
                className="oc-range"
                min={CALCULATOR_CONFIG.minSize}
                max={CALCULATOR_CONFIG.maxSize}
                step={CALCULATOR_CONFIG.stepSize}
                value={size}
                style={{ background: sliderBackground }}
                onChange={(event) => setSize(Number(event.target.value))}
              />
              <div className="oc-range-bounds">
                <span>{OFFICE_ESTIMATE_DATA.minLabel}</span>
                <span>{OFFICE_ESTIMATE_DATA.maxLabel}</span>
              </div>
            </div>

            <div className="oc-est-row">
              <div className="oc-est-label">
                <span id="oc-days-label">{OFFICE_ESTIMATE_DATA.daysLabel}</span>
              </div>
              <div
                className="oc-days-grid"
                role="group"
                aria-labelledby="oc-days-label"
              >
                {CALCULATOR_CONFIG.dayOptions.map((day) => {
                  const isActive = days === day;
                  return (
                    <motion.button
                      key={day}
                      type="button"
                      className={isActive ? 'oc-day-btn is-active' : 'oc-day-btn'}
                      aria-pressed={isActive}
                      aria-label={`${day} ${day === 1 ? 'visit' : 'visits'} per week`}
                      onClick={() => setDays(day)}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.12, ease: EASE_OUT }}
                    >
                      {day}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="oc-est-row">
              <div className="oc-est-label">
                <span id="oc-extras-label">
                  {OFFICE_ESTIMATE_DATA.extrasLabel}
                </span>
              </div>
              <div
                className="oc-extras-grid"
                role="group"
                aria-labelledby="oc-extras-label"
              >
                {CALCULATOR_CONFIG.extras.map((extra) => {
                  const isActive = selectedExtras.includes(extra.id);
                  return (
                    <motion.button
                      key={extra.id}
                      type="button"
                      className={
                        isActive ? 'oc-extra-btn is-active' : 'oc-extra-btn'
                      }
                      aria-pressed={isActive}
                      aria-label={`Include ${extra.label}`}
                      onClick={() => toggleExtra(extra.id)}
                      whileTap={{ scale: 0.96 }}
                      transition={{ duration: 0.12, ease: EASE_OUT }}
                    >
                      {extra.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal className="oc-est-output" delay={0.08}>
            <div>
              <small className="oc-est-output-label">
                {OFFICE_ESTIMATE_DATA.outputLabel}
              </small>
              <motion.div
                className="oc-est-price"
                key={estimate.formattedRange}
                initial={{ opacity: 0.45, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
              >
                {estimate.formattedRange}{' '}
                <span className="oc-est-price-suffix">
                  {OFFICE_ESTIMATE_DATA.perMonthSuffix}
                </span>
              </motion.div>
              <p className="oc-est-note">{OFFICE_ESTIMATE_DATA.note}</p>
            </div>

            <ul className="oc-est-bullets">
              {OFFICE_ESTIMATE_DATA.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="oc-est-bullet-dot" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.4 6.2L4.9 8.7L9.6 3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="primary"
              href={OFFICE_ESTIMATE_DATA.ctaHref}
              fullWidth
              showArrow
            >
              {OFFICE_ESTIMATE_DATA.ctaLabel}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
