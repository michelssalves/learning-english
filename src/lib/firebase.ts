import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';

// Config pública do app web do Firebase (não é segredo: quem protege os dados são as regras do Firestore).
// Vem do .env.local; sem ela o app roda só com progresso local, sem a opção de conta.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const firebaseEnabled = !!(config.apiKey && config.authDomain && config.projectId && config.appId);

const app = firebaseEnabled ? initializeApp(config) : null;

export const auth = app ? getAuth(app) : null;

// Cache persistente: escritas feitas offline ficam na fila e sobem quando a rede voltar.
export const db = app
  ? initializeFirestore(app, {
      ignoreUndefinedProperties: true,
      localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    })
  : null;
