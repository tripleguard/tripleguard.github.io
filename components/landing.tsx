import Header from '@/components/header';
import Footer from '@/components/footer';
import CopyCommand from '@/components/copy-command';
import { copy, repo, release, docPages, cloneCommand, type Language } from '@/lib/landing-copy';

export default function Landing({ lang }: { lang: Language }) {
  const t = copy[lang], docsUrl = docPages[lang];
  return (
    <div className="min-h-screen text-foreground">
      <a className="skip-link" href="#main">{t.skip}</a>
      <Header lang={lang} />
      <main id="main">
        <section className="hero-surface" aria-labelledby="hero-title">
          <div className="container mx-auto px-5 hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">Vera</h1>
              <p className="hero-lead">{t.heroLead}</p>
              <div className="hero-actions">
                <a className="button button-primary" href={release}>{t.heroRelease}</a>
                <a className="button" href={repo}>{t.heroSource}</a>
                <a className="button" href={docsUrl}>{t.heroDocs}</a>
              </div>
              <p className="hero-edition"><a href="#start">{t.edition}</a></p>
            </div>
            <figure className="product-preview">
              <a href={t.preview.src} aria-label={t.preview.open}>
                <img src={t.preview.src} alt={t.preview.alt} width={t.preview.width} height={t.preview.height} fetchPriority="high" />
              </a>
              <figcaption>{t.preview.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section id="features" className="section-editorial border-b border-border py-16 sm:py-24" aria-labelledby="features-title">
          <div className="container mx-auto px-5">
            <div className="editorial-heading">
              <div><h2 id="features-title">{t.features}</h2></div>
              <p>{t.featuresLead}</p>
            </div>
            <div className="features-showcase mt-0">
              {t.cards.map(([title, text]) => (
                <article className="feature-card" key={title}>
                  <div className="feature-copy"><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="local" className="privacy-section border-b border-border py-16 sm:py-24" aria-labelledby="local-title">
          <div className="container mx-auto grid gap-16 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="privacy-copy"><h2 id="local-title">{t.local}</h2><p>{t.localText}</p></div>
            <div className="local-stack">
              {t.stack.map(([label, technology, mode]) => (
                <div className="stack-row" key={label}><span>{label}</span><strong>{technology}</strong><small>{mode}</small></div>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="start-section py-20 sm:py-28" aria-labelledby="install-title">
          <div className="container mx-auto px-5">
            <div className="start-panel">
              <div className="start-copy">
                <h2 id="install-title">{t.install}</h2><p>{t.installLead}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a className="button button-primary" href={release}>{t.download}</a>
                  <a className="button button-light" href={docsUrl + '#install'}>{t.openDocs}</a>
                </div>
              </div>

              <div className="start-terminal">
                <div className="terminal-label"><span>{t.terminal}</span></div>
                <div className="clone-command">
                  <span className="terminal-prompt" aria-hidden="true">›</span>
                  <code className="clone-command-text">{cloneCommand}</code>
                </div>
                <CopyCommand lang={lang} />
                <p className="terminal-follow"><a href={docsUrl + '#source-install'}>{t.followSetup}</a></p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
