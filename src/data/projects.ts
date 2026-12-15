/**
 * Portfolio project registry.
 * Status values are honest labels — nothing is inflated.
 */

export type ProjectStatus = 'Completed' | 'Prototype' | 'Ongoing';

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  detail: string;
  stack: string[];
  /** Key used by the generative preview renderer. */
  visual: 'network' | 'panels' | 'waveform' | 'radar' | 'bars';
}

export const PROJECTS: Project[] = [
  {
    id: 'telegrammanager',
    index: '01',
    name: 'TelegramManager',
    category: 'Multi-Account Platform',
    status: 'Ongoing',
    description:
      'A management platform for operating multiple Telegram accounts from a single control surface.',
    detail:
      'Designed around the reality of running many accounts in parallel: session isolation, per-account state tracking and a unified interface that keeps context switching cheap. The system is built to stay responsive as account counts grow.',
    stack: ['Python', 'AsyncIO', 'SQLite'],
    visual: 'network',
  },
  {
    id: 'accountos',
    index: '02',
    name: 'AccountOS',
    category: 'Desktop Automation System',
    status: 'Ongoing',
    description:
      'A desktop environment for managing accounts and automating repetitive workflows.',
    detail:
      'Treats account management as an operating system problem rather than a folder of scripts. Credentials, automation routines and execution history are structured data with clear state transitions — auditable instead of tribal knowledge.',
    stack: ['Python', 'Automation', 'Local Storage'],
    visual: 'panels',
  },
  {
    id: 'sonic',
    index: '03',
    name: 'Sonic',
    category: 'Desktop Music Player',
    status: 'Prototype',
    description:
      'A modern desktop music player written in Rust with a Tauri shell.',
    detail:
      'Explores what a native-feeling audio application looks like when built on systems-level tooling. The focus is playback control, low overhead and an interface that stays out of the way of the music.',
    stack: ['Rust', 'Tauri'],
    visual: 'waveform',
  },
  {
    id: 'osint-research',
    index: '04',
    name: 'OSINT Research',
    category: 'Infrastructure Intelligence',
    status: 'Ongoing',
    description:
      'Investigative research across public infrastructure, digital footprints and network topology.',
    detail:
      'Methodical analysis of exposed services, historical records and the structural relationships between them. The work is about finding signal in noise — mapping what exists, when it changed and why it matters.',
    stack: ['Python', 'OSINT Tooling', 'Analysis'],
    visual: 'radar',
  },
  {
    id: 'market-intelligence',
    index: '05',
    name: 'Market Intelligence',
    category: 'Data Collection & Monitoring',
    status: 'Ongoing',
    description:
      'Systems for collecting, structuring and monitoring market data over time.',
    detail:
      'Continuous pipelines that gather structured signals, normalise them into comparable form and track change rather than snapshots. Built to answer questions about direction and velocity, not just current state.',
    stack: ['Python', 'Data Pipelines'],
    visual: 'bars',
  },
];

export const STATUS_TONE: Record<ProjectStatus, string> = {
  Completed: 'var(--text-1)',
  Prototype: 'var(--accent-dim)',
  Ongoing: 'var(--text-2)',
};