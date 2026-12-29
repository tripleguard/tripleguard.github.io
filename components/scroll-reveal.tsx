'use client';

import { useEffect } from 'react';

// Enhancement only: without JavaScript, an observer, or motion, all content is visible.
export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const belowFold = elements.filter(el => el.getBoundingClientRect().top > innerHeight + 20);
    const show = (element: HTMLElement) => {
      element.classList.remove('reveal-pending');
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target as HTMLElement);
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    for (const element of belowFold) {
      element.classList.add('reveal-pending');
      observer.observe(element);
    }
    const focus = (event: FocusEvent) => {
      const element = (event.target as Element | null)?.closest<HTMLElement>('[data-reveal]');
      if (element) show(element);
    };
    document.addEventListener('focusin', focus);
    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', focus);
      belowFold.forEach(element => element.classList.remove('reveal-pending'));
    };
  }, []);
  return null;
}
