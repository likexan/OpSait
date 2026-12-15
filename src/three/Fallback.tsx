/**
 * Static fallback — rendered when WebGL is unavailable or the device
 * is too constrained for the live scene. A designed composition:
 * layered radial light, a fine SVG lattice echoing the sculpture's
 * torus-knot structure, and drifting CSS particles.
 */

import { useMemo } from 'react';

/** Deterministic PRNG for stable fallback art. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function Fallback() {
  const rand = useMemo(() => mulberry32(20261215), []);

  // Lattice lines echoing the knot structure.
  const lattice = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i < 90; i++) {
      const t = (i / 90) * Math.PI * 2;
      const x = 50 + Math.cos(2 * t) * 34 + Math.cos(3 * t) * 16;
      const y = 50 + Math.sin(2 * t) * 34 + Math.sin(3 * t) * 16;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  // Drifting particle dots.
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, () => ({
        left: `${rand() * 100}%`,
        top: `${rand() * 100}%`,
        size: 1 + rand() * 2,
        delay: `${rand() * 8}s`,
        duration: `${6 + rand() * 9}s`,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <div className="fallback" aria-hidden="true">
      {/* Radial light core */}
      <div className="fallback-core" />

      {/* Lattice silhouette */}
      <svg
        className="fallback-lattice"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        <polyline points={lattice} fill="none" stroke="rgba(207,216,222,0.14)" strokeWidth="0.35" />
        <circle cx="50" cy="50" r="9" fill="none" stroke="rgba(207,216,222,0.2)" strokeWidth="0.3" />
      </svg>

      {/* Drifting particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="fallback-particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      <div className="fallback-note mono">
        Static mode — WebGL unavailable on this device
      </div>
    </div>
  );
}