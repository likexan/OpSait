/**
 * SECTION 07 — CONTACT
 * Direct, functional contact. No forms, no noise — two real channels:
 * Telegram and GitHub. Magnetic hover treatment on the primary CTA.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './contact.css';

export function Contact() {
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
    <section ref={sectionRef} className="contact hairline-top" aria-label="Contact">
      <div className="contact-inner">
        <div className="mono section-index">07 / Contact</div>

        <h2 className="contact-statement">
          <span data-reveal-line><span>Let&rsquo;s talk about</span></span>
          <span data-reveal-line><span>what you&rsquo;re building.</span></span>
        </h2>

        <div className="contact-channels" role="list">
          <a
            href="https://t.me/chezhcoder"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel contact-primary magnetic"
            data-reveal
            role="listitem"
          >
            <span className="contact-channel-label mono">Telegram</span>
            <span className="contact-channel-value">@chezhcoder</span>
            <svg className="contact-arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 9h12m-5-5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>

          <a
            href="https://github.com/likexan"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel magnetic"
            data-reveal
            role="listitem"
          >
            <span className="contact-channel-label mono">GitHub</span>
            <span className="contact-channel-value">github.com/likexan</span>
            <svg className="contact-arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 9h12m-5-5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>
        </div>

        <p className="contact-note mono" data-reveal>
          Open to projects, collaborations and technical conversations.
        </p>
      </div>
    </section>
  );
}