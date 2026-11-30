import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import type { Progress, ReviewItem, UnitProgress } from '../types';
import { auth, db } from './firebase';
import { empty, newProgress, type AppState } from './store';

/** Parte do estado que vai para a nuvem (activeId e owner são do aparelho). */
type CloudData = Pick<AppState, 'profiles' | 'progress' | 'settings' | 'deleted'>;

export type SyncStatus = 'off' | 'loading' | 'synced' | 'saving' | 'error';

const userDoc = (uid: string) => doc(db!, 'users', uid);

// ------------------------------------------------------------------ mesclagem

// Dois aparelhos podem estudar offline e sincronizar depois: em vez de "o último vence",
// cada campo é combinado de forma que nenhum avanço se perca.

function mergeUnits(a: Record<string, UnitProgress>, b: Record<string, UnitProgress>) {
  const out = { ...a };
  for (const [id, u] of Object.entries(b)) {
    const v = out[id];
    out[id] = v ? { best: Math.max(v.best, u.best), done: v.done || u.done, attempts: Math.max(v.attempts, u.attempts) } : u;
  }
  return out;
}

function mergeReview(a: ReviewItem[], b: ReviewItem[]) {
  const map = new Map(a.map((r) => [r.en, r]));
  for (const r of b) {
    const v = map.get(r.en);
    // Na dúvida fica a caixa mais baixa: revisar de novo é melhor que esquecer.
    if (!v || r.box < v.box || (r.box === v.box && r.due < v.due)) map.set(r.en, r);
  }
  return [...map.values()];
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const xpByDay = { ...a.xpByDay };
  for (const [d, xp] of Object.entries(b.xpByDay)) xpByDay[d] = Math.max(xpByDay[d] ?? 0, xp);
  const la = a.lastGoalDay ?? '';
  const lb = b.lastGoalDay ?? '';
  const streakFrom = la > lb ? a : lb > la ? b : a.streak >= b.streak ? a : b;
  return {
    units: mergeUnits(a.units, b.units),
    xpByDay,
    streak: streakFrom.streak,
    lastGoalDay: streakFrom.lastGoalDay,
    review: mergeReview(a.review, b.review),
  };
}

export function mergeState(local: AppState, remote: Partial<CloudData>): AppState {
  const deleted = [...new Set([...local.deleted, ...(remote.deleted ?? [])])];
  const gone = new Set(deleted);
  const profiles = [...local.profiles];
  for (const p of remote.profiles ?? []) {
    const i = profiles.findIndex((x) => x.id === p.id);
    // Perfil nos dois lados: vale o local (é o que a pessoa acabou de mexer neste aparelho),
    // exceto se só o outro aparelho já fez o teste de nível.
    if (i < 0) profiles.push(p);
    else if (!profiles[i].level && p.level) profiles[i] = p;
  }
  const progress: Record<string, Progress> = {};
  for (const p of profiles) {
    if (gone.has(p.id)) continue;
    const l = local.progress[p.id];
    const r = remote.progress?.[p.id];
    progress[p.id] = l && r ? mergeProgress(l, r) : (l ?? r ?? newProgress());
  }
  const alive = profiles.filter((p) => !gone.has(p.id));
  return {
    ...local,
    profiles: alive,
    progress,
    deleted,
    activeId: alive.some((p) => p.id === local.activeId) ? local.activeId : null,
  };
}

const toCloud = (s: AppState): CloudData => ({ profiles: s.profiles, progress: s.progress, settings: s.settings, deleted: s.deleted });

// ------------------------------------------------------------------ hook

/**
 * Liga o estado local à conta: ao entrar, baixa o que está na nuvem, mescla com o que há no aparelho
 * (inclusive o progresso feito sem conta) e passa a salvar cada mudança.
 */
export function useCloudSync(state: AppState, setState: Dispatch<SetStateAction<AppState>>, onLoaded: (s: AppState) => void) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<SyncStatus>(auth ? 'loading' : 'off');
  const ready = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;
  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, async (u) => {
      ready.current = false;
      setUser(u);
      if (!u) {
        setStatus('off');
        return;
      }
      setStatus('loading');
      try {
        const snap = await getDoc(userDoc(u.uid));
        const local = stateRef.current;
        // Dados locais de outra conta nunca se misturam com esta (o sair já limpa, isto é só garantia).
        const base = local.owner && local.owner !== u.uid ? empty : local;
        const merged = { ...mergeState(base, (snap.data() as Partial<CloudData>) ?? {}), owner: u.uid };
        setState(merged);
        await setDoc(userDoc(u.uid), toCloud(merged));
        ready.current = true;
        setStatus('synced');
        onLoadedRef.current(merged);
      } catch (e) {
        console.error('Falha ao sincronizar', e);
        setStatus('error');
      }
    });
  }, [setState]);

  // Salva com atraso curto para juntar várias mudanças de uma lição numa escrita só.
  useEffect(() => {
    if (!user || !ready.current) return;
    setStatus('saving');
    const t = setTimeout(() => {
      setDoc(userDoc(user.uid), toCloud(state))
        .then(() => setStatus('synced'))
        .catch((e) => {
          console.error('Falha ao salvar na nuvem', e);
          setStatus('error');
        });
    }, 1200);
    return () => clearTimeout(t);
  }, [state, user]);

  const logout = async () => {
    if (!auth) return;
    if (user && ready.current) await setDoc(userDoc(user.uid), toCloud(stateRef.current)).catch(() => undefined);
    await signOut(auth);
    // Os dados ficam na conta; o aparelho volta limpo para quem usar depois.
    setState(empty);
  };

  return { user, status, logout };
}
