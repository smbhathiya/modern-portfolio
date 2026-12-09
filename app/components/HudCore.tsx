'use client';

import type { CSSProperties } from 'react';

/**
 * Animated holographic "AI core" built from pure SVG + CSS animations.
 * All geometry is deterministic (no Math.random) so SSR and client markup match.
 */

const C = 220; // viewBox centre (viewBox is 0 0 440 440)

const r2 = (n: number) => Math.round(n * 100) / 100;

function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: r2(C + r * Math.cos(a)), y: r2(C + r * Math.sin(a)) };
}

function arc(r: number, start: number, end: number) {
  const s = polar(r, start);
  const e = polar(r, end);
  const large = end - start > 180 ? 1 : 0;
  return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`;
}

function ticks(r: number, count: number, len: number, majorEvery: number, majorLen: number) {
  const out: { x1: number; y1: number; x2: number; y2: number; major: boolean }[] = [];
  for (let i = 0; i < count; i++) {
    const deg = (360 / count) * i;
    const major = i % majorEvery === 0;
    const a = polar(r, deg);
    const b = polar(r - (major ? majorLen : len), deg);
    out.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, major });
  }
  return out;
}

const OUTER_TICKS = ticks(206, 120, 5, 10, 12);
const INNER_TICKS = ticks(132, 72, 3, 6, 8);
const SEG_ARCS = [
  [8, 70],
  [98, 150],
  [172, 248],
  [262, 300],
  [318, 350],
] as const;
const AMBER_ARCS = [
  [20, 48],
  [200, 216],
] as const;
const NODES = [0, 72, 144, 216, 288].map((d) => polar(112, d));
const NODES_2 = [30, 150, 270].map((d) => polar(88, d));
const LABEL_DEGS = [0, 90, 180, 270];

const CSS = `
.hc-spin{transform-box:view-box;transform-origin:${C}px ${C}px;animation:hc-rot linear infinite}
.hc-pulse{transform-box:view-box;transform-origin:${C}px ${C}px;animation:hc-pulse 2.8s ease-in-out infinite}
.hc-flicker{animation:hc-flicker 5s steps(1) infinite}
.hc-blink{animation:hc-blink 1.6s ease-in-out infinite}
@keyframes hc-rot{to{transform:rotate(360deg)}}
@keyframes hc-pulse{0%,100%{transform:scale(.92);opacity:.85}50%{transform:scale(1.08);opacity:1}}
@keyframes hc-flicker{0%,100%{opacity:1}42%{opacity:.35}43%{opacity:1}71%{opacity:.6}72%{opacity:1}}
@keyframes hc-blink{0%,100%{opacity:.25}50%{opacity:1}}
@media (prefers-reduced-motion: reduce){.hc-spin,.hc-pulse,.hc-flicker,.hc-blink{animation:none}}
@container hud-core (max-width: 399px){.hc-readout{display:none}}
`;

const spin = (seconds: number, reverse = false): CSSProperties => ({
  animationDuration: `${seconds}s`,
  animationDirection: reverse ? 'reverse' : 'normal',
});

export default function HudCore({ size = 440 }: { size?: number }) {
  return (
    // Size container: the small corner/degree readouts hide below 400px
    // rendered width, where they would draw under 10px.
    <div style={{ containerType: 'inline-size', containerName: 'hud-core', width: '100%', maxWidth: size }}>
    <svg
      viewBox="0 0 440 440"
      width={size}
      height={size}
      role="img"
      aria-label="Animated holographic AI core"
      style={{ maxWidth: '100%', height: 'auto', overflow: 'visible' }}
      fontFamily="var(--font-mono), ui-monospace, monospace"
    >
      <style>{CSS}</style>
      <defs>
        <radialGradient id="hc-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ecfeff" />
          <stop offset="25%" stopColor="var(--hud-light)" />
          <stop offset="60%" stopColor="var(--hud)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--hud)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hc-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--hud)" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hc-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--hud)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--hud)" stopOpacity="0.35" />
        </linearGradient>
        <filter id="hc-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="hc-glow-lg" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <path id="hc-textpath" d={`M ${C} ${C - 190} a 190 190 0 1 1 -0.01 0`} />
      </defs>

      {/* ambient halo */}
      <circle cx={C} cy={C} r={215} fill="url(#hc-halo)" />

      {/* outer tick ring */}
      <g className="hc-spin" style={spin(60)} filter="url(#hc-glow)">
        <circle cx={C} cy={C} r={208} fill="none" stroke="var(--hud)" strokeOpacity="0.35" strokeWidth="1" />
        {OUTER_TICKS.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? 'var(--hud-light)' : 'var(--hud)'}
            strokeOpacity={t.major ? 0.95 : 0.45}
            strokeWidth={t.major ? 1.6 : 0.8}
          />
        ))}
      </g>

      {/* orbiting readout text */}
      <g className="hc-spin" style={spin(40, true)}>
        <text fontSize="9" letterSpacing="3" fill="var(--hud-2)" fillOpacity="0.7">
          <textPath href="#hc-textpath">
            NEURAL.LINK // CORE ONLINE // SIGNAL 98.6% // SYNC STABLE // LATENCY 4MS // MODULES 12/12 //
          </textPath>
        </text>
      </g>

      {/* dashed ring */}
      <g className="hc-spin" style={spin(24, true)}>
        <circle
          cx={C}
          cy={C}
          r={176}
          fill="none"
          stroke="var(--hud-2)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="2 6"
        />
        <circle
          cx={C}
          cy={C}
          r={168}
          fill="none"
          stroke="var(--hud)"
          strokeOpacity="0.25"
          strokeWidth="0.8"
          strokeDasharray="40 10 4 10"
        />
      </g>

      {/* thick segmented arcs */}
      <g className="hc-spin" style={spin(18)} filter="url(#hc-glow)">
        {SEG_ARCS.map(([a, b], i) => (
          <path
            key={i}
            d={arc(154, a, b)}
            fill="none"
            stroke={i % 2 ? 'var(--hud-2)' : 'var(--hud)'}
            strokeOpacity={i % 2 ? 0.55 : 0.85}
            strokeWidth={i % 2 ? 3 : 7}
            strokeLinecap="butt"
          />
        ))}
      </g>

      {/* amber accent arcs */}
      <g className="hc-spin" style={spin(9, true)} filter="url(#hc-glow)">
        {AMBER_ARCS.map(([a, b], i) => (
          <path key={i} d={arc(143, a, b)} fill="none" stroke="#fbbf24" strokeWidth="2.2" strokeOpacity="0.9" />
        ))}
        <circle cx={polar(143, 120).x} cy={polar(143, 120).y} r="2.5" fill="#fbbf24" />
      </g>

      {/* inner fine tick ring */}
      <g className="hc-spin" style={spin(30, true)}>
        <circle cx={C} cy={C} r={133} fill="none" stroke="var(--hud)" strokeOpacity="0.3" strokeWidth="0.6" />
        {INNER_TICKS.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="var(--hud)"
            strokeOpacity={t.major ? 0.9 : 0.4}
            strokeWidth={t.major ? 1.2 : 0.6}
          />
        ))}
      </g>

      {/* radar sweep */}
      <g className="hc-spin" style={spin(6)}>
        <path
          d={`M ${C} ${C} L ${polar(124, 0).x} ${polar(124, 0).y} A 124 124 0 0 1 ${polar(124, 50).x} ${polar(124, 50).y} Z`}
          fill="url(#hc-sweep)"
          transform={`rotate(-50 ${C} ${C})`}
        />
        <line x1={C} y1={C} x2={polar(124, 0).x} y2={polar(124, 0).y} stroke="var(--hud-light)" strokeOpacity="0.8" strokeWidth="1" />
      </g>

      {/* orbiting nodes */}
      <g className="hc-spin" style={spin(14)}>
        <circle cx={C} cy={C} r={112} fill="none" stroke="var(--hud-2)" strokeOpacity="0.18" strokeWidth="0.8" />
        {NODES.map((p, i) => (
          <g key={i} filter="url(#hc-glow)">
            <circle cx={p.x} cy={p.y} r={i === 0 ? 4 : 2.6} fill={i === 0 ? '#fbbf24' : 'var(--hud-light)'} />
            <circle cx={p.x} cy={p.y} r={8} fill="none" stroke="var(--hud)" strokeOpacity="0.4" strokeWidth="0.6" />
          </g>
        ))}
      </g>
      <g className="hc-spin" style={spin(8, true)}>
        <circle cx={C} cy={C} r={88} fill="none" stroke="var(--hud)" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="1 4" />
        {NODES_2.map((p, i) => (
          <rect key={i} x={p.x - 2.5} y={p.y - 2.5} width="5" height="5" fill="var(--hud-2)" transform={`rotate(45 ${p.x} ${p.y})`} />
        ))}
      </g>

      {/* inner hex frame */}
      <g className="hc-spin" style={spin(20)}>
        <polygon
          points={[0, 60, 120, 180, 240, 300].map((d) => `${polar(64, d).x},${polar(64, d).y}`).join(' ')}
          fill="none"
          stroke="var(--hud)"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <path d={arc(56, 200, 340)} fill="none" stroke="var(--hud-2)" strokeWidth="2" strokeOpacity="0.7" />
      </g>

      {/* static crosshair */}
      <g stroke="var(--hud)" strokeOpacity="0.35" strokeWidth="0.7">
        <line x1={C - 46} y1={C} x2={C - 20} y2={C} />
        <line x1={C + 20} y1={C} x2={C + 46} y2={C} />
        <line x1={C} y1={C - 46} x2={C} y2={C - 20} />
        <line x1={C} y1={C + 20} x2={C} y2={C + 46} />
      </g>

      {/* pulsing core */}
      <g className="hc-pulse">
        <circle cx={C} cy={C} r={40} fill="url(#hc-core)" filter="url(#hc-glow-lg)" />
        <circle cx={C} cy={C} r={26} fill="url(#hc-core)" />
        <circle cx={C} cy={C} r={10} fill="#ecfeff" filter="url(#hc-glow)" />
      </g>
      <circle cx={C} cy={C} r={32} fill="none" stroke="var(--hud-light)" strokeOpacity="0.6" strokeWidth="0.8" className="hc-blink" />

      {/* cardinal readouts */}
      {/* fontSize 11 in a 440 viewBox ≥ 10px whenever shown (≥ 400px wide) */}
      <g className="hc-readout hc-flicker" fontSize="11" fill="var(--hud-light)" fillOpacity="0.8" textAnchor="middle">
        {LABEL_DEGS.map((d) => {
          const p = polar(228, d);
          return (
            <text key={d} x={p.x} y={p.y + 4}>
              {String(d).padStart(3, '0')}
            </text>
          );
        })}
      </g>
      <g className="hc-readout" fontSize="11" fill="var(--hud)" fillOpacity="0.75" letterSpacing="1">
        <text x="4" y="16">SYS.CORE v2.6</text>
        <text x="4" y="32" fill="#fbbf24" fillOpacity="0.85" className="hc-blink">
          ● ACTIVE
        </text>
        <text x="436" y="16" textAnchor="end">
          PWR 100%
        </text>
        <text x="436" y="434" textAnchor="end">
          FREQ 4.20 THz
        </text>
        <text x="4" y="434">
          NODE 0x7F3A
        </text>
      </g>
    </svg>
    </div>
  );
}
