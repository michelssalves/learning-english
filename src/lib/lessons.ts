import type { Exercise, Phrase, Profile, ReviewItem, Unit } from '../types';
import { COURSE, trackOf } from '../data/course';
import { canListen } from './speech';

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function options(answer: string, pool: string[], n = 4) {
  const others = shuffle([...new Set(pool.filter((x) => x !== answer))]).slice(0, n - 1);
  return shuffle([answer, ...others]);
}

function weighted<T extends string>(weights: Record<T, number>): T {
  const entries = Object.entries(weights) as [T, number][];
  let r = Math.random() * entries.reduce((s, [, v]) => s + v, 0);
  for (const [k, v] of entries) if ((r -= v) <= 0) return k;
  return entries[0][0];
}

const tilesOf = (en: string) => shuffle(en.split(/\s+/).filter(Boolean));

function phraseExercise(src: Phrase, kind: 'listenChoose' | 'dictation' | 'speak' | 'build', ptPool: string[]): Exercise {
  switch (kind) {
    case 'listenChoose':
      return { kind, src, options: options(src.pt, ptPool), answer: src.pt };
    case 'build':
      return { kind, src, tiles: tilesOf(src.en) };
    default:
      return { kind, src };
  }
}

/**
 * Monta uma lição a partir da unidade. Quanto mais fraca a habilidade no nivelamento,
 * mais exercícios daquele tipo aparecem — é aqui que a trilha se adapta à pessoa.
 */
export function buildLesson(unit: Unit, profile: Profile): Exercise[] {
  // Alternativas erradas vêm da mesma trilha e nível, para serem plausíveis.
  const sameLevel = COURSE.filter((u) => u.level === unit.level && trackOf(u) === trackOf(unit));
  const ptPool = sameLevel.flatMap((u) => u.phrases.map((p) => p.pt));
  const wordPool = sameLevel.flatMap((u) => u.words.map((w) => w.pt));
  const out: Exercise[] = [];

  if (profile.kids || unit.level === 'kids') {
    const emojiWords = unit.words.filter((w) => w.emoji);
    for (const word of shuffle(unit.words).slice(0, 5)) {
      const src = { en: word.en, pt: word.pt };
      if (word.emoji && emojiWords.length >= 4 && Math.random() < 0.6) {
        out.push({ kind: 'pickEmoji', src, answer: word.emoji, options: options(word.emoji, emojiWords.map((w) => w.emoji!)) });
      } else {
        out.push({ kind: 'vocab', src, emoji: word.emoji, answer: word.pt, options: options(word.pt, wordPool) });
      }
    }
    for (const ph of shuffle(unit.phrases).slice(0, 3)) {
      out.push(phraseExercise(ph, canListen && Math.random() < 0.5 ? 'speak' : 'listenChoose', ptPool));
    }
    if (canListen) out.push({ kind: 'speak', src: { en: unit.words[0].en, pt: unit.words[0].pt } });
    return shuffle(out);
  }

  const L = profile.skills.listening;
  const S = profile.skills.speaking;
  const weights = {
    listenChoose: 1.5 + 2 * (1 - L),
    dictation: 1 + 2.5 * (1 - L),
    speak: canListen ? 1.5 + 2.5 * (1 - S) : 0,
    build: 1.2,
  };

  // Toda frase aparece pelo menos uma vez; as mais importantes de praticar ganham uma 2ª rodada.
  const phrases = shuffle(unit.phrases);
  for (const ph of phrases) out.push(phraseExercise(ph, weighted(weights), ptPool));
  for (const ph of phrases.slice(0, 3)) {
    out.push(phraseExercise(ph, canListen && S <= L ? 'speak' : 'dictation', ptPool));
  }
  for (const word of shuffle(unit.words).slice(0, 3)) {
    out.push({ kind: 'vocab', src: { en: word.en, pt: word.pt }, answer: word.pt, options: options(word.pt, wordPool) });
  }
  // Vocabulário primeiro aquece; o resto embaralhado.
  const vocab = out.filter((e) => e.kind === 'vocab');
  return [...vocab, ...shuffle(out.filter((e) => e.kind !== 'vocab'))];
}

export function buildReview(items: ReviewItem[]): Exercise[] {
  const ptPool = COURSE.flatMap((u) => u.phrases.map((p) => p.pt).concat(u.words.map((w) => w.pt)));
  return shuffle(items)
    .slice(0, 12)
    .map((it) => {
      const src = { en: it.en, pt: it.pt };
      const kinds: ('listenChoose' | 'dictation' | 'speak' | 'build')[] = ['listenChoose', 'dictation', 'build'];
      if (canListen) kinds.push('speak', 'speak');
      const kind = it.en.includes(' ') ? kinds[Math.floor(Math.random() * kinds.length)] : 'listenChoose';
      return phraseExercise(src, kind, ptPool);
    });
}
