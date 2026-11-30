import { useEffect, useState } from 'react';
import { speak } from '../lib/speech';

/** Botões de ouvir (normal e devagar). Com autoPlay, toca assim que aparece. */
export function AudioButtons({ text, rate = 0.95, autoPlay = false, big = false }: { text: string; rate?: number; autoPlay?: boolean; big?: boolean }) {
  const [playing, setPlaying] = useState(false);

  const play = async (r: number) => {
    setPlaying(true);
    await speak(text, r);
    setPlaying(false);
  };

  useEffect(() => {
    if (autoPlay) {
      const t = setTimeout(() => play(rate), 250);
      return () => clearTimeout(t);
    }
  }, [text]);

  return (
    <div className={`audio-buttons ${big ? 'big' : ''}`}>
      <button type="button" className={`audio-btn ${playing ? 'playing' : ''}`} onClick={() => play(rate)} aria-label="Ouvir">
        🔊
      </button>
      <button type="button" className="audio-btn slow" onClick={() => play(0.6)} aria-label="Ouvir devagar">
        🐢
      </button>
    </div>
  );
}
