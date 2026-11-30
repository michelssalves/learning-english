import { useState } from 'react';
import type { Exercise } from '../types';
import { compare, speak } from '../lib/speech';
import { AudioButtons } from './Audio';
import { SpeakPanel } from './SpeakPanel';

export interface Answer {
  /** null = exercício pulado (não conta como erro) */
  correct: boolean | null;
  expected?: string;
}

const DICTATION_PASS = 0.85;

export function ExerciseView({ ex, onAnswer }: { ex: Exercise; onAnswer: (a: Answer) => void }) {
  switch (ex.kind) {
    case 'listenChoose':
      return (
        <Choice
          title="Ouça e escolha a tradução"
          audio={ex.src.en}
          options={ex.options}
          answer={ex.answer}
          onAnswer={(ok) => onAnswer({ correct: ok, expected: `${ex.src.en} — ${ex.src.pt}` })}
        />
      );
    case 'vocab':
      return (
        <Choice
          title="O que significa?"
          word={`${ex.emoji ? ex.emoji + ' ' : ''}${ex.src.en}`}
          audio={ex.src.en}
          options={ex.options}
          answer={ex.answer}
          onAnswer={(ok) => onAnswer({ correct: ok, expected: `${ex.src.en} = ${ex.src.pt}` })}
        />
      );
    case 'pickEmoji':
      return (
        <Choice
          title="Ouça e toque na figura!"
          audio={ex.src.en}
          options={ex.options}
          answer={ex.answer}
          emoji
          onAnswer={(ok) => onAnswer({ correct: ok, expected: `${ex.answer} ${ex.src.en} = ${ex.src.pt}` })}
        />
      );
    case 'dictation':
      return <Dictation text={ex.src.en} pt={ex.src.pt} onAnswer={onAnswer} />;
    case 'speak':
      return (
        <div className="exercise">
          <h2>Fale em inglês</h2>
          <SpeakPanel text={ex.src.en} pt={ex.src.pt} onDone={(r) => onAnswer({ correct: r, expected: ex.src.en })} />
        </div>
      );
    case 'build':
      return <Build text={ex.src.en} pt={ex.src.pt} tiles={ex.tiles} onAnswer={onAnswer} />;
  }
}

function Choice(props: {
  title: string;
  word?: string;
  audio: string;
  options: string[];
  answer: string;
  emoji?: boolean;
  onAnswer: (ok: boolean) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const pick = (o: string) => {
    if (picked) return;
    setPicked(o);
    props.onAnswer(o === props.answer);
  };
  return (
    <div className="exercise">
      <h2>{props.title}</h2>
      {props.word && <div className="word">{props.word}</div>}
      <AudioButtons text={props.audio} autoPlay big={!props.word} />
      <div className={`options ${props.emoji ? 'emoji' : ''}`}>
        {props.options.map((o) => (
          <button
            key={o}
            type="button"
            className={`option ${picked && o === props.answer ? 'right' : ''} ${picked === o && o !== props.answer ? 'wrong' : ''}`}
            onClick={() => pick(o)}
            disabled={!!picked}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function Dictation({ text, pt, onAnswer }: { text: string; pt: string; onAnswer: (a: Answer) => void }) {
  const [value, setValue] = useState('');
  const [hint, setHint] = useState(false);
  const [marks, setMarks] = useState<{ word: string; ok: boolean }[] | null>(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (marks || !value.trim()) return;
    const r = compare(text, value);
    setMarks(r.marks);
    onAnswer({ correct: r.score >= DICTATION_PASS, expected: `${text} — ${pt}` });
  };

  return (
    <form className="exercise" onSubmit={check}>
      <h2>Escreva o que você ouviu</h2>
      <AudioButtons text={text} autoPlay big />
      {hint && !marks && <div className="translation">Dica: {pt}</div>}
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Digite em inglês…"
        rows={2}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        disabled={!!marks}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) check(e);
        }}
      />
      {marks && (
        <div className="target small">
          {marks.map((m, i) => (
            <span key={i} className={m.ok ? 'ok' : 'bad'}>
              {m.word}{' '}
            </span>
          ))}
        </div>
      )}
      {!marks && (
        <div className="row">
          {!hint && (
            <button type="button" className="btn ghost" onClick={() => setHint(true)}>
              Mostrar dica
            </button>
          )}
          <button type="submit" className="btn" disabled={!value.trim()}>
            Verificar
          </button>
        </div>
      )}
    </form>
  );
}

function Build({ text, pt, tiles, onAnswer }: { text: string; pt: string; tiles: string[]; onAnswer: (a: Answer) => void }) {
  const [chosen, setChosen] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const sentence = chosen.map((i) => tiles[i]).join(' ');

  const check = () => {
    setDone(true);
    speak(text);
    onAnswer({ correct: compare(text, sentence).score === 1, expected: text });
  };

  return (
    <div className="exercise">
      <h2>Monte a frase em inglês</h2>
      <div className="translation big">{pt}</div>
      <div className="built">
        {chosen.length === 0 && <span className="placeholder">Toque nas palavras abaixo</span>}
        {chosen.map((i) => (
          <button key={i} type="button" className="tile" disabled={done} onClick={() => setChosen(chosen.filter((x) => x !== i))}>
            {tiles[i]}
          </button>
        ))}
      </div>
      <div className="tiles">
        {tiles.map((t, i) => (
          <button key={i} type="button" className="tile" disabled={done || chosen.includes(i)} onClick={() => setChosen([...chosen, i])}>
            {t}
          </button>
        ))}
      </div>
      {!done && (
        <button type="button" className="btn" disabled={chosen.length !== tiles.length} onClick={check}>
          Verificar
        </button>
      )}
    </div>
  );
}
