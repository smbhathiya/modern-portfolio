import { useSyncExternalStore } from "react";

/** Visitor's choice for the animated background. Reduced-motion settings always win. */
const STORAGE_KEY = "bhathiya_mesh_motion";
const EVENT = "mesh-motion-change";

// Used when storage is unavailable, so the button still works for this visit.
let fallback = false;

export function isMotionPaused() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "off";
  } catch {
    return fallback;
  }
}

export function setMotionPaused(paused: boolean) {
  fallback = paused;
  try {
    localStorage.setItem(STORAGE_KEY, paused ? "off" : "on");
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new Event(EVENT));
}

export function onMotionChange(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

export function useMotionPaused() {
  return useSyncExternalStore(onMotionChange, isMotionPaused, () => false);
}
