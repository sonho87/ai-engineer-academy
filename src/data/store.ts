import { roadmap, seedProjects } from './roadmap';

export interface ProjectData {
  id: string;
  title: string;
  blurb: string;
  stack: string;
  status: 'Idea' | 'Building' | 'Shipped';
  link: string;
}

export interface LogEntry {
  note: string;
  ts: number;
}

export interface AppData {
  name: string;
  tagline: string;
  about: string;
  completed: Record<string, number>;
  scores: Record<string, number>;
  logs: Record<string, LogEntry>;
  projects: ProjectData[];
}

const STORAGE_KEY = 'aiep_v2';

const defaults: AppData = {
  name: 'Raakhesh Lakshman',
  tagline: 'Operations leader turned AI engineer — 14 years shipping real systems, now mastering the GenAI stack in public.',
  about: "I'm Raakhesh — 14+ years leading global supply-chain & operations, and I already ship production AI-augmented tools (Sigma-Ops ERP, Accord Map FTA SaaS, Python automation). Now I'm going deep on the modern AI-engineering stack — LLM APIs, agents, RAG, automation and MCP — tracking every step here. Below is exactly what I've mastered and built.",
  completed: {},
  scores: {},
  logs: {},
  projects: seedProjects,
};

export function loadData(): AppData {
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return defaults;
}

export function saveData(data: AppData) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function ymd(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

export function todayDate(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function todayKey(): string {
  return ymd(todayDate());
}

export function niceDate(key: string): string {
  const d = new Date(key + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function computeStreak(logs: Record<string, LogEntry>): number {
  let d = todayDate();
  if (!logs[ymd(d)]) d = new Date(d.getTime() - 86400000);
  let s = 0;
  while (logs[ymd(d)]) {
    s++;
    d = new Date(d.getTime() - 86400000);
  }
  return s;
}

export interface WeekDay {
  key: string;
  bg: string;
  border: string;
}

export function buildWeeks(logs: Record<string, LogEntry>): WeekDay[][] {
  const DAY = 86400000;
  const today = todayDate();
  const tkey = ymd(today);
  const start = new Date(today.getTime() - DAY * 63);
  start.setDate(start.getDate() - start.getDay());
  const weeks: WeekDay[][] = [];
  for (let w = 0; w < 10; w++) {
    const col: WeekDay[] = [];
    for (let i = 0; i < 7; i++) {
      const dt = new Date(start.getTime() + DAY * (w * 7 + i));
      const key = ymd(dt);
      const future = dt > today;
      const logged = !!logs[key];
      col.push({
        key,
        bg: future ? '#f7f2ea' : (logged ? '#4f8a6b' : '#ece2d4'),
        border: key === tkey ? '#c2603a' : (future ? '#f0e9de' : '#e3d8c8'),
      });
    }
    weeks.push(col);
  }
  return weeks;
}

export function getOverallStats(completed: Record<string, number>) {
  const total = roadmap.reduce((a, p) => a + p.topics.length, 0);
  const done = roadmap.reduce((a, p) => a + p.topics.filter(t => completed[t.id]).length, 0);
  const pct = Math.round(done / total * 100);
  return { total, done, pct };
}

export function initials(name: string): string {
  const p = (name || '').trim().split(/\s+/);
  return (((p[0] || '')[0] || '') + ((p[1] || '')[0] || '')).toUpperCase() || 'AI';
}
