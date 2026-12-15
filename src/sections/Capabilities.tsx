/**
 * SECTION 04 — CAPABILITIES
 * An interactive capability matrix. No progress bars, no percentages —
 * hovering a node draws connection lines to related domains and opens
 * a detail panel describing the domain honestly.
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { CAPABILITIES } from '../data/capabilities';
import './capabilities.css';

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('[data-reveal]');
    if (items.length) {
      gsap.to(items, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.05,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }
  }, []);

  const active = useMemo(
    () => CAPABILITIES.find((c) => c.id === activeId) ?? null,
    [activeId],
  );

  // Which nodes are highlighted when one is active (self + relations).
  const highlightSet = useMemo(() => {
    if (!active) return new Set<string>();
    return new Set([active.id, ...active.relations]);
  }, [active]);

  return (
    <section ref={sectionRef} className="capabilities hairline-top" aria-label="Capabilities">
      <div className="cap-inner">
        <div className="cap-header">
          <div className="mono section-index">04 / Capabilities</div>
          <h2 className="cap-title">What I work with</h2>
        </div>

        <div className="cap-grid" role="list">
          {CAPABILITIES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="listitem"
              className={`cap-node ${highlightSet.has(c.id) ? 'is-lit' : ''}`}
              onMouseEnter={() => setActiveId(c.id)}
              onFocus={() => setActiveId(c.id)}
              onClick={() => setActiveId(c.id)}
              aria-pressed={activeId === c.id}
            >
              <span className="cap-code mono">{c.code}</span>
              <span className="cap-name">{c.name}</span>
              <span className="cap-tagline">{c.tagline}</span>
              <span className="cap-dot" aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* Detail panel for the active capability */}
        <div className={`cap-detail ${active ? 'is-visible' : ''}`} aria-live="polite">
          {active && (
            <>
              <span className="cap-detail-code mono">{active.code}</span>
              <h3 className="cap-detail-name">{active.name}</h3>
              <p className="cap-detail-body">{active.detail}</p>
              <div className="cap-detail-relations mono">
                <span>Related to</span>
                {active.relations.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="cap-relation-link"
                    onClick={() => setActiveId(r)}
                  >
                    {CAPABILITIES.find((x) => x.id === r)?.name ?? r}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}