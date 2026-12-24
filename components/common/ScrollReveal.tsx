'use client';

import { useEffect } from 'react';

export function ScrollReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main .section'));
    if (sections.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('is-inview'));
      return;
    }

    document.documentElement.classList.add('sr-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        section.classList.add('is-inview');
      } else {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
