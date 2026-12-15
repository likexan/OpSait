/**
 * SECTION 02 — INTRODUCTION
 * Editorial statement with asymmetric layout and controlled whitespace.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './intro.css';

export function Intro() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('[data-reveal]');
    if (items.length) {
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
    }

    const lines = sectionRef.current.querySelectorAll('[data-reveal-line] > *');
    if (lines.length) {
      gsap.to(lines, {
        y: 0,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="intro hairline-top" aria-label="Introduction">
      <div className="intro-inner">
        <div className="intro-index mono section-index">02 / Introduction</div>

        <div className="intro-grid">
          <h2 className="intro-headline">
            <span data-reveal-line><span>&ldquo;I build systems,</span></span>
            <span data-reveal-line><span>investigate structures and turn</span></span>
            <span data-reveal-line><span>complex ideas into working products.&rdquo;</span></span>
          </h2>

          <div className="intro-body">
            <p data-reveal>
              An independent developer and OSINT analyst working across software engineering,
              automation systems and infrastructure intelligence. The work moves between building
              tools that operate real accounts and pipelines at scale, and the analytical practice
              of understanding what exists before deciding what to build.
            </p>
            <p data-reveal>
              Every project here is treated as a system: defined inputs, observable state,
              explicit failure modes. The goal is never decoration — it is working software that
              holds up under real conditions.
            </p>

            <div className="intro-meta mono" data-reveal>
              <span>Focus</span>
              <span>Systems / Intelligence / Tooling</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}