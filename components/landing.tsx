import Header from '@/components/header';
import Footer from '@/components/footer';
import CopyCommand from '@/components/copy-command';
import MiniStudio from '@/components/mini-studio';
import ScrollReveal from '@/components/scroll-reveal';
import { ArrowDownToLine, ArrowRight, ArrowUpRight } from 'lucide-react';
import { copy, release, docPages, cloneCommand, type Language } from '@/lib/landing-copy';

export default function Landing({ lang }: { lang: Language }) {
  const t = copy[lang], docs = docPages[lang];
  const sizes = [[1250, 800], lang === 'en' ? [980, 640] : [1280, 800], [1240, 850]];
  function screen(i: number) {
    const [id, label, alt, caption] = t.views[i];
    const url = '/tour/' + id + '-' + lang + '.webp';
    return <figure className={'screen screen-' + id} id={id} data-reveal={i > 0 ? '' : undefined}>
      <a className="screen-image" href={url} aria-label={label + ': ' + t.openImage}>
        <img src={url} alt={alt} width={sizes[i][0]} height={sizes[i][1]}
          loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'auto' : 'high'}/>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>;
  }
  return <>
    <a className="skip-link" href="#main">{t.skip}</a><Header lang={lang}/>
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div>
          <p className="product-label">{t.eyebrow}</p>
          <h1 id="hero-title">{t.heroTitle[0]}<br/>{t.heroTitle[1]}</h1>
        </div>
        <div className="hero-text">
          <p className="hero-lead">{t.heroLead}</p>
          <div className="hero-actions"><a className="button button-primary" href={docs+'#source-install'}>{t.heroStart}<ArrowRight size={15}/></a></div>
          <p className="hero-edition">{t.edition}<span aria-hidden="true"> · </span><a href={release}>{t.editionLegacy}</a></p>
        </div>
      </section>
      <section className="workspace wrap" id="features" aria-label={t.gallery}>
        {screen(0)}
        <div className="chapter">
          <div className="chapter-intro">
            <div data-reveal=""><p className="chapter-label">{t.fileLabel}</p><h2>{t.fileTitle}</h2></div>
            <div className="chapter-copy" data-reveal=""><p>{t.fileLead}</p><a className="quiet-link" href={docs+'#workspace'}>{t.guideFiles}<ArrowUpRight size={14}/></a></div>
          </div>
          {screen(1)}
        </div>
        <div className="chapter">
          <div className="chapter-intro">
            <div data-reveal=""><p className="chapter-label">{t.memoryLabel}</p><h2>{t.memoryTitle}</h2></div>
            <div className="chapter-copy" data-reveal=""><p>{t.memoryLead}</p><a className="quiet-link" href={docs+'#automation'}>{t.guideAutomation}<ArrowUpRight size={14}/></a></div>
          </div>
          {screen(2)}
        </div>
      </section>
      <section className="wrap mini-layout chapter" id="mini-vera">
        <div className="chapter-copy" data-reveal=""><p className="chapter-label">{t.miniLabel}</p><h2>{t.miniTitle}</h2><p>{t.miniLead}</p><a className="quiet-link" href={docs+'#mini-vera'}>{t.miniDocs}<ArrowUpRight size={14}/></a></div>
        <div data-reveal=""><MiniStudio labels={t.poses} play={t.play} pause={t.pause}/></div>
      </section>
      <section className="wrap local chapter" id="local">
        <div className="chapter-copy" data-reveal=""><p className="chapter-label">{t.privacy}</p><h2>{t.local}</h2><p>{t.localText}</p><a className="quiet-link" href={docs+'#voice'}>{t.guideVoice}<ArrowUpRight size={14}/></a></div>
        <dl className="stack" data-reveal="">{t.stack.map(([label,tech,note])=><div key={label}><dt>{label}</dt><dd><strong>{tech}</strong><p>{note}</p></dd></div>)}</dl>
      </section>
      <section id="start" className="start-section wrap chapter">
        <div className="start-copy chapter-copy" data-reveal=""><h2>{t.startTitle}</h2><p>{t.installLead}</p><div className="actions"><a className="button button-primary" href={docs+'#install'}>{t.openDocs}<ArrowRight size={15}/></a><a className="quiet-link" href={release}><ArrowDownToLine size={14}/>{t.download}</a></div></div>
        <div data-reveal=""><div className="start-terminal"><div className="terminal-top"><span>{t.terminal}</span><CopyCommand lang={lang}/></div><code className="clone-command">{cloneCommand}</code></div><p className="terminal-follow"><a href={docs+'#source-install'}>{t.followSetup} <ArrowUpRight size={13}/></a></p></div>
      </section>
    </main><Footer lang={lang}/>
    <ScrollReveal/>
  </>;
}
