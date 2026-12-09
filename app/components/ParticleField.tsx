'use client';

import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; vx: number; vy: number; r: number };

const LINK_DIST = 140;
const MOUSE_DIST = 180;
const MAX_PARTICLES = 90;

/** Fixed full-screen "neural constellation" canvas rendered behind all content. */
export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;
    let raf = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    // Colours follow the active theme / season (CSS variables on <html>).
    let rgb = '34,211,238';
    let rgb2 = '56,189,248';
    let rgbLight = '103,232,249';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const pick = (name: string, fallback: string) =>
        cs.getPropertyValue(name).trim().replace(/\s+/g, ',') || fallback;
      rgb = pick('--hud-rgb', rgb);
      rgb2 = pick('--hud-2-rgb', rgb2);
      rgbLight = pick('--hud-light-rgb', rgbLight);
    };
    readColors();
    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduced || document.hidden) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-season'],
    });

    const seed = () => {
      const count = Math.min(MAX_PARTICLES, Math.max(24, Math.round((width * height) / 16000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    // Reseed only when the width changes a lot (first run, orientation change,
    // big window resize). Other resizes, such as the mobile URL bar collapsing
    // while scrolling, keep the particles in place so they do not jump.
    const RESEED_RATIO = 0.2;
    let lastDpr = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = width;
      const prevH = height;
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW === prevW && nextH === prevH && dpr === lastDpr) return;

      width = nextW;
      height = nextH;
      lastDpr = dpr;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bigChange =
        particles.length === 0 ||
        prevW === 0 ||
        prevH === 0 ||
        // width only: height swings with the URL bar and on-screen keyboard
        Math.abs(width - prevW) / prevW > RESEED_RATIO;

      if (bigChange) {
        seed();
      } else if (width !== prevW) {
        // small width change: rescale existing positions into the new viewport
        const sx = width / prevW;
        const sy = height / prevH;
        for (const p of particles) {
          p.x = Math.min(width, Math.max(0, p.x * sx));
          p.y = Math.min(height, Math.max(0, p.y * sy));
        }
      }
      // height-only change (mobile URL bar): leave particles where they are;
      // the wrap-around in step() handles any that end up off-canvas.
      // resizing the canvas clears it; redraw now when no animation loop runs
      if (reduced || document.hidden) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const n = particles.length;
      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.35;
            ctx.strokeStyle = `rgba(${rgb},${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MOUSE_DIST) {
            ctx.strokeStyle = `rgba(${rgb2},${(1 - d / MOUSE_DIST) * 0.5})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = `rgba(${rgbLight},0.85)`;
        ctx.shadowColor = `rgb(${rgb})`;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const step = () => {
      for (const p of particles) {
        if (mouse.active) {
          // gentle attraction toward the cursor
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MOUSE_DIST && d > 1) {
            p.vx += (dx / d) * 0.006;
            p.vy += (dy / d) * 0.006;
          }
        }
        p.vx *= 0.995;
        p.vy *= 0.995;
        // keep a minimum drift
        if (Math.abs(p.vx) + Math.abs(p.vy) < 0.08) {
          p.vx += (Math.random() - 0.5) * 0.04;
          p.vy += (Math.random() - 0.5) * 0.04;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;
      }
    };

    const loop = () => {
      step();
      draw();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (reduced || document.hidden) {
        draw();
      } else {
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      start();
    };

    resize();
    start();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', start);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', start);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
