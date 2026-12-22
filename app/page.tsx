'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/header';
import Footer from '@/components/footer';

const repoUrl = 'https://github.com/tripleguard/Vera';
const releasesUrl = `${repoUrl}/releases`;
const docsUrl = 'https://docs.agentvera.ru/';
const cloneCommand = 'git clone https://github.com/tripleguard/Vera.git';

const capabilities = [
  {
    title: 'Голос и диалог',
    text: 'Sherpa-ONNX работает офлайн, Supertonic ставится отдельно, а аудиоустройства меняются без перезапуска.',
  },
  {
    title: 'Управление Windows',
    text: 'Запуск приложений, окна, громкость, яркость, музыка и питание, плюс управление виджетом через системный трей.',
  },
  {
    title: 'Локальная память',
    text: 'Факты, предпочтения и проекты хранятся на компьютере и находятся гибридным поиском.',
  },
  {
    title: 'Файлы и документы',
    text: 'Поиск файлов, drag-and-drop, чтение PDF, DOCX, XLSX, PPTX, кода и других форматов.',
  },
  {
    title: 'Tools и Skills',
    text: 'Интерпретатор Python, веб-поиск и локальные инструкции для специализированных сценариев.',
  },
  {
    title: 'Создание материалов',
    text: 'Презентации, отчёты, статьи и текстовые документы с сохранением готового файла.',
  },
  {
    title: 'Задачи по расписанию',
    text: 'Таймеры, напоминания и периодические действия, которыми можно управлять голосом или в GUI.',
  },
  {
    title: 'Полноценный текстовый режим',
    text: 'Чат работает без микрофона, STT и Supertonic, а интерфейс отдельно показывает состояние каждого компонента.',
  },
  {
    title: 'Веб и внешние LLM',
    text: 'Brave Search с fallback на DuckDuckGo, погода по городу из памяти, а также Ollama и LM Studio.',
  },
  {
    title: 'Мультимодальность',
    text: 'Изображения и скриншоты можно отправлять вместе с текстом для анализа локальной vision-моделью.',
  },
  {
    title: 'Продуктивность',
    text: 'Таймеры, периодические задачи, заметки, чек-листы и холст живут рядом в интерфейсе.',
  },
  {
    title: 'Надёжность',
    text: 'Диагностика LLM, TTS, STT и audio, обновление llama.cpp из GUI, автоперезапуск backend и защищённый IPC.',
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
          <div className="container mx-auto px-5 hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">Vera</h1>
              <p className="hero-lead">Голосовой и текстовый помощник для Windows. Работа с файлами, приложениями и локальными моделями.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={releasesUrl}>Скачать для Windows</Link>
                <Link className="button" href={repoUrl} target="_blank" rel="noopener noreferrer">Исходный код</Link>
              </div>
            </div>
            <figure className="product-preview">
              <a href="/vera-app.png" target="_blank" rel="noopener noreferrer" aria-label="Открыть скриншот Vera в полном размере">
                <img src="/vera-app.png" alt="Новая сессия Vera в светлой теме Сакура: боковая панель, аватар и поле сообщения" width="1440" height="840" fetchPriority="high" />
              </a>
              <figcaption>Интерфейс новой версии Vera 1.1.3</figcaption>
            </figure>
          </div>
        </section>

        <section id="features" className="section-editorial border-b border-border py-16 sm:py-24">
          <div className="container mx-auto px-5">
            <div className="editorial-heading">
              <div>
                <h2>Возможности</h2>
              </div>
              <p>
                Vera соединяет локальную модель, память и системные инструменты в одном
                приложении. Нужные функции рядом, но не мешают обычному разговору.
              </p>
            </div>

            <div className="features-showcase mt-0">
              {capabilities.map(({ title, text }) => (
                <article
                  className="feature-card"
                  key={title}
                >
                  <div className="feature-copy">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="local" className="privacy-section border-b border-border py-16 sm:py-24">
          <div className="container mx-auto grid gap-16 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="privacy-copy">
              <h2>Локальная работа</h2>
              <p>
                Vera работает локально: распознавание речи, локальная модель, память, история
                и файлы обрабатываются на вашем компьютере. Никакой фоновой отправки данных нет.
                Сеть используется только по вашему явному запросу — для веб-поиска, погоды,
                курсов валют или выбранного вами внешнего LLM.
              </p>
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
                <h2>Установка</h2>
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
