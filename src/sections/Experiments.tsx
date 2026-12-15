/**
 * SECTION 05 — DIGITAL EXPERIMENTS
 * A Canvas 2D interactive system with three modes:
 *   PARTICLES — mouse-repelled field with proximity links
 *   LATTICE   — wave grid displaced by cursor ripples
 *   NETWORK   — drifting nodes with distance-based edges
 * Paused when offscreen; DPR capped; reduced-motion renders a static frame.
 */

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DEVICE, maxDpr } from '../lib/device';
import './experiments.css';

type Mode = 'particles' | 'lattice' | 'network';

const MODES: { id: Mode; label: string }[] = [
  { id: 'particles', label: 'Particles' },
  { id: 'lattice', label: 'Lattice' },
  { id: 'network', label: 'Network' },
];

export function Experiments() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>('particles');
  const modeRef = useRef<Mode>('particles');
  modeRef.current = mode;

  // Section reveal.
  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('[data-reveal]');
    if (items.length) {
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.06,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }
  }, []);

  // The simulation loop — self-contained, paused offscreen or hidden.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = false;
    let w = 0, h = 0, dpr = 1;
    let t = 0;

    // Pointer state (normalised to canvas space).
    const pointer = { x: -9999, y: -9999 };

    // ---- Mode systems ----------------------------------------------------

    interface Particle { x: number; y: number; vx: number; vy: number; r: number }
    let particles: Particle[] = [];

    function seedParticles() {
      const count = Math.min(160, Math.floor((w * h) / 9000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: 1 + Math.random() * 2.4,
      }));
    }

    const drawParticles = () => {
      const linkDist = 90;
      for (const p of particles) {
        // Mouse repulsion within radius.
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 160 * 160 && d2 > 0) {
          const d = Math.sqrt(d2);
          const force = ((160 - d) / 160) * 1.4;
          p.vx += (dx / d) * force * 0.12;
          p.vy += (dy / d) * force * 0.12;
        }

        // Damping + bounds wrap.
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(207,216,222,0.75)';
        ctx.fill();
      }

      // Proximity links.
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDist * linkDist) {
            const alpha = 1 - Math.sqrt(d2) / linkDist;
            ctx.strokeStyle = `rgba(207,216,222,${alpha * 0.35})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    const drawLattice = () => {
      const cols = Math.max(14, Math.floor(w / 34));
      const rows = Math.max(9, Math.floor(h / 30));
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = (i + 0.5) * (w / cols);
          const y = (j + 0.5) * (h / rows);

          // Base wave.
          let z = Math.sin(i * 0.32 + t * 1.4) * 6 + Math.cos(j * 0.28 - t * 1.1) * 5;

          // Cursor ripple.
          const dx = x - pointer.x, dy = y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) z += ((130 - d) / 130) * 26;

          ctx.fillStyle = `rgba(207,216,222,${0.25 + Math.min(1, Math.abs(z) / 14) * 0.5})`;
          ctx.beginPath();
          ctx.arc(x, y + z * 0.35, 1.6 + Math.min(1, Math.abs(z) / 10), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const drawNetwork = () => {
      const count = Math.min(70, Math.floor((w * h) / 6000));
      if (networkNodes.length < count) networkNodes.push(...Array.from({ length: count - networkNodes.length }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: 1.5 + Math.random() * 2,
      })));

      for (const n of networkNodes) {
        // Gentle cursor attraction.
        const dx = pointer.x - n.x, dy = pointer.y - n.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 200 && d > 1) {
          n.vx += (dx / d) * 0.05;
          n.vy += (dy / d) * 0.05;
        }
        n.vx *= 0.98; n.vy *= 0.98;
        n.x = (n.x + n.vx + w) % w;
        n.y = (n.y + n.vy + h) % h;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(207,216,222,0.8)';
        ctx.fill();
      }

      const edgeDist = 110;
      for (let i = 0; i < networkNodes.length; i++) {
        for (let j = i + 1; j < networkNodes.length; j++) {
          const a = networkNodes[i], b = networkNodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < edgeDist * edgeDist) {
            ctx.strokeStyle = `rgba(159,176,199,${(1 - Math.sqrt(d2) / edgeDist) * 0.4})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    const networkNodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    // ---- Loop ------------------------------------------------------------

    const frame = () => {
      if (!running) return;
      t += 0.016;

      ctx.clearRect(0, 0, w * dpr, h * dpr);
      const m = modeRef.current;
      if (m === 'particles') drawParticles();
      else if (m === 'lattice') drawLattice();
      else drawNetwork();

      raf = requestAnimationFrame(frame);
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr());
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    }

    function start() {
      if (running) return;
      running = true;
      resize();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    // Pause offscreen / hidden tab.
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop()),
      { threshold: 0.1 },
    );
    observer.observe(canvas);

    const onVisibility = () => { if (!document.hidden && canvas.getBoundingClientRect().top < window.innerHeight) start(); else stop(); };
    document.addEventListener('visibilitychange', onVisibility);

    // Pointer tracking over the canvas only.
    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', onPointerMove);

    // Touch support.
    const onTouchMove = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.touches[0].clientX - rect.left;
      pointer.y = e.touches[0].clientY - rect.top;
    };
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });

    // Reduced motion: render one static frame instead of animating.
    if (DEVICE.reducedMotion) {
      resize();
      ctx.clearRect(0, 0, w * dpr, h * dpr);
      drawParticles();
    } else {
      start();
    }

    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <section ref={sectionRef} className="experiments hairline-top" aria-label="Digital experiments">
      <div className="exp-inner">
        <div className="exp-header">
          <div className="mono section-index">05 / Digital Experiments</div>
          <h2 className="exp-title">Live systems</h2>
          <p className="exp-lede" data-reveal>
            Small interactive studies — particle fields, wave lattices and node networks.
            Move the cursor through them; they respond to you.
          </p>
        </div>

        <div className="exp-stage" data-reveal>
          <canvas ref={canvasRef} className="exp-canvas" aria-label="Interactive experiment canvas" />

          <div className="exp-controls">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`exp-mode-btn ${mode === m.id ? 'is-active' : ''}`}
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
              >
                {m.label}
              </button>
            ))}
          </div>

          <span className="exp-hud mono" aria-hidden="true">
            MODE: {mode.toUpperCase()} // CANVAS 2D // {DEVICE.isTouch ? 'TOUCH' : 'POINTER'} REACTIVE
          </span>
        </div>
      </div>
    </section>
  );
}