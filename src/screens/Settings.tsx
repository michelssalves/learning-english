import { useState } from 'react';
import type { Profile } from '../types';
import { canListen, canSpeak, speak } from '../lib/speech';
import { STATUS_TEXT, type Account } from './Onboarding';

interface Props {
  profile: Profile;
  slowAudio: boolean;
  onSlowAudio: (v: boolean) => void;
  onGoal: (xp: number) => void;
  onRetest: () => void;
  onSwitch: () => void;
  account: Account | null;
  onLogout: () => void;
  onDelete: () => void;
  onBack: () => void;
}

export function SettingsScreen(p: Props) {
  const [confirmDel, setConfirmDel] = useState(false);
  return (
    <div className="screen">
      <div className="lesson-top">
        <button type="button" className="icon-btn" onClick={p.onBack} aria-label="Voltar">
          ←
        </button>
        <h2>Configurações</h2>
      </div>

      <section className="card">
        <strong>Áudio</strong>
        <label className="toggle">
          <input type="checkbox" checked={p.slowAudio} onChange={(e) => p.onSlowAudio(e.target.checked)} />
          Falar mais devagar em tudo (bom para começar a treinar o ouvido)
        </label>
        <button type="button" className="btn ghost" onClick={() => speak('Hello! This is how I sound.')}>
          🔊 Testar voz
        </button>
        <p className="small muted">
          Voz: {canSpeak ? 'disponível' : 'indisponível neste navegador'} · Reconhecimento de fala:{' '}
          {canListen ? 'disponível' : 'indisponível — use o Chrome no PC ou Android'}
        </p>
      </section>

      {!p.profile.kids && (
        <section className="card">
          <strong>Meta diária</strong>
          <div className="row">
            {[30, 60, 120].map((xp) => (
              <button key={xp} type="button" className={`goal small ${p.profile.dailyGoal === xp ? 'on' : ''}`} onClick={() => p.onGoal(xp)}>
                {xp} XP
              </button>
            ))}
          </div>
        </section>
      )}

      {p.account && (
        <section className="card stack">
          <strong>Conta</strong>
          {p.account.email ? (
            <>
              <p className="small">
                Conectado como <strong>{p.account.email}</strong>
                <br />
                <span className="muted">{STATUS_TEXT[p.account.status]}</span>
              </p>
              <button type="button" className="btn ghost" onClick={p.onLogout}>
                Sair da conta
              </button>
              <p className="small muted">Ao sair, os perfis somem deste aparelho mas continuam salvos na conta.</p>
            </>
          ) : (
            <>
              <p className="small muted">Sem conta: o progresso fica só neste aparelho e se perde se o navegador for limpo.</p>
              <button type="button" className="btn" onClick={p.account.onLogin}>
                ☁️ Entrar ou criar conta
              </button>
            </>
          )}
        </section>
      )}

      <section className="card stack">
        <button type="button" className="btn ghost" onClick={p.onRetest}>
          🎯 Refazer teste de nível
        </button>
        <button type="button" className="btn ghost" onClick={p.onSwitch}>
          👥 Trocar de perfil
        </button>
        {confirmDel ? (
          <div className="row">
            <span className="small">Apagar {p.profile.name} e todo o progresso?</span>
            <button type="button" className="btn danger" onClick={p.onDelete}>
              Apagar
            </button>
            <button type="button" className="btn ghost" onClick={() => setConfirmDel(false)}>
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" className="link danger" onClick={() => setConfirmDel(true)}>
            Apagar este perfil
          </button>
        )}
      </section>
    </div>
  );
}
