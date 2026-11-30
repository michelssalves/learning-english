import { useMemo, useState } from 'react';
import type { Level, Profile, Skill } from '../types';
import { LEVEL_INFO } from '../types';
import { ADULT_TEST, KIDS_TEST, type PlacementQuestion } from '../data/placement';
import { AudioButtons } from '../components/Audio';
import { SpeakPanel } from '../components/SpeakPanel';
import { shuffle } from '../lib/lessons';

const LEVEL_PASS = 0.6;

interface Result {
  q: PlacementQuestion;
  correct: boolean | null;
}

/**
 * Nível = primeiro nível em que a pessoa NÃO passou (é ali que ela precisa estudar).
 * O teste avança bloco a bloco e para assim que um bloco fica abaixo de 60%.
 */
function evaluate(results: Result[], levels: Level[]) {
  let placed: Level = levels[levels.length - 1];
  for (const lv of levels) {
    const block = results.filter((r) => r.q.level === lv && r.correct !== null);
    if (!block.length) break;
    const score = block.filter((r) => r.correct).length / block.length;
    if (score < LEVEL_PASS) {
      placed = lv;
      break;
    }
  }
  const skills = {} as Record<Skill, number>;
  for (const s of ['vocab', 'grammar', 'listening', 'speaking'] as Skill[]) {
    const rs = results.filter((r) => r.q.skill === s && r.correct !== null);
    skills[s] = rs.length ? rs.filter((r) => r.correct).length / rs.length : 0.5;
  }
  return { placed, skills };
}

export function PlacementScreen({ profile, onFinish }: { profile: Profile; onFinish: (level: Level, skills: Record<Skill, number>) => void }) {
  const test = profile.kids ? KIDS_TEST : ADULT_TEST;
  const levels = useMemo(() => [...new Set(test.map((q) => q.level))], [test]);
  const [i, setI] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [answered, setAnswered] = useState<boolean | null | undefined>(undefined);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState<ReturnType<typeof evaluate> | null>(null);

  const q = test[i];
  // As alternativas são escritas com a certa primeiro; embaralha uma vez por pergunta.
  const opts = useMemo(() => shuffle(q.options ?? []), [q]);

  const answer = (correct: boolean | null) => {
    setAnswered(correct);
    setResults((r) => [...r, { q, correct }]);
  };

  const next = () => {
    const all = results;
    const blockEnds = i + 1 >= test.length || test[i + 1].level !== q.level;
    if (blockEnds) {
      const block = all.filter((r) => r.q.level === q.level && r.correct !== null);
      const score = block.length ? block.filter((r) => r.correct).length / block.length : 1;
      if (score < LEVEL_PASS || i + 1 >= test.length) {
        setFinished(evaluate(all, levels));
        return;
      }
    }
    setI(i + 1);
    setAnswered(undefined);
    setPicked(null);
  };

  if (finished) {
    const labels: Record<Skill, string> = { vocab: 'Vocabulário', grammar: 'Gramática', listening: 'Ouvir', speaking: 'Falar' };
    const weakest = (Object.entries(finished.skills) as [Skill, number][]).sort((a, b) => a[1] - b[1])[0][0];
    return (
      <div className="screen">
        <div className="logo">🎯</div>
        <h1>Seu ponto de partida: {LEVEL_INFO[finished.placed].name}</h1>
        <p className="muted">{LEVEL_INFO[finished.placed].desc}</p>
        <div className="skills">
          {(Object.keys(labels) as Skill[]).map((s) => (
            <div key={s} className="skill">
              <span>{labels[s]}</span>
              <div className="bar">
                <div style={{ width: `${Math.round(finished.skills[s] * 100)}%` }} />
              </div>
              <span className="muted">{Math.round(finished.skills[s] * 100)}%</span>
            </div>
          ))}
        </div>
        <p className="notice">
          Sua trilha vai reforçar <strong>{labels[weakest].toLowerCase()}</strong>: as lições terão mais exercícios desse tipo até você
          equilibrar. Níveis abaixo do seu ficam liberados para revisar quando quiser.
        </p>
        <button type="button" className="btn" onClick={() => onFinish(finished.placed, finished.skills)}>
          Ver minha trilha
        </button>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="progress">
        <div style={{ width: `${(i / test.length) * 100}%` }} />
      </div>
      <p className="muted small">
        Teste de nível · pergunta {i + 1} · não se preocupe em errar, isso só ajusta sua trilha
      </p>
      <div className="exercise" key={i}>
        <h2>{q.prompt}</h2>
        {q.type === 'speak' ? (
          <SpeakPanel text={q.audio!} tries={2} onDone={answer} />
        ) : (
          <>
            {q.audio && !q.hideText && <div className="word">{q.audio}</div>}
            {q.audio && <AudioButtons text={q.audio} rate={q.rate} autoPlay big />}
            <div className={`options ${opts.every((o) => o.length <= 2) ? 'emoji' : ''}`}>
              {opts.map((o) => (
                <button
                  key={o}
                  type="button"
                  disabled={answered !== undefined}
                  className={`option ${picked === o ? 'picked' : ''}`}
                  onClick={() => {
                    setPicked(o);
                    answer(o === q.answer);
                  }}
                >
                  {o}
                </button>
              ))}
            </div>
            <button type="button" className="link" disabled={answered !== undefined} onClick={() => answer(false)}>
              Não sei
            </button>
          </>
        )}
      </div>
      {answered !== undefined && (
        <div className="footer neutral">
          <button type="button" className="btn" onClick={next}>
            Continuar
          </button>
        </div>
      )}
    </div>
  );
}
