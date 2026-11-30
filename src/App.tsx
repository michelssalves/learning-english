import { useEffect, useState } from 'react';
import type { Exercise, Profile, Progress } from './types';
import { unitById } from './data/course';
import { buildLesson, buildReview } from './lib/lessons';
import { setSpeedFactor } from './lib/speech';
import { PASS, addXp, markReviewed, markWrong, newProgress, reviewDue, uid, useAppState, type AppState } from './lib/store';
import { firebaseEnabled } from './lib/firebase';
import { useCloudSync } from './lib/sync';
import { AuthScreen } from './screens/Auth';
import { HubScreen } from './screens/Hub';
import { OnboardingScreen, ProfilesScreen } from './screens/Onboarding';
import { PlacementScreen } from './screens/Placement';
import { HomeScreen } from './screens/Home';
import { LessonScreen, type LessonOutcome } from './screens/Lesson';
import { SettingsScreen } from './screens/Settings';

type Screen =
  | { name: 'welcome' }
  | { name: 'hub' }
  | { name: 'profiles' }
  | { name: 'onboarding' }
  | { name: 'placement' }
  | { name: 'home' }
  | { name: 'settings' }
  | { name: 'auth'; back: Screen }
  | { name: 'lesson'; unitId: string | null; title: string; exercises: Exercise[] };

export default function App() {
  const [state, setState] = useAppState();
  const profile = state.profiles.find((p) => p.id === state.activeId) ?? null;
  const progress = (profile && state.progress[profile.id]) || newProgress();
  // Quem já entrou com conta, escolheu seguir sem conta ou já tem perfis (versão antiga) vai direto ao menu.
  const [screen, setScreen] = useState<Screen>(() => (state.owner || state.guest || state.profiles.length ? { name: 'hub' } : { name: 'welcome' }));

  // Ponto de entrada do curso de inglês: perfil ativo, escolha de perfil ou cadastro do primeiro.
  const courseScreen = (s: AppState): Screen => {
    const p = s.profiles.find((x) => x.id === s.activeId);
    if (p) return p.level ? { name: 'home' } : { name: 'placement' };
    return s.profiles.length ? { name: 'profiles' } : { name: 'onboarding' };
  };
  // Depois de entrar, a nuvem pode trazer perfis que este aparelho não tinha.
  const cloud = useCloudSync(state, setState, (merged) =>
    setScreen((cur) => {
      if (cur.name === 'welcome') return { name: 'hub' };
      if (cur.name === 'auth') return cur.back.name === 'hub' ? cur.back : courseScreen(merged);
      if (cur.name === 'onboarding' || cur.name === 'profiles') return courseScreen(merged);
      return cur;
    }),
  );
  const openAuth = firebaseEnabled ? () => setScreen((cur) => ({ name: 'auth', back: cur })) : undefined;
  const account = { email: cloud.user ? (cloud.user.email ?? cloud.user.displayName ?? 'conta') : null, status: cloud.status, onLogin: openAuth };

  // Cada tela nova começa do topo (senão herda a rolagem da anterior).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  useEffect(() => setSpeedFactor(state.settings.slowAudio ? 0.8 : 1), [state.settings.slowAudio]);

  useEffect(() => {
    document.documentElement.classList.toggle('kids', !!profile?.kids);
  }, [profile?.kids]);

  const updateProfile = (patch: Partial<Profile>) =>
    setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === s.activeId ? { ...p, ...patch } : p)) }));

  const updateProgress = (fn: (p: Progress) => Progress) =>
    setState((s) => (s.activeId ? { ...s, progress: { ...s.progress, [s.activeId]: fn(s.progress[s.activeId] ?? newProgress()) } } : s));

  const finishLesson = (unitId: string | null, o: LessonOutcome) => {
    updateProgress((p) => {
      let np = addXp(p, o.xp, profile!.dailyGoal);
      for (const ph of o.wrong) np = markWrong(np, ph);
      if (unitId) {
        const prev = np.units[unitId] ?? { best: 0, done: false, attempts: 0 };
        np = {
          ...np,
          units: { ...np.units, [unitId]: { best: Math.max(prev.best, o.score), done: prev.done || o.score >= PASS, attempts: prev.attempts + 1 } },
        };
      } else {
        for (const ph of o.right) np = markReviewed(np, ph);
      }
      return np;
    });
    setScreen({ name: 'home' });
  };

  const logout = async () => {
    await cloud.logout();
    setScreen({ name: 'welcome' });
  };

  switch (screen.name) {
    case 'welcome':
      return (
        <AuthScreen
          onGuest={() => {
            setState((s) => ({ ...s, guest: true }));
            setScreen({ name: 'hub' });
          }}
        />
      );

    case 'hub':
      return (
        <HubScreen
          name={profile?.name ?? cloud.user?.displayName?.split(' ')[0] ?? null}
          account={account}
          onCourse={() => setScreen(courseScreen(state))}
          onLogout={logout}
        />
      );

    case 'profiles':
      return (
        <ProfilesScreen
          profiles={state.profiles}
          account={account}
          onPick={(id) => {
            setState((s) => ({ ...s, activeId: id }));
            const p = state.profiles.find((x) => x.id === id)!;
            setScreen(p.level ? { name: 'home' } : { name: 'placement' });
          }}
          onNew={() => setScreen({ name: 'onboarding' })}
          onMenu={() => setScreen({ name: 'hub' })}
        />
      );

    case 'onboarding':
      return (
        <OnboardingScreen
          onCancel={() => setScreen(state.profiles.length ? { name: 'profiles' } : { name: 'hub' })}
          onLogin={cloud.user ? undefined : openAuth}
          onCreate={(data, test) => {
            const p: Profile = { ...data, id: uid(), createdAt: new Date().toISOString() };
            setState((s) => ({ ...s, profiles: [...s.profiles, p], activeId: p.id, progress: { ...s.progress, [p.id]: newProgress() } }));
            setScreen(test ? { name: 'placement' } : { name: 'home' });
          }}
        />
      );

    case 'placement':
      return (
        <PlacementScreen
          profile={profile!}
          onFinish={(level, skills) => {
            updateProfile({ level, skills });
            setScreen({ name: 'home' });
          }}
        />
      );

    case 'settings':
      return (
        <SettingsScreen
          profile={profile!}
          slowAudio={state.settings.slowAudio}
          onSlowAudio={(v) => setState((s) => ({ ...s, settings: { ...s.settings, slowAudio: v } }))}
          onGoal={(xp) => updateProfile({ dailyGoal: xp })}
          onRetest={() => setScreen({ name: 'placement' })}
          onSwitch={() => setScreen({ name: 'profiles' })}
          account={firebaseEnabled ? account : null}
          onLogout={logout}
          onDelete={() => {
            setState((s) => {
              const progress = { ...s.progress };
              delete progress[s.activeId!];
              return { ...s, profiles: s.profiles.filter((p) => p.id !== s.activeId), activeId: null, progress, deleted: [...s.deleted, s.activeId!] };
            });
            setScreen(state.profiles.length > 1 ? { name: 'profiles' } : { name: 'hub' });
          }}
          onBack={() => setScreen({ name: 'home' })}
        />
      );

    case 'auth':
      return <AuthScreen onBack={() => setScreen(screen.back)} />;

    case 'lesson':
      return (
        <LessonScreen
          title={screen.title}
          exercises={screen.exercises}
          onExit={() => setScreen({ name: 'home' })}
          onFinish={(o) => finishLesson(screen.unitId, o)}
        />
      );

    case 'home':
      return (
        <HomeScreen
          profile={profile!}
          progress={progress}
          onSettings={() => setScreen({ name: 'settings' })}
          onMenu={() => setScreen({ name: 'hub' })}
          onTrack={(track) => updateProfile({ track })}
          onReview={() => setScreen({ name: 'lesson', unitId: null, title: '🔁 Revisão', exercises: buildReview(reviewDue(progress)) })}
          onLesson={(id) => {
            const unit = unitById(id)!;
            setScreen({ name: 'lesson', unitId: id, title: `${unit.icon} ${unit.title}`, exercises: buildLesson(unit, profile!) });
          }}
        />
      );
  }
}
