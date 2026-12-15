/**
 * Motion system — GSAP + ScrollTrigger + Lenis integration.
 *
 * Single source of truth for animation registration, reduced-motion
 * handling and the shared timeline helpers used across sections.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DEVICE } from './device';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let tickFn: (() => void) | null = null;

/** Initialise smooth scrolling + GSAP ticker bridge. */
export function initMotion(): () => void {
  if (DEVICE.reducedMotion) return cleanup;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.004 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.6,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    if (lenis) lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick as unknown as () => void);
  gsap.ticker.lagSmoothing(0);
  tickFn = tick as unknown as () => void;

  return cleanup;
}

function cleanup() {
  if (lenis) { lenis.destroy(); lenis = null; }
  if (tickFn) { gsap.ticker.remove(tickFn); tickFn = null; }
}

/** Scroll to a target element with Lenis (or native fallback). */
export function scrollTo(target: string | HTMLElement, offset = 0): void {
  const el =
    typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  if (lenis && !DEVICE.reducedMotion) {
    lenis.scrollTo(el as HTMLElement, { offset });
  } else {
    (el as HTMLElement).scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Reveal helper — animates [data-reveal] elements inside a section.
 * Respects prefers-reduced-motion by snapping to final state.
 */
export function revealSection(scope: HTMLElement): void {
  const items = scope.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (DEVICE.reducedMotion) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }

  gsap.to(items, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.07,
    scrollTrigger: {
      trigger: scope,
      start: 'top 78%',
      once: true,
    },
  });

  const lines = scope.querySelectorAll('[data-reveal-line] > *');
  if (lines.length) {
    gsap.to(lines, {
      y: 0,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.09,
      scrollTrigger: { trigger: scope, start: 'top 78%', once: true },
    });
  }
}

export { gsap, ScrollTrigger };