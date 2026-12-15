/**
 * Capability matrix. No percentages, no progress bars —
 * each entry is a domain with an honest one-line description
 * and explicit relations to the domains it feeds into.
 */

export interface Capability {
  id: string;
  code: string;
  name: string;
  tagline: string;
  detail: string;
  /** Ids of related capabilities — drawn as connection lines on hover. */
  relations: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    id: 'software',
    code: 'C-01',
    name: 'Software Engineering',
    tagline: 'Systems that hold up under real conditions.',
    detail:
      'Designing software as a system of parts with clear boundaries, failure modes and recovery paths. Correctness first, then speed, then elegance — in that order.',
    relations: ['python', 'rust', 'frontend'],
  },
  {
    id: 'python',
    code: 'C-02',
    name: 'Python Development',
    tagline: 'Fast iteration on complex logic.',
    detail:
      'Async pipelines, tooling and automation written in Python. The language is treated as infrastructure — chosen for what it makes possible to build quickly and reliably.',
    relations: ['software', 'automation', 'data'],
  },
  {
    id: 'rust',
    code: 'C-03',
    name: 'Rust Development',
    tagline: 'Systems-level control without the footguns.',
    detail:
      'Native applications and tooling where memory safety and predictable performance matter. Used when correctness is non-negotiable and overhead must stay near zero.',
    relations: ['software', 'desktop'],
  },
  {
    id: 'desktop',
    code: 'C-04',
    name: 'Desktop Applications',
    tagline: 'Native surfaces for native work.',
    detail:
      'Applications that live on the desktop rather than in a browser tab — packaging, updates, local state and OS integration handled deliberately.',
    relations: ['rust', 'automation'],
  },
  {
    id: 'automation',
    code: 'C-05',
    name: 'Automation Systems',
    tagline: 'Removing the human from repetitive work.',
    detail:
      'Scheduled, observable and reversible automation. Every automated step is designed to be audited — if a system does something wrong, it should say so.',
    relations: ['python', 'data', 'osint'],
  },
  {
    id: 'data',
    code: 'C-06',
    name: 'Data Processing',
    tagline: 'Turning raw signal into structure.',
    detail:
      'Ingestion, normalisation and analysis of data streams. The work is in the schemas and the pipelines — making messy inputs comparable over time.',
    relations: ['python', 'osint', 'market'],
  },
  {
    id: 'osint',
    code: 'C-07',
    name: 'OSINT Research',
    tagline: 'Finding structure in public noise.',
    detail:
      'Open-source intelligence methodology — infrastructure mapping, historical reconstruction and footprint analysis. Discipline about sources, corroboration and what a claim can actually support.',
    relations: ['data', 'infrastructure'],
  },
  {
    id: 'infrastructure',
    code: 'C-08',
    name: 'Infrastructure Analysis',
    tagline: 'Understanding how things are wired together.',
    detail:
      'Mapping services, dependencies and exposure across networks. The goal is a model of the system accurate enough to reason about change before it happens.',
    relations: ['osint', 'software'],
  },
  {
    id: 'frontend',
    code: 'C-09',
    name: 'Frontend Engineering',
    tagline: 'Interfaces that feel engineered, not decorated.',
    detail:
      'Web interfaces built with precision — typography, motion and interaction treated as systems rather than styling. Performance is a feature, not an afterthought.',
    relations: ['software'],
  },
];

export const CAPABILITY_RELATIONS = CAPABILITIES.flatMap((c) =>
  c.relations.map((r) => ({ from: c.id, to: r })),
);