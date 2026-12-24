import { copy, docPages, repo, type Language } from '@/lib/landing-copy';

export default function Footer({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <footer className="site-footer">
      <div className="container mx-auto flex flex-col gap-5 px-5 py-8 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>{t.footer}</p>
        <nav className="flex flex-wrap gap-5" aria-label={t.footerNav}>
          <a href={docPages[lang]}>{t.docs}</a>
          <a href={repo}>GitHub</a>
          <a href={repo + '/releases'}>{t.releases}</a>
        </nav>
      </div>
    </footer>
  );
}
