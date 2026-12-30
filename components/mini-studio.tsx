'use client';

import { useEffect, useRef, useState } from 'react';

const poses = ['greet', 'shy', 'sleep'] as const;
// One cycle of the six-frame greeting WebP.
const greetingDuration = 1860;

export default function MiniStudio({ labels, play, pause }: {
  labels: readonly string[];
  play: string;
  pause: string;
}) {
  const section = useRef<HTMLDivElement>(null);
  const firstLook = useRef(true);
  const [active, setActive] = useState<number | 'intro' | null>(null);
  const [interactive, setInteractive] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setInteractive(true);
    const el = section.current;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    if (!el || !motion.matches || !('IntersectionObserver' in window)) return;
    const stopIntro = () => setActive(current => current === 'intro' ? null : current);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35 && firstLook.current && !document.hidden && motion.matches) {
          firstLook.current = false;
          setActive('intro');
        } else if (!entry.isIntersecting) stopIntro();
      }
    }, { threshold: [0, 0.35] });
    const onPreference = () => { if (!motion.matches) stopIntro(); };
    const onVisibility = () => { if (document.hidden) stopIntro(); };
    observer.observe(el);
    motion.addEventListener('change', onPreference);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', onPreference);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearTimeout(timer.current);
    };
  }, []);

  function finishIntro() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(current => current === 'intro' ? null : current), greetingDuration);
  }

  return <div className="mini-studio" ref={section}>
    {poses.map((pose, i) => {
      const playing = i === active || (i === 0 && active === 'intro');
      const label = labels[i] + ': ' + (playing ? pause : play);
      const content = <>
        <img src={'/tour/' + pose + (playing ? '-loop' : '-still') + '.webp'}
          loading="lazy" alt="" width="144" height="192"
          onLoad={i === 0 && active === 'intro' ? finishIntro : undefined}
          onError={i === 0 && active === 'intro' ? () => setActive(current => current === 'intro' ? null : current) : undefined}/>
        <span>{labels[i]}</span>
      </>;
      return interactive
        ? <button type="button" className="mini-pose" key={pose} aria-label={label}
            aria-pressed={playing} onClick={() => { firstLook.current = false; setActive(playing ? null : i); }}>{content}</button>
        : <a className="mini-pose" key={pose} aria-label={label}
            href={'/tour/' + pose + '-loop.webp'}>{content}</a>;
    })}
  </div>;
}
