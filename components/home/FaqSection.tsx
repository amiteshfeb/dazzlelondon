'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, Reveal, Stagger, StaggerItem } from '@/components/motion';
import { FAQ_DATA } from '@/data/home';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="section" id={FAQ_DATA.id}>
      <div className="container faq-modern-grid">
        <Reveal className="faq-intro">
          <span className="eyebrow">{FAQ_DATA.eyebrow}</span>
          <h2>{FAQ_DATA.title}</h2>
          <p>{FAQ_DATA.description}</p>
          <img src="/assets/faq-live-office-cleaning.webp" alt="Office cleaning operative caring for workplace floors" loading="lazy" />
        </Reveal>

        <Stagger className="faq-list" staggerDelay={0.06}>
          {FAQ_DATA.items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <StaggerItem key={item.question}>
                <div className={isOpen ? 'faq-item open' : 'faq-item'}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleItem(index)}
                  >
                    {item.question}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_OUT }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div id={`faq-answer-${index}`} className="faq-a">{item.answer}</div>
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
