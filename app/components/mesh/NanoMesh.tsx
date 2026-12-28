"use client";

import { useEffect, useRef, useState } from "react";
import { isMotionPaused, onMotionChange } from "../../motion";
import { buildLattice } from "./lattice";
import { CAMERA, FRAGMENT, LIFT, RIPPLES, TILT, VERTEX, YAW } from "./shaders";

const UNIFORMS = [
  "uTime", "uAspect", "uAssemble", "uMorph", "uPixel", "uRing", "uRipple", "uPush",
  "uMode", "uLight", "uA", "uB", "uC", "uQuiet", "uQuietOn", "uPointer", "uReach",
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
 * Graphene mesh.
 *   "sheet" - fixed behind the whole page. Scrolling never moves it, only dims it,
 *             and it stays dark behind [data-mesh-quiet] so that text is readable.
 *   "ring"  - fills its positioned parent and scrolls with it like an image.
 */
export default function NanoMesh({ shape = "sheet" }: { shape?: "sheet" | "ring" }) {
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

    const ring = shape === "ring";
    const small = window.innerWidth < 768;
    const lattice = buildLattice(ring ? 0.085 : small ? 0.066 : 0.05);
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
      // The ring is screen-blended over the page, so black reads as clear.
      gl.clearColor(ring ? 0 : r, ring ? 0 : g, ring ? 0 : b, 1);
    };
    readColors();

    const quietEl = ring ? null : document.querySelector("[data-mesh-quiet]");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let maxDpr = small ? 1.5 : 1.75;
    let raf = 0;
    let last = 0;
    let time = STILL_TIME;
    let assemble = 0;
    let onScreen = true;
    const pointer = { x: 0, y: 0, target: 0, strength: 0 };
    let still = reducedQuery.matches || isMotionPaused();
    let slowFrames = 0;

    /* Ripples: a small ring buffer of x, y, age, strength */
    const ripples = new Float32Array(RIPPLES * 4);
    const pushes = new Float32Array(RIPPLES * 2);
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
    const drop = (px: number, py: number, strength: number, from?: { x: number; y: number }) => {
      const p = toSheet(px, py);
      if (!p) return;
      ripples.set([p.x, p.y, 0, strength], nextRipple * 4);
      const start = from && toSheet(from.x, from.y);
      const dx = start ? p.x - start.x : 0;
      const dy = start ? p.y - start.y : 0;
      const reach = Math.min(0.2, Math.hypot(dx, dy) * 0.9) / (Math.hypot(dx, dy) || 1);
      pushes.set([dx * reach, dy * reach], nextRipple * 2);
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
      const leaving = ring ? 0 : clamp01(window.scrollY / (window.innerHeight * 0.8));
      pointer.strength += ((still ? 0 : pointer.target) - pointer.strength) * (1 - Math.exp(-dt * 6));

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
      gl.uniform1f(u.uMorph, ring ? 1 : 0);
      gl.uniform4f(u.uRing, 0, 0, 0.62 * Math.min(1, width / height), 0);
      gl.uniform1f(u.uPixel, dpr * (small || ring ? 1.5 : 1.35));
      gl.uniform1f(u.uLight, ring ? 0.8 : 1 - 0.8 * leaving);
      gl.uniform3f(u.uPointer, pointer.x * dpr, (height - pointer.y) * dpr, pointer.strength);
      gl.uniform1f(u.uReach, (small ? 150 : 230) * dpr);
      gl.uniform4fv(u.uRipple, ripples);
      gl.uniform2fv(u.uPush, pushes);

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
      if (!onScreen) return;
      last = 0;
      still = reducedQuery.matches || isMotionPaused();
      if (document.hidden) return;
      if (still) draw(0);
      else raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      // A finger has no hover, so its light only lasts while it is down.
      pointer.target = 1;
      if (ring) return;
      const now = performance.now();
      const moved = Math.hypot(e.clientX - lastDrop.x, e.clientY - lastDrop.y);
      if (moved < 34 || now - lastDrop.at < 70) return;
      // After a pause the pointer may have jumped, so only a continuous move drags the net.
      const from = now - lastDrop.at < 250 ? { x: lastDrop.x, y: lastDrop.y } : undefined;
      lastDrop = { x: e.clientX, y: e.clientY, at: now };
      drop(e.clientX, e.clientY, Math.min(0.075, 0.03 + moved * 0.0004), from);
    };
    const onDown = (e: PointerEvent) => {
      if (still) return;
      onMove(e);
      if (!ring) drop(e.clientX, e.clientY, 0.2);
    };
    const onLeave = () => {
      pointer.target = 0;
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") onLeave();
    };
    const onScroll = () => {
      if (still && !ring) draw(0);
    };
    // Only spend GPU time on a mesh that can be seen.
    const visibility = new IntersectionObserver((entries) => {
      // Changes can arrive in batches; only the latest one counts.
      const visible = entries[entries.length - 1].isIntersecting;
      if (visible === onScreen) return;
      onScreen = visible;
      start();
    });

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
    visibility.observe(canvas);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-season"] });
    const offMotion = onMotionChange(start);
    reducedQuery.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onLeave, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      removeContextListeners();
      sizeObserver.disconnect();
      visibility.disconnect();
      themeObserver.disconnect();
      offMotion();
      reducedQuery.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onLeave);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(edgeBuffer);
      gl.deleteBuffer(faceBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [generation, shape]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none -z-10 ${shape === "ring" ? "absolute inset-0 h-full w-full" : "fixed inset-0 h-lvh w-full"}`}
    />
  );
}
