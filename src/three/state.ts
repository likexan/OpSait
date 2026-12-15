/**
 * Hero scene state — a mutable singleton shared between the DOM
 * (GSAP ScrollTrigger, pointer events) and the R3F render loop.
 * Deliberately NOT React state: nothing here should trigger re-renders.
 */

export interface HeroState {
  /** Normalised scroll progress through the hero section (0 → 1). */
  progress: number;
  /** Pointer position, normalised to [-1, 1]. */
  pointerX: number;
  pointerY: number;
  /** Smoothed values consumed by the render loop. */
  smoothPointerX: number;
  smoothPointerY: number;
  /** Whether the hero is currently visible (render-loop gating). */
  active: boolean;
}

export const heroState: HeroState = {
  progress: 0,
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  active: true,
};

/** Lerp helper used inside useFrame. */
export function damp(current: number, target: number, lambda: number, dt: number): number {
  return current + (target - current) * Math.min(1, lambda * dt);
}