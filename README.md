# Learning English

App para aprender inglês com foco em **ouvir e falar**, com teste de nível, trilha personalizada,
revisão espaçada e modo criança. Roda no navegador (PC/celular) e instala no Android como app (PWA).

## Rodar

```bash
npm install
npm run dev       # desenvolvimento: http://localhost:5173
npm run build     # gera dist/
npm run preview   # serve o build: http://localhost:4173
```

> O microfone só funciona em **https** ou **localhost**. Para testar no celular pela rede local,
> publique com https (ver "Android" abaixo) — por IP sem https o navegador bloqueia o microfone.

## Como funciona

| Parte | Onde |
|---|---|
| Teste de nível (adulto: A1→C1; criança: Kids→A1). Avança bloco a bloco e para no primeiro nível abaixo de 60% | `src/data/placement.ts`, `src/screens/Placement.tsx` |
| Conteúdo: 28 unidades (Kids, A1, A2, B1, B2, C1), cada uma com frases e palavras | `src/data/course.ts` |
| Gerador de lições: quanto mais fraco em ouvir/falar no teste, mais exercícios desse tipo | `src/lib/lessons.ts` |
| Exercícios: ouvir e escolher, ditado, falar (reconhecimento de voz), montar frase, vocabulário, figura (kids) | `src/components/ExerciseView.tsx` |
| Voz: síntese e reconhecimento nativos do navegador, comparação palavra a palavra tolerante a contrações e números | `src/lib/speech.ts` |
| Disciplina: meta diária em XP, sequência de dias 🔥, revisão espaçada (Leitner) das frases erradas | `src/lib/store.ts` |
| Vários perfis no mesmo aparelho (ex.: você e uma criança); idade ≤ 12 ativa o modo criança | `src/screens/Onboarding.tsx` |

Progresso fica salvo no próprio aparelho (`localStorage`). Unidade é concluída com 70%; a próxima libera em seguida.

**Para acrescentar conteúdo**, basta adicionar uma unidade em `src/data/course.ts` — os exercícios são gerados
automaticamente a partir das frases e palavras.

## Conta e progresso na nuvem (Firebase)

A conta é **opcional**: sem login o progresso fica só no aparelho (`localStorage`). Ao entrar com Google ou
e-mail/senha, o progresso local sobe para a conta e passa a sincronizar entre aparelhos. Uma conta guarda
vários perfis (ex.: adulto + criança).

- `src/lib/firebase.ts` — inicialização; sem as variáveis `VITE_FIREBASE_*` o app esconde a opção de conta.
- `src/lib/sync.ts` — ao entrar, baixa `users/{uid}` do Firestore, **mescla** com o local (nota máxima por
  unidade, XP máximo por dia, revisão na caixa mais baixa, perfis apagados viram lápide em `deleted`) e salva
  cada mudança com 1,2 s de atraso. Ao sair, o aparelho fica limpo; os dados continuam na conta.
- `src/screens/Auth.tsx` — Google (pop-up, com fallback para redirect), entrar, criar conta, esqueci a senha.

### Configurar (uma vez)
1. Em https://console.firebase.google.com crie um projeto e, nele, um **app Web**.
2. **Authentication → Sign-in method:** ative **Google** e **E-mail/senha**.
3. **Authentication → Settings → Authorized domains:** adicione `learning-english.michelssalves.workers.dev`
   (`localhost` já vem liberado).
4. **Firestore Database:** crie o banco (modo produção) e cole as regras de `firestore.rules` na aba *Regras*.
5. Copie `.env.example` para `.env.local` e preencha com a config do app web. `npm run deploy` embute os
   valores no build (são públicos; quem protege os dados são as regras do Firestore).

## Navegadores

- **Chrome / Edge (PC e Android):** tudo funciona, inclusive o reconhecimento de fala.
- **Firefox / Safari:** voz funciona; reconhecimento de fala não — os exercícios de falar oferecem "Pular".

## Android

1. **PWA (recomendado agora):** publicado no Cloudflare Workers (Static Assets, mesma conta do
   `biblia-quiz`, Worker separado `learning-english`) com `npm run deploy` (build + `wrangler deploy`;
   precisa de `npx wrangler login` na primeira vez). URL: `https://learning-english.michelssalves.workers.dev/`.
   Abra no Chrome do Android → menu → **Instalar app**. Fica com ícone, abre em tela cheia e funciona offline.
2. **Play Store (depois):** empacotar com Capacitor (`@capacitor/android`). Atenção: dentro do WebView do
   Capacitor o reconhecimento de fala do navegador **não existe** — será preciso o plugin
   `@capacitor-community/speech-recognition` e adaptar `src/lib/speech.ts`.

## Próximos passos sugeridos

- Lembrete diário (notificação) para a meta.
- Mais conteúdo por nível e diálogos (ouvir uma conversa e responder).
- Sincronizar progresso entre aparelhos (hoje é local).
