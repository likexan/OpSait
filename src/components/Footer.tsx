/**
 * FOOTER — minimal, functional. Dynamic year, real links, no filler.
 */

import { scrollTo } from '../lib/motion';
import './footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer hairline-top" aria-label="Footer">
      <div className="footer-inner">
        <span className="footer-mark mono">CHEZHCODER</span>

        <nav className="footer-nav mono" aria-label="Site navigation">
          <button type="button" onClick={() => scrollTo('#work')}>Work</button>
          <button type="button" onClick={() => scrollTo('#capabilities')}>Capabilities</button>
          <button type="button" onClick={() => scrollTo('#experiments')}>Experiments</button>
          <a href="https://t.me/chezhcoder" target="_blank" rel="noopener noreferrer">Telegram</a>
          <a href="https://github.com/likexan" target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>

        <span className="footer-meta mono">
          © {year} — Independent Developer &amp; OSINT Analyst
        </span>
      </div>
    </footer>
  );
}