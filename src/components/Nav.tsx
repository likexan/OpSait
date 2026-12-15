/**
 * NAV — fixed top bar. Appears after leaving the hero; hides on scroll down,
 * shows on scroll up. Section links use Lenis-aware smooth scrolling.
 */

import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from '../lib/motion';
import { scrollTo } from '../lib/motion';
import './nav.css';

const LINKS = [
  { label: 'Work', target: '#work' },
  { label: 'Capabilities', target: '#capabilities' },
  { label: 'Experiments', target: '#experiments' },
  { label: 'Contact', target: '#contact' },
];

export function Nav() {
  const [visible, setVisible] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    // Show nav once the hero is fully scrolled past.
    const st = ScrollTrigger.create({
      trigger: '.hero',
      start: 'bottom top',
      onEnter: () => setVisible(true),
      onLeaveBack: () => setVisible(false),
    });

    // Hide on scroll-down, show on scroll-up (editorial pattern).
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastYRef.current + 8) setVisible(false);
      else if (y < lastYRef.current - 8) setVisible(true);
      lastYRef.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      st.kill();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header className={`nav ${visible ? 'is-visible' : ''}`} aria-label="Site navigation">
      <button type="button" className="nav-mark mono" onClick={() => scrollTo('#top')} aria-label="Back to top">
        CHEZHCODER<span className="nav-mark-dot" />
      </button>

      <nav className="nav-links mono" aria-label="Section links">
        {LINKS.map((l) => (
          <button key={l.target} type="button" onClick={() => scrollTo(l.target)}>
            {l.label}
          </button>
        ))}
      </nav>

      <a
        href="https://t.me/chezhcoder"
        target="_blank"
        rel="noopener noreferrer"
        className="nav-cta mono magnetic"
      >
        Telegram ↗
      </a>
    </header>
  );
}