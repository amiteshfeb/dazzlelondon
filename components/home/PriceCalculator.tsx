'use client';

import { useState } from 'react';
import { Button } from '@/components/common';
import {
  CALCULATOR_CONFIG,
  FULL_PRICING_DATA,
  HERO_DATA,
  calculateCleaningEstimate,
} from '@/data/home';

export interface PriceCalculatorProps {
  mode: 'hero' | 'full';
}

export function PriceCalculator({ mode }: PriceCalculatorProps) {
  const [size, setSize] = useState<number>(CALCULATOR_CONFIG.defaultSize);
  const [days, setDays] = useState<number>(CALCULATOR_CONFIG.defaultDays);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  const extrasTotal = CALCULATOR_CONFIG.extras.reduce(
    (sum, extra) => (selectedExtras.includes(extra.id) ? sum + extra.cost : sum),
    0
  );

  const estimate = calculateCleaningEstimate(
    size,
    days,
    mode === 'full' ? extrasTotal : 0
  );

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

  if (mode === 'hero') {
    const { calculator } = HERO_DATA;

    return (
      <aside className="calc-card" aria-label="Quick price estimate">
        <div className="calc-left">
          <div className="calc-row">
            <div className="calc-label">
              <span>{calculator.sizeLabel}</span>
              <span id="hero-size-val">{size.toLocaleString('en-GB')} sq ft</span>
            </div>
            <input
              type="range"
              className="range"
              id="hero-size"
              aria-label={calculator.sizeLabel}
              min={CALCULATOR_CONFIG.minSize}
              max={CALCULATOR_CONFIG.maxSize}
              step={CALCULATOR_CONFIG.stepSize}
              value={size}
              style={{ background: sliderBackground }}
              onChange={(e) => setSize(Number(e.target.value))}
            />
          </div>

          <div className="calc-row">
            <div className="calc-label">
              <span>{calculator.daysLabel}</span>
            </div>
            <div className="days-grid" id="hero-days">
              {CALCULATOR_CONFIG.dayOptions.map((day) => (
                <button
                  key={day}
                  type="button"
                  className={days === day ? 'day-btn active' : 'day-btn'}
                  data-days={day}
                  aria-pressed={days === day}
                  onClick={() => setDays(day)}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="calc-right">
          <div className="calc-output">
            <small className="calc-output-label">
              <img
                src="/assets/figma-calc-label-star.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />{' '}
              {calculator.outputLabel}
            </small>
            <div className="calc-price" id="hero-price">
              {estimate.formattedRange}{' '}
              <span className="calc-price-suffix">{calculator.perMonthSuffix}</span>
            </div>
            <p className="calc-note">{calculator.note}</p>
          </div>
          <Button
            variant="primary"
            href={calculator.ctaHref}
            fullWidth
            showArrow
            className="calc-cta-btn"
          >
            {calculator.ctaLabel}
          </Button>
        </div>
      </aside>
    );
  }

  return (
    <section className="section section--blush" id={FULL_PRICING_DATA.id}>
      <div className="container">
        <div className="full-calc">
          <div>
            <span className="eyebrow">{FULL_PRICING_DATA.eyebrow}</span>
            <h2>{FULL_PRICING_DATA.title}</h2>
            <p className="full-calc-sub">{FULL_PRICING_DATA.subtitle}</p>

            <div className="calc-row">
              <div className="calc-label">
                <span>{FULL_PRICING_DATA.sizeLabel}</span>
                <span id="full-size-val">{size.toLocaleString('en-GB')} sq ft</span>
              </div>
              <input
                type="range"
                className="range"
                id="full-size"
                aria-label={FULL_PRICING_DATA.sizeLabel}
                min={CALCULATOR_CONFIG.minSize}
                max={CALCULATOR_CONFIG.maxSize}
                step={CALCULATOR_CONFIG.stepSize}
                value={size}
                style={{ background: sliderBackground }}
                onChange={(e) => setSize(Number(e.target.value))}
              />
              <div className="range-bounds">
                <span>{FULL_PRICING_DATA.minLabel}</span>
                <span>{FULL_PRICING_DATA.maxLabel}</span>
              </div>
            </div>

            <div className="calc-row">
              <div className="calc-label">
                <span>{FULL_PRICING_DATA.daysLabel}</span>
              </div>
              <div className="days-grid" id="full-days">
                {CALCULATOR_CONFIG.dayOptions.map((day) => (
                  <button
                    key={day}
                    type="button"
                    className={days === day ? 'day-btn active' : 'day-btn'}
                    data-days={day}
                    aria-pressed={days === day}
                    onClick={() => setDays(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-row">
              <div className="calc-label">
                <span>{FULL_PRICING_DATA.extrasLabel}</span>
              </div>
              <div className="extras-grid" id="full-extras">
                {CALCULATOR_CONFIG.extras.map((extra) => {
                  const active = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      className={active ? 'extra-btn active' : 'extra-btn'}
                      data-extra={extra.cost}
                      aria-pressed={active}
                      onClick={() => toggleExtra(extra.id)}
                    >
                      {extra.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="calc-output full-calc-output">
            <small>{FULL_PRICING_DATA.outputLabel}</small>
            <div className="calc-price" id="full-price">
              {estimate.formattedRange}
            </div>
            <p className="calc-note">{FULL_PRICING_DATA.note}</p>
            <ul className="full-calc-bullets">
              {FULL_PRICING_DATA.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <Button
              variant="primary"
              href={FULL_PRICING_DATA.ctaHref}
              fullWidth
            >
              {FULL_PRICING_DATA.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
