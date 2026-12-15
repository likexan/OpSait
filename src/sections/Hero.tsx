/**
 * SECTION 01 — HERO
 * Full-screen interactive 3D experience with massive typography.
 * The scene is lazy-loaded; a designed static fallback covers the gap
 * and replaces it entirely when WebGL is unavailable.
 */

import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from '../lib/motion';
import { DEVICE, canRun3D } from '../lib/device';
import { heroState } from '../three/state';
import './hero.css';

const Scene = lazy(() => import('../three/Scene'));
const Fallback = lazy(() => import('../three/Fallback'));

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  // Pointer tracking → shared hero state (no React re-renders).
  useEffect(() => {
    if (!sectionRef.current || DEVICE.isTouch) return;

    const onMove = (e: MouseEvent) => {
      heroState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      heroState.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Scroll progress → camera dolly + typography parallax.
  useEffect(() => {
    if (!sectionRef.current || DEVICE.reducedMotion) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        heroState.progress = self.progress;
      },
    });

    // Typography drifts up and fades as the scene takes over.
    if (typeRef.current) {
      gsap.to(typeRef.current, {
        y: -120,
        opacity: 0,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom 40%',
          scrub: true,
        },
      });
    }

    return () => st.kill();
  }, []);

  // Entrance — title lines slide up from the mask, caption and sub fade in.
  useEffect(() => {
    if (!sectionRef.current) return;

    const lines = sectionRef.current.querySelectorAll('[data-reveal-line] > *');
    const rest = sectionRef.current.querySelectorAll('.hero-caption, .hero-sub-main, .hero-sub-mono, .hero-scroll');

    if (DEVICE.reducedMotion) {
      gsap.set(lines, { y: 0 });
      gsap.set(rest, { opacity: 1 });
      return;
    }

    const tl = gsap.timeline({ delay: 0.35 });
    tl.to(lines, {
      y: 0,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.14,
    })
      .fromTo(
        rest,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.09 },
        '-=0.6',
      );

    return () => {
      tl.kill();
    };
  }, []);

  const show3D = canRun3D();

  return (
    <section ref={sectionRef} className="hero" aria-label="Hero">
      {/* 3D layer — lazy, with designed fallback */}
      <div ref={canvasWrapRef} className="hero-canvas" aria-hidden="true">
        {show3D ? (
          <Suspense fallback={<Fallback />}>
            <Scene />
          </Suspense>
        ) : (
          <Fallback />
        )}
      </div>

      {/* Legibility scrim — dims the emissive core behind the type */}
      <div className="hero-scrim" aria-hidden="true" />

      {/* Typography composition */}
      <div ref={typeRef} className="hero-type">
        <div className="hero-caption mono">
          <span>@chezhcoder</span>
          <span className="hero-caption-sep" aria-hidden="true">/</span>
          <span>Independent Developer &amp; OSINT Analyst</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-line hero-line-solid" data-reveal-line>
            CHEZH
          </span>
          <span className="hero-line hero-line-outline" data-reveal-line>
            CODER
          </span>
        </h1>

        <div className="hero-sub">
          <p className="hero-sub-main">Independent Developer</p>
          <p className="hero-sub-mono mono">Engineering / Intelligence / Digital Systems</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#work" className="hero-scroll" aria-label="Scroll to selected work">
        <span className="hero-scroll-line" />
        <span className="hero-scroll-label mono">01 / Scroll</span>
      </a>
    </section>
  );
}