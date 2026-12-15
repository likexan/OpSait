/**
 * SECTION 03 — SELECTED WORK
 * Editorial numbered rows. Hover reveals the generative preview;
 * clicking expands a detail panel (one open at a time).
 */

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROJECTS, STATUS_TONE } from '../data/projects';
import { ProjectVisual } from '../components/ProjectVisual';
import './work.css';

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);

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

  // Accordion expansion — animate height + opacity of the detail panel.
  useEffect(() => {
    if (!openId) return;
    const el = document.querySelector(`[data-panel="${openId}"]`);
    if (!el) return;

    gsap.fromTo(
      el,
      { height: 0, opacity: 0 },
      { height: 'auto', opacity: 1, duration: 0.55, ease: 'power3.out' },
    );
  }, [openId]);

  const toggle = (id: string) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <section ref={sectionRef} className="work hairline-top" aria-label="Selected work">
      <div className="work-inner">
        <div className="work-header">
          <div className="mono section-index">03 / Selected Work</div>
          <h2 className="work-title">Projects</h2>
        </div>

        <ul className="work-list" role="list">
          {PROJECTS.map((p) => (
            <li key={p.id} className="work-row-wrap" data-reveal>
              <button
                type="button"
                className={`work-row ${openId === p.id ? 'is-open' : ''}`}
                aria-expanded={openId === p.id}
                aria-controls={`panel-${p.id}`}
                onClick={() => toggle(p.id)}
              >
                <span className="work-index mono">{p.index}</span>

                <span className="work-name-block">
                  <span className="work-name">{p.name}</span>
                  <span className="work-category mono">{p.category}</span>
                </span>

                <span className="work-status mono" style={{ color: STATUS_TONE[p.status] }}>
                  {p.status}
                </span>

                <span className="work-preview" aria-hidden="true">
                  <ProjectVisual project={p} />
                </span>

                <span className="work-chevron" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14">
                    <path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </button>

              <div id={`panel-${p.id}`} className="work-panel" data-panel={p.id} style={{ height: openId === p.id ? undefined : 0, opacity: openId === p.id ? undefined : 0 }}>
                <div className="work-panel-inner">
                  <p className="work-detail">{p.detail}</p>

                  <div className="work-stack">
                    <span className="mono work-stack-label">Stack</span>
                    <ul className="work-stack-list" role="list">
                      {p.stack.map((s) => (
                        <li key={s} className="chip mono">{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="work-panel-meta mono">
                    <span>{p.index} / {p.name}</span>
                    <span>Status: {p.status}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}