export type Level = 'kids' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type Skill = 'vocab' | 'grammar' | 'listening' | 'speaking';
/** Trilha do curso: inglês geral ou com enfoque bíblico (mesmos níveis e exercícios). */
export type Track = 'general' | 'bible';

export const LEVELS: Level[] = ['kids', 'A1', 'A2', 'B1', 'B2', 'C1'];

export const LEVEL_INFO: Record<Level, { name: string; desc: string }> = {
  kids: { name: 'Kids', desc: 'Primeiras palavras: cores, animais, números, família.' },
  A1: { name: 'A1 · Iniciante', desc: 'Frases do dia a dia, se apresentar, pedir coisas.' },
  A2: { name: 'A2 · Básico', desc: 'Passado, viagens, trabalho, saúde e planos.' },
  B1: { name: 'B1 · Intermediário', desc: 'Contar histórias, opinar, reuniões e problemas.' },
  B2: { name: 'B2 · Intermediário superior', desc: 'Argumentar, entrevistas, phrasal verbs, notícias.' },
  C1: { name: 'C1 · Avançado', desc: 'Nuance, registro formal, expressões idiomáticas.' },
};

export interface Phrase {
  en: string;
  pt: string;
}

export interface Word {
  en: string;
  pt: string;
  emoji?: string;
}

export interface Unit {
  id: string;
  /** Ausente = trilha geral. */
  track?: Track;
  level: Level;
  title: string;
  icon: string;
  phrases: Phrase[];
  words: Word[];
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  kids: boolean;
  level: Level | null;
  skills: Record<Skill, number>;
  dailyGoal: number;
  createdAt: string;
  /** Trilha escolhida na tela do curso; ausente = geral. */
  track?: Track;
}

export interface UnitProgress {
  best: number;
  done: boolean;
  attempts: number;
}

export interface ReviewItem {
  en: string;
  pt: string;
  box: number;
  due: string;
}

export interface Progress {
  units: Record<string, UnitProgress>;
  xpByDay: Record<string, number>;
  streak: number;
  lastGoalDay: string | null;
  review: ReviewItem[];
}

export type Exercise =
  | { kind: 'listenChoose'; src: Phrase; options: string[]; answer: string }
  | { kind: 'dictation'; src: Phrase }
  | { kind: 'speak'; src: Phrase }
  | { kind: 'build'; src: Phrase; tiles: string[] }
  | { kind: 'vocab'; src: Phrase; emoji?: string; options: string[]; answer: string }
  | { kind: 'pickEmoji'; src: Phrase; options: string[]; answer: string };
