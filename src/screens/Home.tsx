import type { Profile, Progress, Track } from '../types';
import { LEVELS, LEVEL_INFO } from '../types';
import { unitsOf } from '../data/course';
import { currentStreak, isUnlocked, nextUnit, reviewDue, today } from '../lib/store';

interface Props {
  profile: Profile;
  progress: Progress;
  onLesson: (unitId: string) => void;
  onReview: () => void;
  onSettings: () => void;
  onMenu: () => void;
  onTrack: (t: Track) => void;
}

export function HomeScreen({ profile, progress, onLesson, onReview, onSettings, onMenu, onTrack }: Props) {
  const track = profile.track ?? 'general';
  const xpToday = progress.xpByDay[today()] ?? 0;
  const goalPct = Math.min(100, Math.round((xpToday / profile.dailyGoal) * 100));
  const streak = currentStreak(progress);
  const due = reviewDue(progress).length;
  const next = nextUnit(profile, progress, track);
  const placedIdx = LEVELS.indexOf(profile.level ?? 'A1');
  // Criança vê kids, A1 e A2; adulto não vê kids (a menos que tenha sido nivelado lá).
  const visibleLevels = profile.kids ? LEVELS.slice(0, 3) : LEVELS.filter((l) => l !== 'kids' || placedIdx === 0);

  return (
    <div className="screen home">
      <header className="topbar">
        <button type="button" className="icon-btn" onClick={onMenu} aria-label="Menu principal">
          ←
        </button>
        <div className="grow">
          <div className="hello">Oi, {profile.name}!</div>
          <div className="muted small">{LEVEL_INFO[profile.level ?? 'A1'].name}</div>
        </div>
        <div className="stats">
          <span className={`streak ${streak ? 'on' : ''}`} title="Dias seguidos batendo a meta">
            🔥 {streak}
          </span>
          <button type="button" className="icon-btn" onClick={onSettings} aria-label="Configurações">
            ⚙️
          </button>
        </div>
      </header>

      <div className="tabs" role="tablist" aria-label="Trilha">
        {(
          [
            ['general', '🌎 Geral'],
            ['bible', '📖 Bíblico'],
          ] as const
        ).map(([t, label]) => (
          <button key={t} type="button" role="tab" aria-selected={track === t} className={`tab ${track === t ? 'on' : ''}`} onClick={() => onTrack(t)}>
            {label}
          </button>
        ))}
      </div>

      <section className="card goal-card">
        <div className="row between">
          <strong>Meta de hoje</strong>
          <span className="muted small">
            {xpToday}/{profile.dailyGoal} XP
          </span>
        </div>
        <div className="bar">
          <div style={{ width: `${goalPct}%` }} />
        </div>
        {goalPct >= 100 ? (
          <p className="small">✅ Meta batida! Sua sequência está garantida hoje.</p>
        ) : (
          <p className="small muted">{streak ? `Não deixe a sequência de ${streak} dia(s) cair!` : 'Bata a meta hoje para começar uma sequência.'}</p>
        )}
        <button type="button" className="btn" onClick={() => onLesson(next.id)}>
          ▶ Continuar: {next.icon} {next.title}
        </button>
        {due > 0 && (
          <button type="button" className="btn ghost" onClick={onReview}>
            🔁 Revisar {due} {due === 1 ? 'frase' : 'frases'} que você errou
          </button>
        )}
      </section>

      {visibleLevels.filter((level) => unitsOf(level, track).length > 0).map((level) => (
        <section key={level} className="level">
          <h3>{LEVEL_INFO[level].name}</h3>
          <div className="path">
            {unitsOf(level, track).map((u, idx) => {
              const up = progress.units[u.id];
              const open = isUnlocked(profile, progress, u.id);
              return (
                <button
                  key={u.id}
                  type="button"
                  disabled={!open}
                  className={`node ${up?.done ? 'done' : ''} ${u.id === next.id ? 'current' : ''} ${idx % 2 ? 'right' : 'left'}`}
                  onClick={() => onLesson(u.id)}
                >
                  <span className="node-icon">{open ? u.icon : '🔒'}</span>
                  <span className="node-title">{u.title}</span>
                  {up?.done && <span className="node-score">{Math.round(up.best * 100)}%</span>}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
