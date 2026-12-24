'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, Reveal, Stagger, StaggerItem } from '@/components/motion';
import { FAQ_DATA } from '@/data/home';

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="section" id={FAQ_DATA.id}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{FAQ_DATA.eyebrow}</span>
          <h2>{FAQ_DATA.title}</h2>
          <p>{FAQ_DATA.description}</p>
        </Reveal>

        <Stagger className="faq-list" staggerDelay={0.06}>
          {FAQ_DATA.items.map((item, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <StaggerItem key={item.question}>
                <div className={isOpen ? 'faq-item open' : 'faq-item'}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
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
                        <div className="faq-a">{item.answer}</div>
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
