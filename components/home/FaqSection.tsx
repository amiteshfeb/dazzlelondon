'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, Reveal } from '@/components/motion';
import { FAQ_DATA } from '@/data/home';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const midpoint = Math.ceil(FAQ_DATA.items.length / 2);
  const leftItems = FAQ_DATA.items.slice(0, midpoint);
  const rightItems = FAQ_DATA.items.slice(midpoint);

  const renderItem = (item: (typeof FAQ_DATA.items)[number], index: number) => {
    const isOpen = openIndex === index;
    return (
      <div key={item.question} className={isOpen ? 'faq-item open' : 'faq-item'}>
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
              <div id={`faq-answer-${index}`} className="faq-a">
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="section faq-section-ux" id={FAQ_DATA.id}>
      <div className="container">
        <Reveal className="faq-top-row">
          <div className="faq-top-copy">
            <span className="eyebrow">{FAQ_DATA.eyebrow}</span>
            <h2>{FAQ_DATA.title}</h2>
            <p>{FAQ_DATA.description}</p>
          </div>
          <div className="faq-top-media">
            <img
              src="/assets/faq-live-office-cleaning.webp"
              alt="Office cleaning operative caring for workplace floors"
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="faq-panes">
          <div className="faq-pane">
            {leftItems.map((item, idx) => renderItem(item, idx))}
          </div>
          <div className="faq-pane">
            {rightItems.map((item, idx) => renderItem(item, idx + midpoint))}
          </div>
        </div>
      </div>
    </section>
  );
}
