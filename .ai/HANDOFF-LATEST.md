# HANDOFF — Learning English (app pessoal: menu + curso de inglês)

> Última atualização: 2026-11-23 21:56 · Modelo de origem: Claude Opus 5.5 (Claude Code)
> Gatilho: G3 (pedido do usuário) · Sessão nº 2 (continuada após compactação)

## 0. LEIA ANTES DE QUALQUER COISA
1. Leia `C:\Users\f_dra\.claude\CLAUDE.md` (regras globais do usuário: idioma pt-BR, memória, handoff). As regras AdvPL/TLPP de lá **não se aplicam** a este projeto (é React/TS). Vale o princípio de preservar o encoding: aqui todos os arquivos são **UTF-8**.
2. Leia este arquivo inteiro e o `F:\Projetos\learning-english\README.md`.
3. Não existe `.ai/ENV.md`. O ambiente externo é o Cloudflare (deploy) e o Firebase (login/nuvem), descritos aqui.
4. NÃO refaça o que está em "Já concluído". NÃO mexa no que está em "Fora de escopo".
5. Versão anterior deste arquivo: `F:\Projetos\learning-english\.ai\handoffs\HANDOFF-2026-11-23-2156.md`.

## 1. Objetivo
O app começou como um curso de inglês para o próprio usuário. Perfil dele: 33 anos, sabe bastante vocabulário, mas tem dificuldade com **disciplina**, **ouvir** e **falar**.
Requisitos pedidos:
- funcionar na web, no celular e no Android (PWA);
- teste de nível que gera a trilha;
- modo criança;
- login opcional (Google ou e-mail) com o progresso salvo na nuvem;
- trilha de **inglês com enfoque bíblico**.

Hoje o app também é a **porta de entrada** dos projetos do usuário. A tela de login (com Google, e-mail ou sem conta) leva a um menu com três cards: o Curso de inglês, o Quiz Bíblico da Bomba e o Mapa Mental. A visão do usuário é ter um painel único com o curso, o jogo e um link para o Mapa Mental.

## 2. Estado atual
### Já concluído e validado
**No ar desde 2026-11-23 ~21:55**
- Endereço: https://learning-english.michelssalves.workers.dev
- Versão Cloudflare: `59af065a-c1c6-47b4-babe-0b9601b1714b`. O usuário autorizou com "pode publicar".
- Conferido por curl: o site serve `index-BUxCtXBs.js` e `index-CCtsQA47.css`, e o `sw.js` está com `learning-english-v5`.

Essa versão contém, nesta ordem de criação:
1. **Base (sessão 1)**
   - PWA React 18.3.1 + TS 5.6 + Vite 5.4.
   - Teste de nível adulto (20 questões, A1–C1) e kids (8 questões).
   - Trilha adaptativa e 6 tipos de exercício: ouvir, ditado, falar, montar frase, tradução, vocabulário.
   - Meta diária em XP, sequência de dias e revisão espaçada (Leitner).
   - Vários perfis por aparelho.
2. **Login opcional + nuvem (Firebase 13.2.0)**
   - Login com Google (popup, com redirect de reserva) e com e-mail/senha, incluindo "esqueci a senha".
   - Os dados ficam em `users/{uid}` no Firestore.
   - Mesclagem local × nuvem em `src/lib/sync.ts`. Foram 9 testes de mesclagem, todos passando.
   - **O usuário confirmou que o login com Google funciona em produção.**
3. **Tela de entrada e menu**
   - A entrada é o `AuthScreen` com `onGuest`: Google, e-mail ou "Continuar sem conta" (flag `guest`).
   - O `HubScreen` tem 3 cards: Curso (interno), **Quiz Bíblico da Bomba** (https://biblia-quiz.michelssalves.workers.dev/) e **Mapa mental** (https://mapa-mental.gbxstrategy.com/login). Os dois links abrem na mesma aba.
   - "←" no curso e "← Menu" nos perfis voltam ao menu. Cada tela nova começa rolada para o topo.
4. **Trilha bíblica**
   - `src/data/bible.ts` tem 17 unidades: kids 4, A1 4, A2 5, B1 4.
   - Conteúdo: igreja, oração, criação, Natal, Noé, Moisés, Davi, Jonas, Daniel, discípulos, Zaqueu, parábolas e versículos KJV/WEB (domínio público).
   - Abas "🌎 Geral | 📖 Bíblico" na tela do curso. O desbloqueio é sequencial e separado por trilha.
   - 11 testes passaram.
5. **Visual "cartoon" do projeto Zubartez**
   - Tokens copiados de `F:\Projetos\projeto-zubartez\assets\css\site.css`.
   - Cores: papel #fff7e8, tinta #1d2326, amarelo #ffd23f, verde #4caf50, vermelho #e63b4f, petróleo #2f7f86.
   - Fontes: Lilita One e Nunito, pelo Google Fonts.
   - Contorno de 3px e sombra dura; o botão "afunda" ao ser tocado. Fundo pontilhado (retícula). Balões de fala no menu e na entrada.
   - **O tema escuro foi removido.**

**Firebase (configurado por mim no console, conta do usuário)**
- Projeto `learning-english-4b2c6`, plano Spark, com Gemini e Analytics desligados.
- Auth: provedores E-mail/senha e Google. Domínio `learning-english.michelssalves.workers.dev` autorizado.
- Firestore Standard em `southamerica-east1`, com as regras de `firestore.rules` publicadas.
- A config pública fica em `.env.local`, que o git ignora (`*.local`).

**Memória:** `C:\Users\f_dra\.claude\projects\F--Projetos\memory\project-learning-english.md`.

### Em andamento
Nada a registrar. Tudo o que foi feito está publicado.

### Não validado (limitação real)
- **Fala com microfone real:** a automação só exercitou o caminho "pular".
- **Modo criança:** nunca foi percorrido no navegador.
- **Instalação PWA no Android:** não testada.
- **Sincronização PC ↔ celular:** não conferida pelo usuário com dois aparelhos.

### Bloqueado
Nada a registrar.

## 3. Arquivos tocados
| Caminho absoluto | O que é | Estado |
|---|---|---|
| F:\Projetos\learning-english\src\App.tsx | roteador por estado: welcome/hub/auth/profiles/onboarding/placement/home/settings/lesson | modificado |
| F:\Projetos\learning-english\src\screens\Hub.tsx | menu com 3 cards e as URLs dos outros projetos | criado |
| F:\Projetos\learning-english\src\screens\Auth.tsx | entrada/login (Google, e-mail, sem conta) | criado |
| F:\Projetos\learning-english\src\screens\Home.tsx | trilha com abas Geral/Bíblico, botão ← menu | modificado |
| F:\Projetos\learning-english\src\screens\Onboarding.tsx | perfis + cadastro; exporta `Account`, `STATUS_TEXT` | modificado |
| F:\Projetos\learning-english\src\screens\Settings.tsx | seção "Conta" (sair) | modificado |
| F:\Projetos\learning-english\src\lib\firebase.ts | init Firebase a partir de `VITE_FIREBASE_*`; null sem config | criado |
| F:\Projetos\learning-english\src\lib\sync.ts | `mergeState`, `useCloudSync` (debounce 1,2 s) | criado |
| F:\Projetos\learning-english\src\lib\store.ts | `AppState` (+`deleted`,`owner`,`guest`), desbloqueio por trilha | modificado |
| F:\Projetos\learning-english\src\lib\lessons.ts | distratores da mesma trilha e nível | modificado |
| F:\Projetos\learning-english\src\data\course.ts | `GENERAL` (28 unid.) + `COURSE`, `trackOf`, `trackUnits`, `unitsOf` | modificado |
| F:\Projetos\learning-english\src\data\bible.ts | 17 unidades bíblicas | criado |
| F:\Projetos\learning-english\src\types.ts | `Track`, `Unit.track?`, `Profile.track?` | modificado |
| F:\Projetos\learning-english\src\styles.css | tokens Zubartez; camada "cartoon" no FIM do arquivo | modificado |
| F:\Projetos\learning-english\index.html | Google Fonts, theme-color #fff7e8 | modificado |
| F:\Projetos\learning-english\public\sw.js | `CACHE = 'learning-english-v5'` | modificado |
| F:\Projetos\learning-english\public\manifest.webmanifest | cores bege | modificado |
| F:\Projetos\learning-english\public\icons\* | ícones índigo ANTIGOS | pendente refazer |
| F:\Projetos\learning-english\vite.config.ts | chunk `firebase` separado, `chunkSizeWarningLimit: 900` | modificado |
| F:\Projetos\learning-english\firestore.rules | só o dono lê/grava `users/{uid}` | criado (publicado no console) |
| F:\Projetos\learning-english\.env.local | config pública do Firebase | NÃO versionar, NÃO copiar para handoff |
| F:\Projetos\learning-english\wrangler.jsonc | Worker `learning-english` (assets) | não tocar |

## 4. Decisões técnicas tomadas (e o PORQUÊ)
**Plataforma**
- **PWA, e não React Native, Expo ou Capacitor.** O `webkitSpeechRecognition` funciona no Chrome do Android e não existe no WebView. Um código só serve web e Android.

**Conta e nuvem**
- **Firebase.** Foi escolha do usuário. A conta é opcional, e o progresso local sobe para a nuvem ao fazer login.
- **Vários perfis por conta.**
- **Mesclagem:**
  - por unidade, fica a maior nota, `done` vale se estiver feito em qualquer um dos dois lados, e fica o maior número de tentativas;
  - o XP de cada dia é o maior entre os dois lados;
  - a sequência vem do lado com a meta batida mais recente;
  - a revisão é a união dos itens, mantendo a caixa menor;
  - perfis excluídos viram "lápide" em `deleted[]`, para a nuvem não ressuscitá-los.
- **`owner`** guarda de quem são os dados locais, para que outra conta não herde perfis. **`guest`** é uma flag por aparelho.

**Menu e trilha bíblica**
- **"Jogo da bomba" = Quiz Bíblico da Bomba.** Foi interpretação minha, e o card é um só. O usuário não contestou, mas confirme se ele disser algo diferente.
- **A trilha bíblica é uma trilha separada, com os mesmos níveis e exercícios**, e não um curso à parte. O progresso de uma trilha não trava a outra.

**Visual**
- **Visual Zubartez sem tema escuro.** A identidade é de "papel impresso". O verde e o vermelho dos textos foram escurecidos porque os originais não davam contraste sobre o branco.

**Deploy e dependências**
- **O `CACHE` do `sw.js` sobe a cada mudança de comportamento.** Sem isso, o PWA instalado continua com a versão velha.
- **Versões de dependência fixadas exatas.**

## 5. ⚠️ Armadilhas descobertas (gotchas)
- **`useEffect(() => window.scrollTo(0,0))` deixou a TELA EM BRANCO.** A arrow function devolvia um valor e o React acusava "destroy is not a function". O efeito precisa de corpo com chaves. Está corrigido em `App.tsx`.
- **O `npm run deploy` é bloqueado pelo classificador do modo automático** quando não há "pode publicar" explícito do usuário. Peça antes.
- **Teste em Node com esbuild:**
  - o Firebase precisa ser marcado como `external`;
  - use `--define:import.meta.env={}`;
  - use `--banner:js="globalThis.window=globalThis;"`.
- **Microfone:** só funciona em https ou localhost. Pelo IP da rede local, não funciona.
- **`sw.js`:** só é registrado em produção, e no `vite preview` ele cacheia.
- **Teste de nível:** em `placement.ts` a alternativa certa vem escrita primeiro. O embaralhamento em `Placement.tsx` é obrigatório.
- **Revisão:** o botão "🔁 Revisar" só aparece a partir do dia seguinte ao erro. É o comportamento esperado.
- **`npm install`:** avisa que o postinstall do esbuild não rodou. O aviso é inofensivo.
- **Script Python com caminho Windows:** um `\a` dentro de string vira o caractere BEL. Use string raw (`r'...'`).

## 6. 🚫 Fora de escopo — NÃO MEXER
- **Commit ou push:** não fazer sem o usuário pedir. Até agora não há **nenhum commit**.
- **Deploy:** só com "pode publicar" explícito, e a autorização vale para cada deploy.
- **Jira:** não criar card. É projeto pessoal.
- **Plataforma:** não migrar para React Native, Expo ou Capacitor sem decisão do usuário.
- **Conta Google do usuário:** não fazer login nela para testar.
- **Credenciais:** nunca gravar senha nem token em memória ou em handoff. A config do Firebase fica só em `.env.local`.
- **Projetos vizinhos:** não tocar no `biblia-quiz` nem no `mapa-mental`. O menu só aponta para eles.

## 7. Próximos passos concretos (aguardando o usuário escolher)
1. **Ícones do app** (`public/icons/icon-192.png`, `icon-512.png`, `icon.svg`): refazer no estilo novo (bege/amarelo, contorno de tinta).
2. **Nome do app:** talvez renomear, já que virou um menu geral. O título hoje é "Learning English".
3. **Mais conteúdo bíblico** (José, Rute, Ester, Paulo) e um exercício de "ouvir uma história inteira".
4. **Testar o microfone e ajustar a nota de fala**, se preciso: `SPEAK_PASS` em `src/components/SpeakPanel.tsx`.
5. **Percorrer o modo criança:** perfil com idade ≤ 12, o `KIDS_TEST` e uma lição kids.
6. **Lembrete diário** (notificação) para a meta.

## 8. Comandos de validação
```bash
cd /f/Projetos/learning-english
npm install
npm run build          # "✓ built in ..." sem erro de tsc
npm run dev            # http://localhost:5173 (precisa do .env.local para o login)
curl -s https://learning-english.michelssalves.workers.dev/ | grep -o 'index-[A-Za-z0-9_]*\.js'      # esperado: index-BUxCtXBs.js
curl -s https://learning-english.michelssalves.workers.dev/sw.js | grep -o 'learning-english-v[0-9]*'  # esperado: v5
git status --short     # esperado: tudo untracked
```

## 9. Decisões pendentes do usuário
- Confirmar que o "jogo da bomba" é o Quiz Bíblico.
- Definir o nome do app agora que ele é um menu geral.
- Refazer ou não os ícones no estilo novo.
- Se quer o tema escuro de volta, numa versão "cartoon noturna".
- Se quer fazer o primeiro commit.

## 10. Histórico resumido das sessões
| Sessão | Data | Modelo | O que foi feito |
|---|---|---|---|
| 2 | 2026-11-23 | Claude Opus 5.5 | Firebase configurado no console; login Google/e-mail + nuvem (publicado, login Google ok); tela de entrada + menu (curso, quiz da bomba, mapa mental); trilha bíblica (17 unidades); visual Zubartez; tudo publicado (versão 59af065a) |
| 1 | 2026-11-22 | Claude Opus 5.5 | Projeto completo (PWA, teste de nível, trilha adaptativa, 6 exercícios, modo criança, metas/sequência/revisão), 3 bugs corrigidos, primeira publicação no Cloudflare |
