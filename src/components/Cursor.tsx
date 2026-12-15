/**
 * CURSOR — custom cursor with magnetic behaviour on interactive elements.
 * Desktop only; disabled for touch devices and reduced motion.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { DEVICE } from '../lib/device';
import './cursor.css';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (DEVICE.isTouch || DEVICE.reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x, ry = y;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    // Magnetic pull toward interactive elements.
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement;
      if (!t.closest('a, button, [data-magnetic]')) return;
      gsap.to(ring, { scale: 2.4, opacity: 0.9, duration: 0.35, ease: 'power2.out' });
    };

    const onOut = () => {
      gsap.to(ring, { scale: 1, opacity: 0.55, duration: 0.35, ease: 'power2.out' });
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  if (DEVICE.isTouch || DEVICE.reducedMotion) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}