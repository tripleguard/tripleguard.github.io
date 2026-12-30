'use client';

import { useEffect } from 'react';

// Content is never hidden while waiting for hydration or for an observer.
export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        if (motion.matches && !el.matches(':focus-within')) el.classList.add('reveal-once');
      }
    });
    const finish = (event: Event) => {
      if (event.target instanceof Element) event.target.closest('.reveal-once')?.classList.remove('reveal-once');
    };
    const stop = () => {
      if (!motion.matches) {
        observer.disconnect();
        document.querySelectorAll('.reveal-once').forEach(el => el.classList.remove('reveal-once'));
      }
    };
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    const events = ['focusin', 'animationend', 'animationcancel'];
    events.forEach(name => document.addEventListener(name, finish));
    motion.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      events.forEach(name => document.removeEventListener(name, finish));
      motion.removeEventListener('change', stop);
      document.querySelectorAll('.reveal-once').forEach(el => el.classList.remove('reveal-once'));
    };
  }, []);
  return null;
}
