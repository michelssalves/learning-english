import { useEffect, useState } from 'react';
import type { Level, Phrase, Profile, Progress, ReviewItem, Track } from '../types';
import { LEVELS } from '../types';
import { COURSE, trackOf, trackUnits } from '../data/course';

export interface AppState {
  profiles: Profile[];
  activeId: string | null;
  progress: Record<string, Progress>;
  settings: { slowAudio: boolean };
  /** Perfis apagados: a mesclagem com a nuvem não pode ressuscitá-los. */
  deleted: string[];
  /** Conta dona dos dados deste aparelho; null = usando sem conta. */
  owner: string | null;
  /** Escolheu "continuar sem conta" na tela de entrada (por aparelho). */
  guest: boolean;
}

const KEY = 'learning-english:v1';

export const empty: AppState = { profiles: [], activeId: null, progress: {}, settings: { slowAudio: false }, deleted: [], owner: null, guest: false };

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(load);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* armazenamento indisponível: o app segue funcionando só na memória */
    }
  }, [state]);
  return [state, setState] as const;
}

export const newProgress = (): Progress => ({ units: {}, xpByDay: {}, streak: 0, lastGoalDay: null, review: [] });

// ------------------------------------------------------------------ datas

export const today = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

const addDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return today(d);
};

/** Sequência visível: só vale se a meta foi batida hoje ou ontem. */
export function currentStreak(p: Progress) {
  if (!p.lastGoalDay) return 0;
  return p.lastGoalDay === today() || p.lastGoalDay === addDays(-1) ? p.streak : 0;
}

// ------------------------------------------------------------------ XP e sequência

export function addXp(p: Progress, xp: number, goal: number): Progress {
  const day = today();
  const before = p.xpByDay[day] ?? 0;
  const after = before + xp;
  let { streak, lastGoalDay } = p;
  if (before < goal && after >= goal) {
    streak = lastGoalDay === addDays(-1) ? streak + 1 : lastGoalDay === day ? streak : 1;
    lastGoalDay = day;
  }
  return { ...p, xpByDay: { ...p.xpByDay, [day]: after }, streak, lastGoalDay };
}

// ------------------------------------------------------------------ revisão espaçada (Leitner)

const INTERVALS = [1, 2, 4, 7, 15, 30];

export function reviewDue(p: Progress) {
  const d = today();
  return p.review.filter((r) => r.due <= d);
}

/** Erro em lição ou revisão: a frase volta para a caixa 0 e reaparece amanhã. */
export function markWrong(p: Progress, src: Phrase): Progress {
  const rest = p.review.filter((r) => r.en !== src.en);
  return { ...p, review: [...rest, { en: src.en, pt: src.pt, box: 0, due: addDays(1) }] };
}

/** Acerto numa revisão: sobe de caixa e o intervalo aumenta; acima da última caixa sai da fila. */
export function markReviewed(p: Progress, src: Phrase): Progress {
  const item = p.review.find((r) => r.en === src.en);
  if (!item) return p;
  const box = item.box + 1;
  const rest = p.review.filter((r) => r.en !== src.en);
  if (box >= INTERVALS.length) return { ...p, review: rest };
  const next: ReviewItem = { ...item, box, due: addDays(INTERVALS[box]) };
  return { ...p, review: [...rest, next] };
}

// ------------------------------------------------------------------ trilha

export const PASS = 0.7;

export function levelIndex(l: Level) {
  return LEVELS.indexOf(l);
}

/**
 * Unidade liberada: níveis abaixo do nivelamento ficam livres; dali em diante, uma por vez dentro da
 * própria trilha (a bíblica não depende do progresso na geral, e vice-versa).
 */
export function isUnlocked(profile: Profile, p: Progress, unitId: string) {
  const start = profile.level ?? (profile.kids ? 'kids' : 'A1');
  const unit = COURSE.find((u) => u.id === unitId)!;
  const list = trackUnits(trackOf(unit));
  const i = list.indexOf(unit);
  if (levelIndex(unit.level) < levelIndex(start)) return true;
  // Primeira unidade do nível de partida (ou acima, se a trilha não tiver esse nível).
  const firstOfStart = list.findIndex((u) => levelIndex(u.level) >= levelIndex(start));
  if (i <= firstOfStart) return true;
  return !!p.units[list[i - 1].id]?.done;
}

export function nextUnit(profile: Profile, p: Progress, track: Track = 'general') {
  const start = profile.level ?? (profile.kids ? 'kids' : 'A1');
  const list = trackUnits(track);
  return (
    list.find((u) => levelIndex(u.level) >= levelIndex(start) && !p.units[u.id]?.done && isUnlocked(profile, p, u.id)) ??
    list[list.length - 1]
  );
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}
