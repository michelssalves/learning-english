import { useState } from 'react';
import type { Profile } from '../types';
import type { SyncStatus } from '../lib/sync';

export interface Account {
  /** E-mail (ou nome) de quem está logado; null = usando sem conta. */
  email: string | null;
  status: SyncStatus;
  /** Ausente quando o Firebase não está configurado. */
  onLogin?: () => void;
}

export const STATUS_TEXT: Record<SyncStatus, string> = {
  off: '',
  loading: 'carregando…',
  saving: 'salvando…',
  synced: 'progresso salvo ☁️',
  error: 'sem conexão — salvo só neste aparelho por enquanto',
};

const GOALS = [
  { xp: 30, label: '5 min', desc: 'Leve — para não quebrar a sequência' },
  { xp: 60, label: '10 min', desc: 'Recomendado — constância vence intensidade' },
  { xp: 120, label: '20 min', desc: 'Puxado — para quem tem pressa' },
];

export function ProfilesScreen({
  profiles,
  account,
  onPick,
  onNew,
  onMenu,
}: {
  profiles: Profile[];
  account: Account;
  onPick: (id: string) => void;
  onNew: () => void;
  onMenu: () => void;
}) {
  return (
    <div className="screen center">
      <button type="button" className="link back-menu" onClick={onMenu}>
        ← Menu
      </button>
      <div className="logo">🗣️</div>
      <h1>Learning English</h1>
      <p className="muted">Quem vai estudar agora?</p>
      <div className="profiles">
        {profiles.map((p) => (
          <button key={p.id} type="button" className="profile-card" onClick={() => onPick(p.id)}>
            <span className="avatar">{p.kids ? '🧒' : '🧑'}</span>
            <span>{p.name}</span>
            <small className="muted">{p.level ?? 'sem nível'}</small>
          </button>
        ))}
        <button type="button" className="profile-card add" onClick={onNew}>
          <span className="avatar">＋</span>
          <span>Novo perfil</span>
        </button>
      </div>
      {account.email ? (
        <p className="small muted">
          {account.email} · {STATUS_TEXT[account.status]}
        </p>
      ) : (
        account.onLogin && (
          <div className="notice account-banner">
            <span>Seu progresso está salvo só neste aparelho. Entre para não perder e continuar no celular ou no PC.</span>
            <button type="button" className="btn ghost" onClick={account.onLogin}>
              ☁️ Entrar ou criar conta
            </button>
          </div>
        )
      )}
    </div>
  );
}

export function OnboardingScreen({
  onCreate,
  onCancel,
  onLogin,
}: {
  onCreate: (p: Omit<Profile, 'id' | 'createdAt'>, test: boolean) => void;
  onCancel: () => void;
  onLogin?: () => void;
}) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState(60);
  const nAge = Number(age);
  const valid = name.trim() && nAge >= 3 && nAge <= 120;
  const kids = nAge > 0 && nAge <= 12;

  const create = (test: boolean) =>
    onCreate(
      {
        name: name.trim(),
        age: nAge,
        kids,
        level: test ? null : kids ? 'kids' : 'A1',
        skills: { vocab: 0.5, grammar: 0.5, listening: 0.5, speaking: 0.5 },
        dailyGoal: kids ? 30 : goal,
      },
      test,
    );

  return (
    <div className="screen">
      <h1>Vamos começar 👋</h1>
      {onLogin && (
        <button type="button" className="btn google" onClick={onLogin}>
          ☁️ Já tenho conta / quero salvar meu progresso
        </button>
      )}
      <label className="field">
        <span>Seu nome</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Felipe" autoFocus />
      </label>
      <label className="field">
        <span>Idade</span>
        <input value={age} onChange={(e) => setAge(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="Ex.: 33" />
      </label>
      {kids && <p className="notice">🧒 Modo criança: telas maiores, figuras e áudio em tudo, lições curtas.</p>}
      {!kids && (
        <>
          <h3>Meta diária</h3>
          <p className="muted">O segredo para quem tem dificuldade com disciplina: pouco, todo dia.</p>
          <div className="goals">
            {GOALS.map((g) => (
              <button key={g.xp} type="button" className={`goal ${goal === g.xp ? 'on' : ''}`} onClick={() => setGoal(g.xp)}>
                <strong>{g.label}</strong>
                <small>{g.desc}</small>
              </button>
            ))}
          </div>
        </>
      )}
      <div className="stack">
        <button type="button" className="btn" disabled={!valid} onClick={() => create(true)}>
          Fazer o teste de nível (5 min)
        </button>
        <button type="button" className="btn ghost" disabled={!valid} onClick={() => create(false)}>
          Começar do básico
        </button>
        <button type="button" className="link" onClick={onCancel}>
          Voltar
        </button>
      </div>
    </div>
  );
}
