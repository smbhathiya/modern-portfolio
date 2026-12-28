"use client";

import { useEffect } from "react";

/**
 * Tells `.lit` blocks and buttons where the pointer is, so their light follows it,
 * and provides the refraction used by `.liquid` glass (see globals.css).
 */
export default function HoverLight() {
  useEffect(() => {
    // Only Chromium can bend a backdrop with an SVG filter; elsewhere the glass just blurs.
    if ("userAgentData" in navigator) document.documentElement.dataset.refract = "";

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const block = e.target.closest<HTMLElement>(".lit, .btn");
      if (!block) return;
      const box = block.getBoundingClientRect();
      block.style.setProperty("--mx", `${e.clientX - box.left}px`);
      block.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="liquid-refraction" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="1" seed="8" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="lens" />
        <feDisplacementMap in="SourceGraphic" in2="lens" scale="58" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
