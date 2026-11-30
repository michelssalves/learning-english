import { useState } from 'react';
import { bestCompare, canListen, listen } from '../lib/speech';
import { AudioButtons } from './Audio';

export const SPEAK_PASS = 0.7;

interface Props {
  text: string;
  pt?: string;
  tries?: number;
  /** true = acertou, false = esgotou as tentativas, null = pulou (sem microfone) */
  onDone: (result: boolean | null) => void;
}

export function SpeakPanel({ text, pt, tries = 3, onDone }: Props) {
  const [state, setState] = useState<'idle' | 'listening' | 'done'>('idle');
  const [used, setUsed] = useState(0);
  const [msg, setMsg] = useState('');
  const [said, setSaid] = useState('');
  const [marks, setMarks] = useState<{ word: string; ok: boolean }[] | null>(null);
  const [stopFn, setStopFn] = useState<(() => void) | null>(null);

  const record = async () => {
    setMsg('');
    setState('listening');
    const { result, stop } = listen();
    setStopFn(() => stop);
    try {
      const alts = await result;
      setStopFn(null);
      if (!alts.length) {
        setState('idle');
        setMsg('Não ouvi nada. Toque no microfone e fale perto do aparelho.');
        return;
      }
      const best = bestCompare(text, alts);
      setSaid(best.said);
      setMarks(best.marks);
      const n = used + 1;
      setUsed(n);
      if (best.score >= SPEAK_PASS) {
        setState('done');
        setMsg(best.score >= 0.95 ? 'Perfeito! 🎉' : 'Muito bom! ✅');
        onDone(true);
      } else if (n >= tries) {
        setState('done');
        setMsg('Vamos treinar essa de novo na revisão. 💪');
        onDone(false);
      } else {
        setState('idle');
        setMsg(`Quase! As palavras em vermelho não ficaram claras. Ouça de novo e tente (${n}/${tries}).`);
      }
    } catch (e) {
      setStopFn(null);
      setState('idle');
      const err = (e as Error).message;
      if (err === 'not-allowed' || err === 'service-not-allowed') setMsg('Permita o uso do microfone no navegador para praticar a fala.');
      else if (err === 'no-speech') setMsg('Não ouvi nada. Tente de novo.');
      else setMsg('Não consegui ouvir agora. Tente de novo.');
    }
  };

  return (
    <div className="speak-panel">
      <div className="target">
        {marks
          ? marks.map((m, i) => (
              <span key={i} className={m.ok ? 'ok' : 'bad'}>
                {m.word}{' '}
              </span>
            ))
          : text}
      </div>
      {pt && <div className="translation">{pt}</div>}
      <AudioButtons text={text} />
      {!canListen ? (
        <div className="notice">
          Este navegador não reconhece fala. Use o Chrome (no PC ou Android) para praticar a pronúncia.
          <button type="button" className="btn ghost" onClick={() => onDone(null)}>
            Pular
          </button>
        </div>
      ) : (
        state !== 'done' && (
          <button
            type="button"
            className={`mic ${state === 'listening' ? 'on' : ''}`}
            onClick={() => (state === 'listening' ? stopFn?.() : record())}
          >
            {state === 'listening' ? '⏹️ Ouvindo… toque para parar' : '🎤 Toque e fale'}
          </button>
        )
      )}
      {said && <div className="said">Entendi: “{said}”</div>}
      {msg && <div className="hint">{msg}</div>}
      {canListen && state === 'idle' && (
        <button type="button" className="link" onClick={() => onDone(used > 0 ? false : null)}>
          {used > 0 ? 'Pular esta' : 'Não posso falar agora'}
        </button>
      )}
    </div>
  );
}
