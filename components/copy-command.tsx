'use client';

import { useEffect, useRef, useState } from 'react';
import { cloneCommand, copy, type Language } from '@/lib/landing-copy';

export default function CopyCommand({ lang }: { lang: Language }) {
  const t = copy[lang];
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timeout = useRef<number | null>(null);
  useEffect(() => () => { if (timeout.current !== null) window.clearTimeout(timeout.current); }, []);
  async function handleCopy() {
    if (timeout.current !== null) window.clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setStatus('copied');
      timeout.current = window.setTimeout(() => setStatus('idle'), 1800);
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <button className="copy-button interactive-copy" onClick={handleCopy} aria-label={t.copyLabel} type="button">
        {status === 'copied' ? t.copied : t.copy}
      </button>
      <span className="sr-only" role="status">{status === 'copied' ? t.copied : ''}</span>
      {status === 'error' && <p role="status" className="mt-3 text-xs text-dim">{t.copyError}</p>}
      <noscript><style>{'.interactive-copy { display:none !important; }'}</style></noscript>
    </>
  );
}
