import { STATUS_TEXT, type Account } from './Onboarding';

// Os outros dois apps são projetos separados: o card só leva até eles, na mesma aba.
const BIBLE_QUIZ_URL = 'https://biblia-quiz.michelssalves.workers.dev/';
const MIND_MAP_URL = 'https://mapa-mental.gbxstrategy.com/login';

interface Props {
  name: string | null;
  account: Account;
  onCourse: () => void;
  onLogout: () => void;
}

export function HubScreen({ name, account, onCourse, onLogout }: Props) {
  return (
    <div className="screen">
      <header className="topbar">
        <div>
          <div className="hello">{name ? `Olá, ${name}!` : 'Olá!'}</div>
          <div className="muted small">{account.email ? `${account.email} · ${STATUS_TEXT[account.status]}` : 'Usando sem conta'}</div>
        </div>
      </header>

      <p className="balao">O que vamos fazer hoje?</p>

      <nav className="hub">
        <button type="button" className="hub-card" onClick={onCourse}>
          <span className="hub-icon">🗣️</span>
          <span className="hub-text">
            <strong>Curso de inglês</strong>
            <small className="muted">Trilha geral ou com enfoque bíblico; treino de ouvir e falar.</small>
          </span>
        </button>
        <a className="hub-card" href={BIBLE_QUIZ_URL}>
          <span className="hub-icon">💣</span>
          <span className="hub-text">
            <strong>Quiz Bíblico da Bomba</strong>
            <small className="muted">Perguntas bíblicas contra o relógio, em equipes.</small>
          </span>
        </a>
        <a className="hub-card" href={MIND_MAP_URL}>
          <span className="hub-icon">🧠</span>
          <span className="hub-text">
            <strong>Mapa mental</strong>
            <small className="muted">Abre o Mapa Mental (GBX Strategy).</small>
          </span>
        </a>
      </nav>

      <div className="stack">
        {account.email ? (
          <button type="button" className="link" onClick={onLogout}>
            Sair da conta
          </button>
        ) : (
          account.onLogin && (
            <button type="button" className="btn ghost" onClick={account.onLogin}>
              ☁️ Entrar para salvar o progresso
            </button>
          )
        )}
      </div>
    </div>
  );
}
