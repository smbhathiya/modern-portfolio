'use client';

import { useEffect, useState } from 'react';

type Props = { words: string[]; className?: string };

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;
const GAP_MS = 350;

/** Cycles through `words`, typing and deleting each with a blinking block cursor. */
export default function Typewriter({ words, className }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  const word = words.length ? words[index % words.length] : '';

  useEffect(() => {
    if (!word) return;
    let delay: number;
    let next: () => void;

    if (!deleting && text === word) {
      if (words.length < 2) return; // nothing to cycle to
      delay = HOLD_MS;
      next = () => setDeleting(true);
    } else if (deleting && text === '') {
      delay = GAP_MS;
      next = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      };
    } else if (deleting) {
      delay = DELETE_MS;
      next = () => setText(word.slice(0, text.length - 1));
    } else {
      delay = TYPE_MS + (text.length % 3) * 15;
      next = () => setText(word.slice(0, text.length + 1));
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [text, deleting, word, words.length]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className="cursor-blink ml-0.5 inline-block w-[0.6em] translate-y-[0.1em] bg-hud" style={{ height: '1em' }} />
      </span>
    </span>
  );
}
