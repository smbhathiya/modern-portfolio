"use client";

import { useEffect, useRef, useState } from "react";
import { isMotionPaused, onMotionChange } from "../../motion";
import { buildLattice } from "./lattice";
import { CAMERA, FRAGMENT, LIFT, RIPPLES, TILT, VERTEX, YAW } from "./shaders";

const UNIFORMS = [
  "uTime", "uAspect", "uAssemble", "uMorph", "uSwell", "uPixel", "uScroll", "uRing", "uRipple",
  "uMode", "uLight", "uA", "uB", "uC", "uQuiet", "uQuietOn",
] as const;
type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

const ASSEMBLE_SECONDS = 1.3;
/** Time used for the still frame when motion is off. */
const STILL_TIME = 7;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      console.error("Nano mesh shader:", gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Fixed full-screen graphene mesh behind the page. It reads two hooks from the DOM:
 *   [data-mesh-ring]  - the mesh flows into a ring around this element
 *   [data-mesh-quiet] - the mesh dims behind this block so its text stays readable
 */
export default function NanoMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Bumped when the browser restores a lost GPU context, to rebuild everything.
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
    if (!gl) return; // the CSS background stays as the fallback

    const onLost = (e: Event) => e.preventDefault();
    const onRestored = () => setGeneration((g) => g + 1);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    const removeContextListeners = () => {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
    };

    const program = compile(gl);
    if (!program) return removeContextListeners;

    const small = window.innerWidth < 768;
    const lattice = buildLattice(small ? 0.06 : 0.044);
    const vao = gl.createVertexArray();
    const vertexBuffer = gl.createBuffer();
    const edgeBuffer = gl.createBuffer();
    const faceBuffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, lattice.vertices, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, edgeBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, lattice.edges, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faceBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, lattice.faces, gl.STATIC_DRAW);

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const u = Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as Uniforms;

    /* Theme colours: the same variables the festival themes override */
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      const rgb = (name: string) =>
        css.getPropertyValue(name).trim().split(/\s+/).map((v) => Number(v) / 255) as [number, number, number];
      gl.uniform3f(u.uA, ...rgb("--hud-rgb"));
      gl.uniform3f(u.uB, ...rgb("--hud-2-rgb"));
      gl.uniform3f(u.uC, ...rgb("--hud-light-rgb"));
      const [r, g, b] = rgb("--ink-rgb");
      gl.clearColor(r, g, b, 1);
    };
    readColors();

    const ringEl = document.querySelector("[data-mesh-ring]");
    const quietEl = document.querySelector("[data-mesh-quiet]");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let maxDpr = small ? 1.5 : 1.75;
    let raf = 0;
    let last = 0;
    let time = STILL_TIME;
    let assemble = 0;
    let morph = 0;
    let light = 1;
    let still = reducedQuery.matches || isMotionPaused();
    let slowFrames = 0;

    /* Ripples: a small ring buffer of x, y, age, strength */
    const ripples = new Float32Array(RIPPLES * 4);
    let nextRipple = 0;
    let lastDrop = { x: 0, y: 0, at: 0 };

    const toSheet = (px: number, py: number) => {
      // Cast a ray through the pixel onto the tilted sheet.
      const dx = ((px / width) * 2 - 1) * (width / height);
      const dy = 1 - (py / height) * 2;
      const c = Math.cos(TILT);
      const s = Math.sin(TILT);
      const denom = dy * s - CAMERA * c;
      if (denom > -0.15) return null; // above the horizon
      const t = (LIFT * s - CAMERA * c) / denom;
      const x = dx * t;
      const y = (dy * t - LIFT) * c - (CAMERA - CAMERA * t) * s;
      const cy = Math.cos(-YAW);
      const sy = Math.sin(-YAW);
      return { x: cy * x - sy * y, y: sy * x + cy * y };
    };
    const drop = (px: number, py: number, strength: number) => {
      const p = toSheet(px, py);
      if (!p) return;
      ripples.set([p.x, p.y, 0, strength], nextRipple * 4);
      nextRipple = (nextRipple + 1) % RIPPLES;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (dt: number) => {
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const ease = still ? 1 : 1 - Math.exp(-dt * 5);

      /* Where is the page? Decides shape and brightness. */
      const leaving = clamp01(scroll / (viewport * 0.8));
      let ringTarget = 0;
      if (ringEl) {
        const r = ringEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const off = Math.abs(cy / viewport - 0.5);
        if (!still) ringTarget = clamp01((0.85 - off) / 0.35);
        gl.uniform4f(
          u.uRing,
          ((cx / width) * 2 - 1) * (width / height),
          1 - (cy / height) * 2,
          (Math.min(r.width, r.height) / height) * 1.02,
          0,
        );
      }
      morph += (ringTarget - morph) * ease;
      const lightTarget = Math.max(1 - 0.72 * leaving, 0.85 * ringTarget);
      light += (lightTarget - light) * ease;

      if (quietEl) {
        const r = quietEl.getBoundingClientRect();
        gl.uniform4f(
          u.uQuiet,
          (r.left + r.width / 2) * dpr,
          (height - r.top - r.height / 2) * dpr,
          (r.width / 2) * dpr,
          (r.height / 2) * dpr,
        );
      }
      gl.uniform1f(u.uQuietOn, quietEl ? 1 - leaving : 0);

      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uAspect, width / height);
      gl.uniform1f(u.uAssemble, still ? 1 : assemble);
      gl.uniform1f(u.uMorph, morph);
      gl.uniform1f(u.uSwell, 1.15 - 0.45 * leaving);
      gl.uniform1f(u.uPixel, dpr * (small ? 1.5 : 1.35));
      gl.uniform1f(u.uScroll, still ? 0 : scroll * 0.0006);
      gl.uniform1f(u.uLight, light);
      gl.uniform4fv(u.uRipple, ripples);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1i(u.uMode, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, faceBuffer);
      gl.drawElements(gl.TRIANGLES, lattice.faces.length, gl.UNSIGNED_SHORT, 0);
      gl.uniform1i(u.uMode, 1);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, edgeBuffer);
      gl.drawElements(gl.LINES, lattice.edges.length, gl.UNSIGNED_SHORT, 0);
      gl.uniform1i(u.uMode, 2);
      gl.drawArrays(gl.POINTS, 0, lattice.count);
    };

    const frame = (now: number) => {
      const raw = last ? (now - last) / 1000 : 0.016;
      last = now;
      const dt = Math.min(raw, 0.05);
      time += dt;
      assemble = Math.min(1, assemble + Math.min(raw, 0.2) / ASSEMBLE_SECONDS);
      for (let i = 0; i < RIPPLES; i++) {
        ripples[i * 4 + 2] += dt;
        if (ripples[i * 4 + 2] > 3.5) ripples[i * 4 + 3] = 0;
      }

      // Struggling device: drop to a lighter resolution once.
      slowFrames = raw > 0.028 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 45 && maxDpr > 1) {
        maxDpr = 1;
        slowFrames = 0;
        resize();
      }

      draw(dt);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = 0;
      still = reducedQuery.matches || isMotionPaused();
      if (document.hidden) return;
      if (still) draw(0);
      else raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (still) return;
      const now = performance.now();
      const moved = Math.hypot(e.clientX - lastDrop.x, e.clientY - lastDrop.y);
      if (moved < 34 || now - lastDrop.at < 70) return;
      lastDrop = { x: e.clientX, y: e.clientY, at: now };
      drop(e.clientX, e.clientY, Math.min(0.075, 0.03 + moved * 0.0004));
    };
    const onDown = (e: PointerEvent) => {
      if (!still) drop(e.clientX, e.clientY, 0.2);
    };
    const onScroll = () => {
      if (still) draw(0);
    };

    const sizeObserver = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    const themeObserver = new MutationObserver(() => {
      readColors();
      if (still) draw(0);
    });

    resize();
    start();
    sizeObserver.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-season"] });
    const offMotion = onMotionChange(start);
    reducedQuery.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      removeContextListeners();
      sizeObserver.disconnect();
      themeObserver.disconnect();
      offMotion();
      reducedQuery.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(edgeBuffer);
      gl.deleteBuffer(faceBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [generation]);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full" />
  );
}
