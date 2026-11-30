// Síntese (o app fala) e reconhecimento (o app ouve) usando as APIs nativas do navegador.
// Reconhecimento funciona no Chrome/Edge (desktop e Android); exige https ou localhost.

let voice: SpeechSynthesisVoice | null = null;
let speedFactor = 1;

function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = speechSynthesis.getVoices();
  const en = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('en'));
  voice =
    en.find((v) => /en-us/i.test(v.lang.replace('_', '-')) && /google|natural|aria|jenny|samantha/i.test(v.name)) ??
    en.find((v) => /en-us/i.test(v.lang.replace('_', '-'))) ??
    en[0] ??
    null;
}

if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

export const canSpeak = 'speechSynthesis' in window;

export function setSpeedFactor(f: number) {
  speedFactor = f;
}

export function speak(text: string, rate = 0.95): Promise<void> {
  return new Promise((resolve) => {
    if (!canSpeak) return resolve();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    if (voice) u.voice = voice;
    u.rate = Math.max(0.4, Math.min(1.5, rate * speedFactor));
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};

const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
const Recognition = w.SpeechRecognition ?? w.webkitSpeechRecognition;

export const canListen = !!Recognition;

/** Escuta uma fala e devolve as alternativas de transcrição (a melhor primeiro). */
export function listen(): { result: Promise<string[]>; stop: () => void } {
  if (!Recognition) return { result: Promise.reject(new Error('unsupported')), stop: () => {} };
  const rec = new Recognition();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  const result = new Promise<string[]>((resolve, reject) => {
    let got: string[] = [];
    rec.onresult = (e) => {
      const first = e.results[0];
      got = Array.from({ length: first.length }, (_, i) => first[i].transcript);
    };
    rec.onerror = (e) => reject(new Error(e.error));
    rec.onend = () => resolve(got);
  });
  if (canSpeak) speechSynthesis.cancel();
  rec.start();
  return { result, stop: () => rec.stop() };
}

// ------------------------------------------------------------------ comparação de texto

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is',
  "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is', "let's": 'let us',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not',
  "wasn't": 'was not', "can't": 'can not', cannot: 'can not', "won't": 'will not', "wouldn't": 'would not',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "i'd": 'i would', "you'd": 'you would',
  "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "it'll": 'it will', "o'clock": 'oclock',
};

const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

export function words(s: string): string[] {
  const base = s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/-/g, ' ')
    .replace(/[^a-z0-9' ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  return base.flatMap((t) => {
    if (CONTRACTIONS[t]) return CONTRACTIONS[t].split(' ');
    if (/^\d+$/.test(t) && NUMBERS[Number(t)]) return [NUMBERS[Number(t)]];
    return [t.replace(/'/g, '')];
  });
}

/** Marca, palavra a palavra do alvo, quais foram ditas/escritas (alinhamento por LCS). */
export function compare(target: string, said: string): { score: number; marks: { word: string; ok: boolean }[] } {
  const display = target.split(/\s+/).filter(Boolean);
  const t = words(target);
  const s = words(said);
  const dp: number[][] = Array.from({ length: t.length + 1 }, () => Array(s.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--)
    for (let j = s.length - 1; j >= 0; j--)
      dp[i][j] = t[i] === s[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);

  const okNorm = new Set<number>();
  for (let i = 0, j = 0; i < t.length && j < s.length; ) {
    if (t[i] === s[j]) { okNorm.add(i); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }

  // Projeta o resultado de volta nas palavras exibidas (uma exibida pode virar várias normalizadas).
  let idx = 0;
  const marks = display.map((word) => {
    const n = words(word).length || 1;
    let ok = true;
    for (let k = 0; k < n; k++) if (!okNorm.has(idx + k)) ok = false;
    idx += n;
    return { word, ok };
  });
  const score = t.length === 0 ? 0 : dp[0][0] / Math.max(t.length, s.length);
  return { score, marks };
}

/** Melhor comparação entre várias alternativas de transcrição. */
export function bestCompare(target: string, alternatives: string[]) {
  return alternatives
    .map((alt) => ({ said: alt, ...compare(target, alt) }))
    .sort((a, b) => b.score - a.score)[0] ?? { said: '', ...compare(target, '') };
}
