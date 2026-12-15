/**
 * ProjectVisual — deterministic generative artwork for each portfolio
 * entry. No stock imagery, no fake screenshots: every preview is a
 * seeded composition that reads as an abstract system diagram of the
 * project it represents.
 */

import { useMemo } from 'react';
import type { Project } from '../data/projects';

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

const STROKE = 'rgba(207,216,222,0.55)';
const STROKE_DIM = 'rgba(207,216,222,0.22)';

export function ProjectVisual({ project }: { project: Project }) {
  const seed = useMemo(() => {
    let h = 0;
    for (const c of project.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
  }, [project.id]);

  const rand = useMemo(() => mulberry32(seed), [seed]);

  // ---- network: node graph (multi-account topology) ----
  const network = useMemo(() => {
    if (project.visual !== 'network') return null;
    const nodes = Array.from({ length: 14 }, () => ({
      x: 60 + rand() * 280,
      y: 50 + rand() * 200,
      r: 3 + rand() * 7,
    }));
    const edges = nodes.flatMap((n, i) =>
      nodes.slice(i + 1).map((m) => ({ n, m })).filter(() => rand() > 0.55),
    );
    return { nodes, edges };
  }, [project.visual, rand]);

  // ---- panels: layered account panels ----
  const panels = useMemo(() => {
    if (project.visual !== 'panels') return null;
    return Array.from({ length: 7 }, (_, i) => ({
      x: 50 + i * 6,
      y: 40 + i * 22,
      w: 240 - i * 18,
      h: 34,
    }));
  }, [project.visual]);

  // ---- waveform: concentric audio rings ----
  const waveform = useMemo(() => {
    if (project.visual !== 'waveform') return null;
    return Array.from({ length: 9 }, (_, i) => ({ r: 20 + i * 16 }));
  }, [project.visual]);

  // ---- radar: infrastructure sweep grid ----
  const radar = useMemo(() => {
    if (project.visual !== 'radar') return null;
    const dots = Array.from({ length: 40 }, () => ({
      x: 30 + rand() * 340,
      y: 30 + rand() * 240,
      r: 1.5 + rand() * 3,
    }));
    return { dots };
  }, [project.visual, rand]);

  // ---- bars: market data columns ----
  const bars = useMemo(() => {
    if (project.visual !== 'bars') return null;
    return Array.from({ length: 24 }, () => 10 + rand() * 150);
  }, [project.visual, rand]);

  return (
    <svg viewBox="0 0 400 300" className="pv" role="img" aria-label={`${project.name} — abstract system preview`}>
      {/* Base grid */}
      <g opacity="0.12">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={37.5 * (i + 1)} x2="400" y2={37.5 * (i + 1)} stroke={STROKE_DIM} strokeWidth="0.5" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={44.4 * (i + 1)} y1="0" x2={44.4 * (i + 1)} y2="300" stroke={STROKE_DIM} strokeWidth="0.5" />
        ))}
      </g>

      {network && (
        <g>
          {network.edges.map((e, i) => (
            <line key={`e${i}`} x1={e.n.x} y1={e.n.y} x2={e.m.x} y2={e.m.y} stroke={STROKE_DIM} strokeWidth="0.7" />
          ))}
          {network.nodes.map((n, i) => (
            <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.r} fill="none" stroke={STROKE} strokeWidth="1" />
          ))}
        </g>
      )}

      {panels && (
        <g>
          {panels.map((p, i) => (
            <rect key={`p${i}`} x={p.x} y={p.y} width={p.w} height={p.h} fill="none" stroke={STROKE} strokeWidth="1" opacity={0.9 - i * 0.08} />
          ))}
        </g>
      )}

      {waveform && (
        <g transform="translate(200,150)">
          {waveform.map((w, i) => (
            <circle key={`w${i}`} r={w.r} fill="none" stroke={STROKE} strokeWidth="1" opacity={0.8 - i * 0.07} />
          ))}
        </g>
      )}

      {radar && (
        <g>
          {radar.dots.map((d, i) => (
            <circle key={`r${i}`} cx={d.x} cy={d.y} r={d.r} fill={STROKE} opacity="0.5" />
          ))}
          <line x1="200" y1="0" x2="200" y2="300" stroke={STROKE_DIM} strokeWidth="0.7" />
          <line x1="0" y1="150" x2="400" y2="150" stroke={STROKE_DIM} strokeWidth="0.7" />
        </g>
      )}

      {bars && (
        <g transform="translate(30,260)">
          {bars.map((h, i) => (
            <rect key={`b${i}`} x={i * 14} y={-h} width="8" height={h} fill={STROKE} opacity="0.55" />
          ))}
        </g>
      )}
    </svg>
  );
}