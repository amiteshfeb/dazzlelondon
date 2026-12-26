'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { EASE_OUT, Reveal, Stagger, StaggerItem } from '@/components/motion';
import { OFFICE_FAQ_DATA } from '@/data/office-cleaning';

export function OfficeFaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="section oc-section" id={OFFICE_FAQ_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{OFFICE_FAQ_DATA.eyebrow}</span>
          <h2>{OFFICE_FAQ_DATA.title}</h2>
          <p>{OFFICE_FAQ_DATA.description}</p>
        </Reveal>

        <Stagger className="oc-faq-list" staggerDelay={0.06}>
          {OFFICE_FAQ_DATA.items.map((item, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <StaggerItem key={item.question}>
                <div
                  className={isOpen ? 'oc-faq-item is-open' : 'oc-faq-item'}
                >
                  <button
                    type="button"
                    className="oc-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                  >
                    <span>{item.question}</span>
                    <span className="oc-faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: EASE_OUT }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="oc-faq-a">{item.answer}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
