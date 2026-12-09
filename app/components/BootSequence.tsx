'use client';

import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'hud-boot-seen';

type Line = { text: string; at: number; tone?: 'ok' | 'warm' | 'final' };

const LINES: Line[] = [
  { text: '> INITIALIZING NEURAL INTERFACE...', at: 0 },
  { text: '> LOADING MODULES ▸ ui.core ✓', at: 280, tone: 'ok' },
  { text: '> LOADING MODULES ▸ net.link ✓', at: 520, tone: 'ok' },
  { text: '> CALIBRATING HOLOGRAPHIC DISPLAY ✓', at: 780, tone: 'ok' },
  { text: '> SYNCING PARTICLE MATRIX ▸ 90 NODES', at: 1060, tone: 'warm' },
  { text: 'SYSTEM ONLINE', at: 1380, tone: 'final' },
];

const TYPE_MS = 220; // time to type one line
const PROGRESS_MS = 1600; // progress bar fills by this time
const FADE_AT = 1750; // start fading out
const FADE_MS = 450; // fade duration (total ≈ 2.2s)

/** First-load boot overlay. Plays once per session; click / any key skips. */
export default function BootSequence() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [phase, setPhase] = useState<'boot' | 'fade' | 'done'>('boot');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      /* storage unavailable: just play it */
    }

    let raf = 0;
    let fadeTimer = 0;

    if (seen) {
      root.style.display = 'none'; // hide immediately, unmount next frame
      raf = requestAnimationFrame(() => setPhase('done'));
      return () => cancelAnimationFrame(raf);
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale = reduced ? 0.25 : 1; // reduced motion: play ~4x faster
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    let fading = false;
    const start = performance.now();

    const finish = () => {
      if (fading) return;
      fading = true;
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
      cancelAnimationFrame(raf);
      setPhase('fade');
      fadeTimer = window.setTimeout(() => {
        html.style.overflow = prevOverflow;
        setPhase('done');
      }, FADE_MS * scale);
    };

    const tick = (now: number) => {
      const elapsed = (now - start) / scale;
      setT(elapsed);
      if (elapsed >= FADE_AT) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const skip = () => {
      // jump to the completed state, then fade
      setT(FADE_AT);
      finish();
    };
    window.addEventListener('keydown', skip);
    root.addEventListener('pointerdown', skip);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
      window.removeEventListener('keydown', skip);
      root.removeEventListener('pointerdown', skip);
      html.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  const progress = Math.min(1, t / PROGRESS_MS);
  const pct = Math.round(progress * 100);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="System boot sequence. Press any key to skip."
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black font-mono text-hud"
      style={{
        opacity: phase === 'fade' ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease-out`,
        pointerEvents: phase === 'fade' ? 'none' : 'auto',
      }}
    >
      {/* scanlines + vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgb(var(--hud-rgb) / 0.08) 0px, rgb(var(--hud-rgb) / 0.08) 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)' }}
      />

      <div className="relative w-[min(92vw,560px)] text-[13px] leading-relaxed sm:text-sm">
        <div className="mb-4 flex justify-between text-[10px] tracking-[0.3em] text-hud/60">
          <span>BOOT.SEQ // 0x00A1</span>
          <span>{String(pct).padStart(3, '0')}%</span>
        </div>

        <div className="min-h-[10.5em]">
          {LINES.map((line, i) => {
            if (t < line.at) return null;
            const chars = Math.min(line.text.length, Math.ceil(((t - line.at) / TYPE_MS) * line.text.length));
            const done = chars >= line.text.length;
            const isLast = i === LINES.length - 1 || t < LINES[i + 1].at;
            const tone =
              line.tone === 'final'
                ? 'mt-2 text-base font-bold tracking-[0.35em] text-hud-warm drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]'
                : line.tone === 'warm'
                  ? 'text-hud-2'
                  : line.tone === 'ok'
                    ? 'text-hud'
                    : 'text-hud/90';
            return (
              <div key={i} className={tone}>
                {line.text.slice(0, chars)}
                {isLast && (!done || line.tone === 'final') && (
                  <span className="cursor-blink ml-0.5 inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-current" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 h-1.5 w-full overflow-hidden border border-hud/40 bg-hud/5">
          <div
            className="h-full bg-hud shadow-[0_0_12px_var(--hud)]"
            style={{ width: `${pct}%`, transition: 'width 80ms linear' }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] tracking-[0.25em] text-hud/50">
          <span>CLICK OR PRESS ANY KEY TO SKIP</span>
          <span>{progress >= 1 ? 'READY' : 'LOADING'}</span>
        </div>
      </div>
    </div>
  );
}
