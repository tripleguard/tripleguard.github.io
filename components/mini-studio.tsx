'use client';

import { useEffect, useState } from 'react';

const poses = ['greet', 'shy', 'sleep'] as const;

export default function MiniStudio({ labels, play, pause }: {
  labels: readonly string[];
  play: string;
  pause: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [interactive, setInteractive] = useState(false);
  useEffect(() => setInteractive(true), []);

  return <div className="mini-studio">
    {poses.map((pose, i) => {
      const playing = i === active;
      const label = labels[i] + ': ' + (playing ? pause : play);
      const content = <>
        <img src={'/tour/' + pose + (playing ? '-loop' : '-still') + '.webp'}
          loading="lazy" alt="" width="144" height="192" />
        <span>{labels[i]}</span>
      </>;
      return interactive
        ? <button type="button" className="mini-pose" key={pose} aria-label={label}
            aria-pressed={playing} onClick={() => setActive(playing ? null : i)}>{content}</button>
        : <a className="mini-pose" key={pose} aria-label={label}
            href={'/tour/' + pose + '-loop.webp'}>{content}</a>;
    })}
  </div>;
}
