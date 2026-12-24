'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT, Reveal } from '@/components/motion';
import { PEOPLE_DATA } from '@/data/home';

function SparkleStar() {
  return (
    <svg
      className="person-sparkle"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 0C17.1 10.6 21.4 14.9 32 16C21.4 17.1 17.1 21.4 16 32C14.9 21.4 10.6 17.1 0 16C10.6 14.9 14.9 10.6 16 0Z"
        fill="#ff2e88"
      />
    </svg>
  );
}

export function PeopleSection() {
  const people = PEOPLE_DATA.people;
  const total = people.length;
  const [activeIndex, setActiveIndex] = useState(Math.floor(total / 2));

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const getOffset = (idx: number) => {
    let offset = idx - activeIndex;
    const half = Math.floor(total / 2);
    if (offset > half) offset -= total;
    if (offset < -half) offset += total;
    return offset;
  };

  return (
    <section className="section section--alt people-section" id={PEOPLE_DATA.id}>
      <div className="container">
        <Reveal className="people-header">
          <h2>{PEOPLE_DATA.title}</h2>
        </Reveal>
      </div>

      <div className="people-carousel" aria-label={PEOPLE_DATA.title}>
        <div className="people-stage">
          {people.map((person, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const translateX = offset * 268;
            const scale = isActive ? 1.1 : Math.max(0.86, 0.94 - absOffset * 0.03);
            const zIndex = 10 - absOffset;
            const opacity = absOffset > 3 ? 0 : isActive ? 1 : 0.92;

            return (
              <motion.button
                key={person.imageSrc}
                type="button"
                className={isActive ? 'person-card is-active' : 'person-card'}
                onClick={() => setActiveIndex(idx)}
                aria-label={`${person.name} — ${person.role}`}
                aria-current={isActive ? 'true' : undefined}
                initial={false}
                animate={{
                  x: translateX,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <div className="person-card-inner">
                  <img src={person.imageSrc} alt={person.imageAlt} />
                  <div className="person-overlay">
                    <strong>{person.name}</strong>
                    <small>{person.role}</small>
                  </div>
                </div>
                {isActive && <SparkleStar />}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="people-controls">
        <button
          type="button"
          className="people-arrow people-arrow--prev"
          onClick={goPrev}
          aria-label="Previous team member"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className="people-dots" role="tablist" aria-label="Team slides">
          {people.map((person, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={person.imageSrc}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View ${person.name}`}
                className={isActive ? 'people-dot is-active' : 'people-dot'}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="people-arrow people-arrow--next"
          onClick={goNext}
          aria-label="Next team member"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
