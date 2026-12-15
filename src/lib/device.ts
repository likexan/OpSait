/**
 * Device / capability detection.
 * Used to gate expensive 3D features (postprocessing, DPR caps)
 * and to decide between the live scene and the static fallback.
 */

const isTouch =
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0);

const isMobile =
  typeof window !== 'undefined' &&
  (isTouch ? Math.min(window.innerWidth, window.innerHeight) < 1024 : false);

const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Conservative hardware estimate — used to decide postprocessing. */
const isLowEnd =
  typeof navigator !== 'undefined' &&
  (navigator.hardwareConcurrency ?? 4) <= 4;

export const DEVICE = {
  isTouch,
  isMobile,
  reducedMotion,
  isLowEnd,
} as const;

/** Maximum device pixel ratio we ever render at. */
export function maxDpr(): number {
  if (DEVICE.isMobile) return Math.min(window.devicePixelRatio || 1, 1.25);
  return Math.min(window.devicePixelRatio || 1, 1.75);
}

/** WebGL availability check — runs once, cached. */
let webglSupport: boolean | null = null;

export function hasWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') || canvas.getContext('webgl');
    webglSupport = !!gl;
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

/** Should the full 3D experience run? */
export function canRun3D(): boolean {
  return hasWebGL() && !DEVICE.isLowEnd;
}