import { useState } from 'react';
import type { Exercise, Phrase } from '../types';
import { ExerciseView, type Answer } from '../components/ExerciseView';

export interface LessonOutcome {
  score: number;
  xp: number;
  wrong: Phrase[];
  right: Phrase[];
}

const XP_PER_HIT = 5;
const XP_FINISH = 10;

export function LessonScreen({ title, exercises, onExit, onFinish }: { title: string; exercises: Exercise[]; onExit: () => void; onFinish: (o: LessonOutcome) => void }) {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [wrong, setWrong] = useState<Phrase[]>([]);
  const [right, setRight] = useState<Phrase[]>([]);
  const [counted, setCounted] = useState(0);
  const [summary, setSummary] = useState<LessonOutcome | null>(null);

  const ex = exercises[i];

  const onAnswer = (a: Answer) => {
    setAnswer(a);
    if (a.correct === null) return;
    setCounted((c) => c + 1);
    if (a.correct) setRight((r) => [...r, ex.src]);
    else setWrong((w) => [...w, ex.src]);
  };

  const next = () => {
    if (i + 1 < exercises.length) {
      setI(i + 1);
      setAnswer(null);
      return;
    }
    const score = counted ? right.length / counted : 1;
    const outcome = { score, xp: right.length * XP_PER_HIT + XP_FINISH, wrong, right };
    setSummary(outcome);
  };

  if (summary) {
    const pct = Math.round(summary.score * 100);
    return (
      <div className="screen center">
        <div className="logo">{pct >= 70 ? '🏆' : '💪'}</div>
        <h1>{pct >= 70 ? 'Lição concluída!' : 'Boa tentativa!'}</h1>
        <p className="big-number">{pct}%</p>
        <p className="muted">+{summary.xp} XP</p>
        {pct < 70 && <p className="notice">Faça de novo para liberar a próxima unidade (precisa de 70%). Repetir é exatamente como se aprende a ouvir.</p>}
        {summary.wrong.length > 0 && (
          <div className="card left">
            <strong>Vai para a revisão:</strong>
            <ul>
              {summary.wrong.map((p) => (
                <li key={p.en}>
                  {p.en} <span className="muted">— {p.pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" className="btn" onClick={() => onFinish(summary)}>
          Continuar
        </button>
      </div>
    );
  }

  return (
    <div className="screen lesson">
      <div className="lesson-top">
        <button type="button" className="icon-btn" onClick={onExit} aria-label="Sair da lição">
          ✕
        </button>
        <div className="progress">
          <div style={{ width: `${(i / exercises.length) * 100}%` }} />
        </div>
      </div>
      <p className="muted small">{title}</p>
      <ExerciseView key={i} ex={ex} onAnswer={onAnswer} />
      {answer && (
        <div className={`footer ${answer.correct === null ? 'neutral' : answer.correct ? 'good' : 'bad'}`}>
          <div>
            <strong>{answer.correct === null ? 'Pulado' : answer.correct ? 'Correto!' : 'Ainda não'}</strong>
            {answer.correct === false && answer.expected && <div className="small">Resposta: {answer.expected}</div>}
          </div>
          <button type="button" className="btn" onClick={next} autoFocus>
            Continuar
          </button>
        </div>
      )}
    </div>
  );
}
