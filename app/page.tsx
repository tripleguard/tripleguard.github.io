'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  CalendarClock,
  Check,
  Cloud,
  Copy,
  Download,
  Eye,
  FileText,
  Github,
  Globe,
  Keyboard,
  Mic,
  Monitor,
  Presentation,
  Sparkles,
  Wrench,
} from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';

const repoUrl = 'https://github.com/tripleguard/Vera';
const releasesUrl = `${repoUrl}/releases`;
const docsUrl = 'https://docs.agentvera.ru/';
const cloneCommand = 'git clone https://github.com/tripleguard/Vera.git';

const capabilities = [
  {
    icon: Mic,
    title: 'Голос и диалог',
    text: 'Sherpa-ONNX работает офлайн, Supertonic ставится отдельно, а аудиоустройства меняются без перезапуска.',
    meta: 'Sherpa-ONNX · Supertonic',
  },
  {
    icon: Monitor,
    title: 'Управление Windows',
    text: 'Запуск приложений, окна, громкость, яркость, музыка и питание, плюс управление виджетом через системный трей.',
    meta: 'Приложения · окна · система',
  },
  {
    icon: BrainCircuit,
    title: 'Локальная память',
    text: 'Факты, предпочтения и проекты хранятся на компьютере и находятся гибридным поиском.',
    meta: 'BM25 · SQLite · JSON',
  },
  {
    icon: FileText,
    title: 'Файлы и документы',
    text: 'Поиск файлов, drag-and-drop, чтение PDF, DOCX, XLSX, PPTX, кода и других форматов.',
    meta: 'PDF · DOCX · XLSX · PPTX',
  },
  {
    icon: Wrench,
    title: 'Tools и Skills',
    text: 'Интерпретатор Python, веб-поиск и локальные инструкции для специализированных сценариев.',
    meta: 'Python · Skills · Web',
  },
  {
    icon: Presentation,
    title: 'Создание материалов',
    text: 'Презентации, отчёты, статьи и текстовые документы с сохранением готового файла.',
    meta: 'PPTX · отчёты · документы',
  },
  {
    icon: CalendarClock,
    title: 'Задачи по расписанию',
    text: 'Таймеры, напоминания и периодические действия, которыми можно управлять голосом или в GUI.',
    meta: 'Таймеры · расписание',
  },
  {
    icon: Keyboard,
    title: 'Полноценный текстовый режим',
    text: 'Чат работает без микрофона, STT и Supertonic, а интерфейс отдельно показывает состояние каждого компонента.',
    meta: 'Без микрофона и TTS',
  },
  {
    icon: Globe,
    title: 'Веб и внешние LLM',
    text: 'Brave Search с fallback на DuckDuckGo, погода по городу из памяти, а также Ollama и LM Studio.',
    meta: 'Brave · DuckDuckGo · Ollama',
  },
  {
    icon: Eye,
    title: 'Мультимодальность',
    text: 'Изображения и скриншоты можно отправлять вместе с текстом для анализа локальной vision-моделью.',
    meta: 'Текст + изображение',
  },
  {
    icon: CalendarClock,
    title: 'Продуктивность',
    text: 'Таймеры, периодические задачи, заметки, чек-листы и холст живут рядом в интерфейсе.',
    meta: 'Заметки · чек-листы · canvas',
  },
  {
    icon: Sparkles,
    title: 'Надёжность',
    text: 'Диагностика LLM, TTS, STT и audio, обновление llama.cpp из GUI, автоперезапуск backend и защищённый IPC.',
    meta: 'IPC · status · restart',
  },
];

const localStack = [
  ['Распознавание', 'Sherpa-ONNX', 'на устройстве'],
  ['Модель', 'GGUF / Ollama', 'ваш выбор'],
  ['Голос', 'Supertonic', 'необязательно'],
  ['Память', 'SQLite + JSON', 'на устройстве'],
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function handleCopy() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(cloneCommand);
    } catch {
      setCopyError(true);
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="hero-surface" aria-labelledby="hero-title">
          <div className="container hero-layout mx-auto px-5">
            <div className="hero-copy">
              <p className="hero-motto"><span className="status-dot" /> Локальный AI-агент для Windows</p>
              <h1 id="hero-title">Ваш компьютер.<br /><span>Ваши данные.</span><br />Ваша Vera.</h1>
              <p className="hero-lead">Помощница, которая слышит, помнит и действует. Голос, текст, файлы и повседневные задачи — в одном приложении, под вашим контролем.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={releasesUrl}><Download className="h-4 w-4" /> Скачать для Windows <ArrowRight className="h-4 w-4" /></Link>
                <Link className="button" href={repoUrl} target="_blank" rel="noopener noreferrer"><Github className="h-4 w-4" /> GitHub</Link>
              </div>
              <div className="hero-facts"><span>Windows 10/11</span><span>Open source</span><span>Без обязательного облака</span></div>
            </div>
            <div className="character-stage">
              <div className="stage-label"><span><img src="/vera.svg" width="32" height="32" alt="" /> Vera</span><span className="local-tag"><i /> На вашем устройстве</span></div>
              <div className="character-orbit" aria-hidden="true"><div /><div /></div>
              <img src="/vera-welcome.webp" className="character-portrait" alt="Вера — улыбающаяся девушка с сиреневыми волосами" width="408" height="512" fetchPriority="high" />
              <div className="speech-card"><span className="speech-icon"><Mic size={19} /></span><div><small>Голос или текст</small><strong>Привет! Чем помочь?</strong></div></div>
              <div className="stage-caption"><span>veritas localis</span><span>Приватность по умолчанию</span></div>
            </div>
          </div>
        </section>

        <div className="quick-strip">
          <div className="container mx-auto px-5 quick-grid">
            <div><Mic size={22} /><span><b>Говорите естественно</b><small>Голос или клавиатура</small></span></div>
            <div><BrainCircuit size={22} /><span><b>Помнит контекст</b><small>Локальная память</small></span></div>
            <div><Monitor size={22} /><span><b>Действует на ПК</b><small>Приложения и файлы</small></span></div>
          </div>
        </div>

        <section id="features" className="section-editorial border-b border-border py-16 sm:py-24">
          <div className="container mx-auto px-5">
            <div className="editorial-heading">
              <div>
                <p className="section-kicker">Возможности</p>
                <h2>Всё нужное — рядом.</h2>
              </div>
              <p>
                Vera соединяет локальную модель, память и системные инструменты в одном
                приложении. Нужные функции рядом, но не мешают обычному разговору.
              </p>
            </div>

            <div className="features-showcase mt-10">
              {capabilities.map(({ icon: Icon, title, text, meta }, index) => (
                <article
                  className={`feature-card ${index < 2 ? 'feature-card-wide' : ''}`}

                  key={title}
                >
                  <div className="feature-icon"><Icon className="h-5 w-5" /></div>
                  <div className="feature-copy">
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span>{meta}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="local" className="privacy-section border-b border-border py-16 sm:py-24">
          <div className="container mx-auto grid gap-16 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="privacy-copy">
              <p className="section-kicker">Приватность</p>
              <h2>Ваши данные остаются у вас.</h2>
              <p>
                Vera работает локально: распознавание речи, локальная модель, память, история
                и файлы обрабатываются на вашем компьютере. Никакой фоновой отправки данных нет.
                Сеть используется только по вашему явному запросу — для веб-поиска, погоды,
                курсов валют или выбранного вами внешнего LLM.
              </p>
              <div className="privacy-mark">
                <Cloud className="h-5 w-5" />
                <span><strong>0</strong> обязательных облачных сервисов</span>
              </div>
            </div>

            <div className="local-stack">
              {localStack.map(([label, technology, mode]) => (
                <div className="stack-row" key={label}>
                  <span>{label}</span>
                  <strong>{technology}</strong>
                  <small>{mode}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="start-section py-20 sm:py-28">
          <div className="container mx-auto px-5">
            <div className="start-panel">
              <div className="start-copy">
                <p className="section-kicker">Начать работу</p>
                <h2>Открытая. Бесплатная.<br />Ваша.</h2>
                <p>Скачайте готовую сборку для Windows или запустите Vera из исходников.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link className="button button-primary" href={releasesUrl}>Скачать релиз</Link>
                  <Link className="button button-light" href={docsUrl}>Открыть документацию</Link>
                </div>
              </div>

              <div className="start-terminal">
                <div className="terminal-label"><span>PowerShell</span></div>
                <div className="clone-command">
                  <span className="terminal-prompt">›</span>
                  <span className="clone-command-text">{cloneCommand}</span>
                </div>
                <button className="copy-button" onClick={handleCopy} aria-label="Копировать git clone" type="button">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span aria-live="polite">{copied ? 'Скопировано' : 'Скопировать'}</span>
                </button>
                {copyError && <p role="status" className="mt-3 text-xs text-dim">Не удалось скопировать. Выделите команду и скопируйте вручную.</p>}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
