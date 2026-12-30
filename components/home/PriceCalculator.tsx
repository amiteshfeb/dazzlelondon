'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/common';
import { EASE_OUT, Reveal } from '@/components/motion';
import {
  CALCULATOR_CONFIG,
  FULL_PRICING_DATA,
  HERO_DATA,
  calculateCleaningEstimate,
} from '@/data/home';

export interface PriceCalculatorProps {
  mode: 'hero' | 'full';
}

type HeroUnit = 'desks' | 'sqft' | 'sqm';

const HERO_UNITS: Record<
  HeroUnit,
  { tab: string; min: number; max: number; step: number; defaultVal: number; suffix: string }
> = {
  desks: { tab: 'Desks', min: 5, max: 400, step: 5, defaultVal: 20, suffix: ' desks' },
  sqft: { tab: 'Sq ft', min: 500, max: 50000, step: 250, defaultVal: 2500, suffix: ' sq ft' },
  sqm: { tab: 'Sq m', min: 50, max: 5000, step: 25, defaultVal: 250, suffix: ' m²' },
};

const HERO_RATE = 22.75; // Never shown on screen.
const HERO_SQFT_PER_DESK = 120;
const HERO_SQFT_PER_SQM = 10.764;
const HERO_SQFT_PER_HOUR = 1500;
const HERO_MIN_HOURS_PER_WEEK = 10;

interface HeroEstimate {
  sqft: number;
  perVisitNeeded: number;
  weeklyNeeded: number;
  weekly: number;
  monthlyHours: number;
  monthly: number;
  minApplied: boolean;
}

const HERO_VISIT_OPTIONS = [
  { days: 3, label: '3 times a week', popular: false },
  { days: 5, label: 'Every weekday', popular: true },
  { days: 6, label: '6 days a week', popular: false },
  { days: 7, label: '7 days a week', popular: false },
];

function calcHeroEstimate(
  unit: HeroUnit,
  amount: number,
  daysPerWeek: number
): HeroEstimate {
  const sqft =
    unit === 'desks'
      ? amount * HERO_SQFT_PER_DESK
      : unit === 'sqm'
        ? amount * HERO_SQFT_PER_SQM
        : amount;
  const perVisitNeeded = Math.max(
    0.5,
    Math.round((sqft / HERO_SQFT_PER_HOUR) * 2) / 2
  );
  const weeklyNeeded = perVisitNeeded * daysPerWeek;
  const minApplied = weeklyNeeded < HERO_MIN_HOURS_PER_WEEK;
  const weekly = Math.max(weeklyNeeded, HERO_MIN_HOURS_PER_WEEK);
  const monthlyHours = weekly * (52 / 12);
  const monthly = Math.round((monthlyHours * HERO_RATE) / 10) * 10;
  return {
    sqft,
    perVisitNeeded,
    weeklyNeeded,
    weekly,
    monthlyHours,
    monthly,
    minApplied,
  };
}

function pushDataLayer(event: string, payload: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...payload });
}

const HERO_EXTRA_OPTIONS = [
  { value: 'washroom-supplies', label: 'Washroom supplies' },
  { value: 'sanitary-bins', label: 'Sanitary bins' },
  { value: 'windows', label: 'Window cleaning' },
  { value: 'carpets', label: 'Carpet cleaning' },
  { value: 'reception', label: 'Reception Management Solutions' },
  { value: 'waste', label: 'Waste Management' },
  { value: 'handyman', label: 'Handy Man' },
  { value: 'fruit-snacks', label: 'Fruit Boxes & Healthy Box Snacks' },
];

export function PriceCalculator({ mode }: PriceCalculatorProps) {
  const [heroStep, setHeroStep] = useState<number>(0); // 0=size, 1=visits, 2=extras, 3=details, 4=result
  const [heroUnit, setHeroUnit] = useState<HeroUnit>('sqft');
  const [heroAmount, setHeroAmount] = useState<number>(HERO_UNITS.sqft.defaultVal);
  const [heroNotSure, setHeroNotSure] = useState<boolean>(false);
  const [heroExtras, setHeroExtras] = useState<string[]>([]);
  const [heroName, setHeroName] = useState('');
  const [heroCompany, setHeroCompany] = useState('');
  const [heroEmail, setHeroEmail] = useState('');
  const [heroPhone, setHeroPhone] = useState('');
  const [heroMessage, setHeroMessage] = useState('');
  const [heroError, setHeroError] = useState('');
  const [size, setSize] = useState<number>(CALCULATOR_CONFIG.defaultSize);
  const [sizeDraft, setSizeDraft] = useState<string | null>(null);
  const [days, setDays] = useState<number>(5);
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

  const activeUnit = HERO_UNITS[heroUnit];
  const heroProgress =
    ((heroAmount - activeUnit.min) / (activeUnit.max - activeUnit.min)) * 100;
  const heroSliderBg = `linear-gradient(90deg, #8e1f5e 0%, #ee2679 ${heroProgress}%, #f1e2ea ${heroProgress}%, #f1e2ea 100%)`;
  const heroEstimate = calcHeroEstimate(heroUnit, heroAmount, days);
  const heroMonthly = heroEstimate.monthly;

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

    const toggleHeroExtra = (val: string) => {
      setHeroExtras((prev) =>
        prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]
      );
    };

    const handleHeroSubmit = () => {
      if (heroName.trim().length <= 1) {
        setHeroError('Please add your name.');
        return;
      }
      if (heroCompany.trim().length <= 1) {
        setHeroError('Please add your company name.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(heroEmail.trim())) {
        setHeroError('Please enter a valid email address.');
        return;
      }
      if (heroPhone.replace(/\D/g, '').length < 10) {
        setHeroError('Please enter a phone number we can call.');
        return;
      }
      setHeroError('');
      const extrasLabels = HERO_EXTRA_OPTIONS.filter((o) =>
        heroExtras.includes(o.value)
      ).map((o) => o.label);
      // Push calculator_lead event (lead endpoint/email sending intentionally skipped).
      pushDataLayer('calculator_lead', {
        unit: heroNotSure ? 'not_sure' : heroUnit,
        amount: heroNotSure ? null : heroAmount,
        days,
        surveyRequired: heroNotSure,
        extrasToQuote: extrasLabels,
        estimate: heroNotSure ? null : heroMonthly,
      });
      setHeroStep(4);
    };

    const goToStep = (next: number) => {
      setHeroStep(next);
      if (next <= 3) {
        pushDataLayer('calculator_step', { step: next + 1, surveyRequired: heroNotSure });
      }
    };

    const handleHeroCta = () => {
      if (heroStep === 0) goToStep(1);
      else if (heroStep === 1) goToStep(2);
      else if (heroStep === 2) goToStep(3);
      else if (heroStep === 3) handleHeroSubmit();
    };

    const heroCtaLabel =
      heroStep === 0
        ? 'Next'
        : heroStep === 1
          ? 'Next'
          : heroStep === 2
            ? 'Next'
            : heroStep === 3
              ? heroNotSure
                ? 'Book my free site survey'
                : 'Show my estimate'
              : 'Call 020 3551 9997';

    const activeVisitOption =
      HERO_VISIT_OPTIONS.find((v) => v.days === days) ?? HERO_VISIT_OPTIONS[1];
    const selectedExtraLabels = HERO_EXTRA_OPTIONS.filter((o) =>
      heroExtras.includes(o.value)
    ).map((o) => o.label);

    return (
      <aside className="calc-card" aria-label="Quick price estimate">
        <div className="calc-left">
          <div className="calc-progress" aria-label={`Step ${Math.min(heroStep + 1, 5)} of 5`}>
            {['Size', 'Visits', 'Extras', 'Details', 'Estimate'].map((label, i) => (
              <span
                key={label}
                className={i === heroStep ? 'current' : i < heroStep ? 'complete' : ''}
                aria-current={i === heroStep ? 'step' : undefined}
              >
                {i + 1}
                <span>{label}</span>
              </span>
            ))}
          </div>

          {heroStep === 0 && (
            <div className="calc-row">
              <div className="calc-label" style={{ marginBottom: 10 }}>
                <span>{calculator.sizeLabel}</span>
              </div>
              <div
                className="calc-unit-tabs"
                style={{ marginTop: 0, marginBottom: 14 }}
                role="group"
                aria-label="Measure by"
              >
                {(['desks', 'sqft', 'sqm'] as HeroUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={!heroNotSure && heroUnit === u}
                    className={!heroNotSure && heroUnit === u ? 'calc-unit-tab active' : 'calc-unit-tab'}
                    onClick={() => {
                      setHeroNotSure(false);
                      setHeroUnit(u);
                      setHeroAmount(HERO_UNITS[u].defaultVal);
                    }}
                  >
                    {HERO_UNITS[u].tab}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={heroNotSure}
                  className={heroNotSure ? 'calc-unit-tab active' : 'calc-unit-tab'}
                  onClick={() => {
                    setHeroNotSure(true);
                    goToStep(1);
                  }}
                >
                  Not sure
                </button>
              </div>
              <div className="calc-label" style={{ justifyContent: 'flex-end', marginBottom: 6 }}>
                <div className="calc-inline-number">
                  <input
                    id="hero-size-val"
                    type="number"
                    aria-label={`Office size in ${activeUnit.tab}`}
                    min={activeUnit.min}
                    max={activeUnit.max}
                    step={activeUnit.step}
                    value={heroAmount}
                    onChange={(e) => {
                      setHeroNotSure(false);
                      const v = Number(e.target.value);
                      if (Number.isFinite(v)) setHeroAmount(v);
                    }}
                    onBlur={() =>
                      setHeroAmount((prev) =>
                        Math.min(activeUnit.max, Math.max(activeUnit.min, Number.isFinite(prev) ? prev : activeUnit.defaultVal))
                      )
                    }
                  />
                  <span>{activeUnit.suffix.trim()}</span>
                </div>
              </div>
              <input
                type="range"
                className="range"
                id="hero-size"
                aria-label={calculator.sizeLabel}
                min={activeUnit.min}
                max={activeUnit.max}
                step={activeUnit.step}
                value={heroAmount}
                style={{ background: heroSliderBg }}
                onChange={(e) => {
                  setHeroNotSure(false);
                  setHeroAmount(Number(e.target.value));
                }}
              />
            </div>
          )}

          {heroStep === 1 && (
            <div className="calc-row">
              <div className="calc-label">
                <span>How often should we clean?</span>
                <button
                  type="button"
                  className="calc-back-btn"
                  onClick={() => setHeroStep(0)}
                >
                  ← Back
                </button>
              </div>
              <p className="calc-hint">
                Contracts start from 10 cleaning hours a week.
              </p>
              <div
                className="days-grid"
                id="hero-days"
                style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}
              >
                {HERO_VISIT_OPTIONS.map((opt) => (
                  <motion.button
                    key={opt.days}
                    type="button"
                    className={days === opt.days ? 'day-btn active' : 'day-btn'}
                    data-days={opt.days}
                    aria-pressed={days === opt.days}
                    onClick={() => {
                      setDays(opt.days);
                      goToStep(2);
                    }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.12, ease: EASE_OUT }}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: 48,
                      padding: '8px 10px',
                      fontSize: 12,
                      lineHeight: 1.25,
                    }}
                  >
                    <span>{opt.label}</span>
                    {opt.popular && (
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 700,
                          opacity: 0.85,
                        }}
                      >
                        Most popular
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {heroStep === 2 && (
            <div className="calc-row">
              <div className="calc-label">
                <span>Anything extra? (optional)</span>
                <button
                  type="button"
                  className="calc-back-btn"
                  onClick={() => setHeroStep(1)}
                >
                  ← Back
                </button>
              </div>
              <div className="calc-extras-list">
                {HERO_EXTRA_OPTIONS.map((opt) => {
                  const active = heroExtras.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      className={active ? 'calc-extra-chip active' : 'calc-extra-chip'}
                      onClick={() => toggleHeroExtra(opt.value)}
                    >
                      <span>{opt.label}</span>
                      <span>{active ? '✓' : '+'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {heroStep === 3 && (
            <div className="calc-row">
              <div className="calc-label">
                <span>Last step: your details</span>
                <button
                  type="button"
                  className="calc-back-btn"
                  onClick={() => setHeroStep(2)}
                >
                  ← Back
                </button>
              </div>
              <div
                className="form-grid"
                style={{ margin: 0, gap: 8, gridTemplateColumns: '1fr' }}
              >
                <input
                  className="field"
                  style={{ padding: '10px 14px' }}
                  type="text"
                  placeholder="Your Name *"
                  aria-label="Your name"
                  autoComplete="name"
                  value={heroName}
                  onChange={(e) => setHeroName(e.target.value)}
                />
                <input
                  className="field"
                  style={{ padding: '10px 14px' }}
                  type="text"
                  placeholder="Company Name *"
                  aria-label="Company name"
                  autoComplete="organization"
                  value={heroCompany}
                  onChange={(e) => setHeroCompany(e.target.value)}
                />
                <input
                  className="field"
                  style={{ padding: '10px 14px' }}
                  type="email"
                  placeholder="Your e-mail *"
                  aria-label="Your e-mail"
                  autoComplete="email"
                  value={heroEmail}
                  onChange={(e) => setHeroEmail(e.target.value)}
                />
                <input
                  className="field"
                  style={{ padding: '10px 14px' }}
                  type="tel"
                  placeholder="Phone *"
                  aria-label="Phone"
                  autoComplete="tel"
                  value={heroPhone}
                  onChange={(e) => setHeroPhone(e.target.value)}
                />
                <input
                  className="field"
                  style={{ padding: '10px 14px' }}
                  type="text"
                  placeholder="Message (optional)"
                  aria-label="Optional message"
                  value={heroMessage}
                  onChange={(e) => setHeroMessage(e.target.value)}
                />
              </div>
              {heroError && (
                <p role="alert" className="calc-error">
                  {heroError}
                </p>
              )}
            </div>
          )}

          {heroStep === 4 && (
            <div className="calc-row calc-result-panel">
              <div className="calc-result-head">
                <h3 className="calc-result-title">
                  {heroNotSure
                    ? `Thanks, ${heroName.trim().split(' ')[0] || 'there'}. Let's book your site survey.`
                    : `Thanks, ${heroName.trim().split(' ')[0] || 'there'}. Here's your estimate.`}
                </h3>
                <button
                  type="button"
                  className="calc-back-btn"
                  onClick={() => {
                    setHeroStep(0);
                    setHeroNotSure(false);
                    setHeroExtras([]);
                    setHeroName('');
                    setHeroCompany('');
                    setHeroEmail('');
                    setHeroPhone('');
                    setHeroMessage('');
                    setHeroError('');
                  }}
                >
                  Restart
                </button>
              </div>
              <p className="calc-result-copy">
                {heroNotSure
                  ? 'Office size to confirm'
                  : `${heroAmount.toLocaleString('en-GB')}${activeUnit.suffix}`}{' '}
                · {activeVisitOption.label.toLowerCase()}
              </p>
              {selectedExtraLabels.length > 0 && (
                <p className="calc-result-extras">
                  <strong>Your extras:</strong> {selectedExtraLabels.join(', ')}. We&apos;ll email you prices for these.
                </p>
              )}
              <p className="calc-result-followup">
                One of our FM specialists will contact you very shortly to follow up.
              </p>
            </div>
          )}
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
              {heroStep === 4
                ? heroNotSure
                  ? 'FREE SITE SURVEY'
                  : 'ESTIMATE ONLY'
                : calculator.outputLabel}
            </small>
            {heroStep < 4 ? (
              <>
                <div className="calc-price" id="hero-price" style={{ fontSize: 22 }}>
                  {heroNotSure
                    ? 'Site survey required'
                    : 'Your estimate is ready'}
                </div>
                <p className="calc-note">
                  {heroNotSure
                    ? 'Free, no obligation. Fixed price after a free site survey.'
                    : 'Enter your details to reveal your monthly cleaning estimate (cleaning only).'}
                </p>
              </>
            ) : heroNotSure ? (
              <>
                <motion.div
                  className="calc-price"
                  id="hero-price"
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  style={{ fontSize: 26 }}
                >
                  Site survey required
                </motion.div>
                <p className="calc-note">
                  Free and no obligation. Fixed price after the survey.
                </p>
                <ul className="calc-check-list">
                  <li>✓ We need to see your office to price it accurately</li>
                  <li>✓ Free and no obligation. Fixed price after the survey</li>
                </ul>
              </>
            ) : (
              <>
                <motion.div
                  className="calc-price"
                  id="hero-price"
                  key={heroMonthly}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                  £{heroMonthly.toLocaleString('en-GB')}{' '}
                  <span className="calc-price-suffix">
                    {calculator.perMonthSuffix} (estimated)
                  </span>
                </motion.div>
                <p className="calc-note">
                  Estimate, not a quote. Cleaning only, excludes extras and equipment
                  hire. Fixed price after a free site survey.
                </p>
                <ul className="calc-check-list">
                  <li>✓ Includes all products and cleaning materials</li>
                  <li>
                    ✓ About {heroEstimate.perVisitNeeded} hours per visit (
                    {heroEstimate.weekly} hours a week)
                  </li>
                  {heroEstimate.minApplied && (
                    <li>✓ Includes our 10-hour weekly minimum</li>
                  )}
                </ul>
              </>
            )}
          </div>
          <Button
            variant="primary"
            href={heroStep === 4 ? 'tel:02035519997' : undefined}
            fullWidth
            showArrow={heroStep < 4}
            onClick={heroStep < 4 ? handleHeroCta : undefined}
            className="calc-cta-btn"
          >
            {heroCtaLabel}
          </Button>
        </div>
      </aside>
    );
  }

  return (
    <section className="section section--blush" id={FULL_PRICING_DATA.id}>
      <div className="container">
        <div className="full-calc">
          <Reveal x={-16} y={0}>
            <span className="eyebrow">{FULL_PRICING_DATA.eyebrow}</span>
            <h2>{FULL_PRICING_DATA.title}</h2>
            <p className="full-calc-sub">{FULL_PRICING_DATA.subtitle}</p>

            <div className="calc-row">
              <div className="calc-label">
                <span>{FULL_PRICING_DATA.sizeLabel}</span>
                <div className="calc-size-input"><input type="number" aria-label="Office size in square feet" min={CALCULATOR_CONFIG.minSize} max={CALCULATOR_CONFIG.maxSize} step={CALCULATOR_CONFIG.stepSize} value={sizeDraft ?? size} onChange={(e)=>{setSizeDraft(e.target.value);const v=Number(e.target.value);if(e.target.value && Number.isFinite(v) && v>=CALCULATOR_CONFIG.minSize && v<=CALCULATOR_CONFIG.maxSize) setSize(v);}} onBlur={()=>{const v=Number(sizeDraft);if(sizeDraft!==null && Number.isFinite(v) && sizeDraft.trim()) setSize(Math.min(CALCULATOR_CONFIG.maxSize,Math.max(CALCULATOR_CONFIG.minSize,Math.round(v/CALCULATOR_CONFIG.stepSize)*CALCULATOR_CONFIG.stepSize)));setSizeDraft(null);}}/><span>sq ft</span></div>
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
                onChange={(e) => {setSizeDraft(null);setSize(Number(e.target.value));}}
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
              <div className="days-grid" id="full-days" role="group" aria-label="Visits per week">
                {CALCULATOR_CONFIG.dayOptions.map((day) => (
                  <motion.button
                    key={day}
                    type="button"
                    className={days === day ? 'day-btn active' : 'day-btn'}
                    data-days={day}
                    aria-pressed={days === day}
                    onClick={() => setDays(day)}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.12, ease: EASE_OUT }}
                  >
                    {day}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="calc-row">
              <div className="calc-label">
                <span>{FULL_PRICING_DATA.extrasLabel}</span>
              </div>
              <div className="extras-grid" id="full-extras" role="group" aria-label="Optional extras">
                {CALCULATOR_CONFIG.extras.map((extra) => {
                  const active = selectedExtras.includes(extra.id);
                  return (
                    <motion.button
                      key={extra.id}
                      type="button"
                      className={active ? 'extra-btn active' : 'extra-btn'}
                      data-extra={extra.cost}
                      aria-pressed={active}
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
            <button className="calc-reset" type="button" onClick={()=>{setSizeDraft(null);setSize(CALCULATOR_CONFIG.defaultSize);setDays(CALCULATOR_CONFIG.defaultDays);setSelectedExtras([]);}}>Reset estimate</button>
          </Reveal>

          <Reveal className="calc-output full-calc-output" delay={0.1}>
            <small>{FULL_PRICING_DATA.outputLabel}</small>
            <motion.div
              className="calc-price"
              id="full-price"
              aria-live="polite"
              key={estimate.formattedRange}
              initial={{ opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {estimate.formattedRange}
            </motion.div>
            <p className="calc-note">{FULL_PRICING_DATA.note}</p>
            <p className="calc-summary">{size.toLocaleString("en-GB")} sq ft · {days} visit{days===1?"":"s"} per week{selectedExtras.length>0?` · ${selectedExtras.length} selected extra(s)`:""}</p>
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
          </Reveal>
        </div>
      </div>
    </section>
  );
}
