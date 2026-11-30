import { useState } from 'react';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../lib/firebase';

type Mode = 'login' | 'signup' | 'reset';

const ERRORS: Record<string, string> = {
  'auth/invalid-email': 'E-mail inválido.',
  'auth/invalid-credential': 'E-mail ou senha incorretos.',
  'auth/wrong-password': 'E-mail ou senha incorretos.',
  'auth/user-not-found': 'Não existe conta com esse e-mail.',
  'auth/email-already-in-use': 'Já existe conta com esse e-mail. Use "Entrar".',
  'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
  'auth/too-many-requests': 'Muitas tentativas. Espere alguns minutos e tente de novo.',
  'auth/network-request-failed': 'Sem conexão com a internet.',
  'auth/popup-closed-by-user': 'A janela do Google foi fechada antes de terminar.',
  'auth/unauthorized-domain': 'Este endereço ainda não foi autorizado no Firebase (Authentication → Settings → Authorized domains).',
};

const message = (e: unknown) => {
  const code = (e as { code?: string })?.code ?? '';
  return ERRORS[code] ?? `Não deu certo (${code || 'erro desconhecido'}). Tente de novo.`;
};

/** Com onGuest é a tela de entrada do app (sem voltar, com "continuar sem conta"). */
export function AuthScreen({ onBack, onGuest }: { onBack?: () => void; onGuest?: () => void }) {
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError('');
    setInfo('');
    try {
      await fn();
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  };

  const google = () =>
    run(async () => {
      const provider = new GoogleAuthProvider();
      try {
        await signInWithPopup(auth!, provider);
      } catch (e) {
        // Navegador que bloqueia pop-up: cai para o fluxo de redirecionamento.
        const code = (e as { code?: string })?.code;
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
          await signInWithRedirect(auth!, provider);
        } else throw e;
      }
    });

  const submit = () =>
    run(async () => {
      if (mode === 'reset') {
        await sendPasswordResetEmail(auth!, email.trim());
        setInfo('Pronto! Veja seu e-mail (e a caixa de spam) para criar uma nova senha.');
        setMode('login');
      } else if (mode === 'signup') {
        const cred = await createUserWithEmailAndPassword(auth!, email.trim(), password);
        if (name.trim()) await updateProfile(cred.user, { displayName: name.trim() });
      } else {
        await signInWithEmailAndPassword(auth!, email.trim(), password);
      }
    });

  const valid = /\S+@\S+\.\S+/.test(email) && (mode === 'reset' || password.length >= 6);

  return (
    <div className="screen">
      {onGuest && mode === 'login' ? (
        <div className="center">
          <p className="balao">Hello! 👋</p>
          <h1>Bem-vindo!</h1>
        </div>
      ) : (
        <div className="lesson-top">
          {(onBack || onGuest) && (
            <button type="button" className="icon-btn" onClick={mode === 'login' ? onBack : () => setMode('login')} aria-label="Voltar">
              ←
            </button>
          )}
          <h2>{mode === 'signup' ? 'Criar conta' : mode === 'reset' ? 'Esqueci a senha' : 'Entrar'}</h2>
        </div>
      )}

      <p className="muted">Com uma conta seu progresso fica salvo e aparece no celular e no computador. O que você já fez neste aparelho vai junto.</p>

      {mode !== 'reset' && (
        <>
          <button type="button" className="btn google" disabled={busy} onClick={google}>
            <span aria-hidden="true">G</span> Continuar com o Google
          </button>
          <div className="divider">
            <span>ou com e-mail</span>
          </div>
        </>
      )}

      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid && !busy) submit();
        }}
      >
        {mode === 'signup' && (
          <label className="field">
            <span>Nome</span>
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
        )}
        <label className="field">
          <span>E-mail</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" />
        </label>
        {mode !== 'reset' && (
          <label className="field">
            <span>Senha</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              placeholder={mode === 'signup' ? 'Mínimo 6 caracteres' : undefined}
            />
          </label>
        )}

        {error && (
          <p className="notice error" role="alert">
            {error}
          </p>
        )}
        {info && <p className="notice">{info}</p>}

        <button type="submit" className="btn" disabled={!valid || busy}>
          {busy ? 'Aguarde…' : mode === 'signup' ? 'Criar conta' : mode === 'reset' ? 'Enviar e-mail' : 'Entrar'}
        </button>
      </form>

      <div className="stack">
        {mode === 'login' && (
          <>
            <button type="button" className="link" onClick={() => setMode('signup')}>
              Não tem conta? Criar conta
            </button>
            <button type="button" className="link" onClick={() => setMode('reset')}>
              Esqueci a senha
            </button>
          </>
        )}
        {mode !== 'login' && (
          <button type="button" className="link" onClick={() => setMode('login')}>
            Já tenho conta — entrar
          </button>
        )}
        {onGuest && mode === 'login' && (
          <button type="button" className="btn ghost" onClick={onGuest}>
            Continuar sem conta
          </button>
        )}
      </div>
    </div>
  );
}
