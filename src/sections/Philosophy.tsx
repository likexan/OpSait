/**
 * SECTION 06 — PHILOSOPHY
 * A single statement, set large and quiet. The site's thesis:
 * "Understand the system. Find the structure. Build the solution."
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './philosophy.css';

const PRINCIPLES = [
  {
    n: '01',
    title: 'Understand the system',
    body: 'Before writing a line of code, map what exists. Systems are not guesses — they have inputs, state and failure modes that can be observed.',
  },
  {
    n: '02',
    title: 'Find the structure',
    body: 'Beneath noise there is almost always order: patterns, dependencies, incentives. Analysis is about seeing that order clearly enough to act on it.',
  },
  {
    n: '03',
    title: 'Build the solution',
    body: 'Understanding without execution is research, not engineering. The work ends when something real runs — and keeps running.',
  },
];

export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('[data-reveal]');
    if (items.length) {
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.07,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }

    const lines = sectionRef.current.querySelectorAll('[data-reveal-line] > *');
    if (lines.length) {
      gsap.to(lines, {
        y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="philosophy hairline-top" aria-label="Philosophy">
      <div className="philo-inner">
        <div className="mono section-index">06 / Philosophy</div>

        <h2 className="philo-statement">
          <span data-reveal-line><span>Understand the system.</span></span>
          <span data-reveal-line><span>Find the structure.</span></span>
          <span data-reveal-line><span className="philo-accent">Build the solution.</span></span>
        </h2>

        <div className="philo-principles" role="list">
          {PRINCIPLES.map((p) => (
            <article key={p.n} className="philo-item" data-reveal role="listitem">
              <span className="philo-num mono">{p.n}</span>
              <h3 className="philo-title">{p.title}</h3>
              <p className="philo-body">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}