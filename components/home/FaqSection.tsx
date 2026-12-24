'use client';

import { useState } from 'react';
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
        <div className="section-head">
          <span className="eyebrow">{FAQ_DATA.eyebrow}</span>
          <h2>{FAQ_DATA.title}</h2>
          <p>{FAQ_DATA.description}</p>
        </div>

        <div className="faq-list">
          {FAQ_DATA.items.map((item, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <div
                key={item.question}
                className={isOpen ? 'faq-item open' : 'faq-item'}
              >
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(index)}
                >
                  {item.question}
                </button>
                <div className="faq-a">{item.answer}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
