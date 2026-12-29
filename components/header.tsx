'use client';

import { useEffect, useRef } from 'react';
import { Menu } from 'lucide-react';
import { copy, docPages, pages, repo, type Language } from '@/lib/landing-copy';

export default function Header({ lang }: { lang: Language }) {
  const t = copy[lang], other = lang === 'ru' ? 'en' : 'ru';
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const alternate = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;
    const anchors = ['features', 'local', 'start'];
    const update = () => {
      frame = 0;
      header.current?.classList.toggle('site-header-scrolled', window.scrollY > 12);
      const current = anchors.includes(location.hash.slice(1)) ? location.hash : '';
      // Keep direct deep links intact; without a fragment match the section being read.
      const currentAnchor = current || anchors.slice().reverse().find(id => {
        const node = document.getElementById(id);
        return node && node.getBoundingClientRect().top <= 130;
      });
      if (alternate.current) {
        alternate.current.href = pages[other] + (currentAnchor ? '#' + currentAnchor.replace(/^#/, '') : '');
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onOutside = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector('summary')?.focus({ preventScroll: true });
      }
    };
    const onResize = () => {
      if (window.innerWidth > 940 && menu.current) menu.current.open = false;
      schedule();
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', update);
    window.addEventListener('popstate', update);
    window.addEventListener('pageshow', update);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', update);
      window.removeEventListener('popstate', update);
      window.removeEventListener('pageshow', update);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [other]);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <header className="site-header" ref={header}>
      <div className="header-container">
        <a href={pages[lang]} className="brand" aria-label="Vera" onClick={closeMenu}>
          <span className="brand-mark"><img src="/vera.svg" alt="" width="31" height="31" /></span>
          Vera
        </a>
        <div className="header-actions">
          <nav className="top-nav" aria-label={t.nav}>
            <a href="#features">{t.features}</a>
            <a href="#local">{t.privacy}</a>
            <a href={repo}>GitHub</a>
          </nav>
          <a className="header-docs" href={docPages[lang]} aria-label={t.docs}>
            <span className="docs-label">{t.docs}</span><span className="docs-short">{t.docsShort}</span>
          </a>
          <nav className="languages" aria-label={t.language}>
            <a href={pages.ru} hrefLang="ru" lang="ru" aria-label="Русский" aria-current={lang === 'ru' ? 'page' : undefined} ref={lang === 'en' ? alternate : undefined}>RU</a>
            <a href={pages.en} hrefLang="en" lang="en" aria-label="English" aria-current={lang === 'en' ? 'page' : undefined} ref={lang === 'ru' ? alternate : undefined}>EN</a>
          </nav>
          <a className="header-cta" href="#start">{t.install}</a>
          <details className="mobile-menu" ref={menu}>
            <summary aria-label={t.menu}><Menu size={19} aria-hidden="true" strokeWidth={1.7} /></summary>
            <nav className="mobile-nav" aria-label={t.mobileNav}>
              <a href="#features" onClick={closeMenu}>{t.features}</a>
              <a href="#local" onClick={closeMenu}>{t.privacy}</a>
              <a href="#start" className="header-install" onClick={closeMenu}>{t.install}</a>
              <a href={repo} onClick={closeMenu}>GitHub</a>
              <a href={docPages[lang]} onClick={closeMenu}>{t.docs}</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
