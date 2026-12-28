"use client";

import { useEffect, useRef } from "react";
import { isMotionPaused } from "../motion";

const RIPPLE_MS = 900;
const RIPPLE_SCALE = 46;

/**
 * Pointer-driven parts of the liquid look (styles are in globals.css):
 *   .lit, .btn      a light follows the pointer inside the block
 *   .glass, .liquid the iridescent rim turns as the pointer moves
 *   [data-ripple]   the content ripples like water when the pointer enters
 * It also holds the SVG filters used for refraction, ripples and droplets.
 */
export default function LiquidEffects() {
  const waveRef = useRef<SVGFEDisplacementMapElement>(null);
  const noiseRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    // Only Chromium can bend a backdrop with an SVG filter; elsewhere the glass just blurs.
    if ("userAgentData" in navigator) root.dataset.refract = "";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let turnFrame = 0;
    let rippleFrame = 0;
    let rippling: HTMLElement | null = null;

    const settle = () => {
      cancelAnimationFrame(rippleFrame);
      if (rippling) rippling.style.filter = "";
      rippling = null;
    };
    const ripple = (el: HTMLElement) => {
      settle();
      rippling = el;
      el.style.filter = "url(#liquid-ripple)";
      const begin = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / RIPPLE_MS));
        // Swells quickly, then calms down.
        const amount = Math.sin(Math.PI * Math.sqrt(t)) * (1 - t);
        waveRef.current?.setAttribute("scale", String(RIPPLE_SCALE * amount));
        noiseRef.current?.setAttribute("baseFrequency", `${0.009 + 0.006 * t} ${0.02 - 0.008 * t}`);
        if (t < 1) rippleFrame = requestAnimationFrame(step);
        else settle();
      };
      rippleFrame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const block = e.target.closest<HTMLElement>(".lit, .btn");
      if (block) {
        const box = block.getBoundingClientRect();
        block.style.setProperty("--mx", `${e.clientX - box.left}px`);
        block.style.setProperty("--my", `${e.clientY - box.top}px`);
      }
      if (turnFrame || reduced.matches) return;
      turnFrame = requestAnimationFrame(() => {
        turnFrame = 0;
        const turn = (e.clientX / window.innerWidth) * 200 + (e.clientY / window.innerHeight) * 90;
        root.style.setProperty("--turn", `${Math.round(turn)}deg`);
      });
    };
    const onOver = (e: PointerEvent) => {
      if (reduced.matches || isMotionPaused() || !(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>("[data-ripple]");
      if (!el || el === rippling) return;
      // Moving between children of the same block is not a new entry.
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      ripple(el);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      settle();
      cancelAnimationFrame(turnFrame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="liquid-refraction" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="1" seed="8" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="lens" />
        <feDisplacementMap in="SourceGraphic" in2="lens" scale="58" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="liquid-ripple" x="-5%" y="-8%" width="110%" height="116%" colorInterpolationFilters="sRGB">
        <feTurbulence ref={noiseRef} type="fractalNoise" baseFrequency="0.009 0.02" numOctaves="1" seed="3" />
        <feDisplacementMap ref={waveRef} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {/* Sharpens blurred letters back into blobs, so they merge like droplets */}
      <filter id="liquid-goo" x="-10%" y="-20%" width="120%" height="140%" colorInterpolationFilters="sRGB">
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -6" />
      </filter>
    </svg>
  );
}
