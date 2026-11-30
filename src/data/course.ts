import type { Level, Phrase, Track, Unit, Word } from '../types';
import { BIBLE } from './bible';

// Helpers compactos para escrever o conteúdo: [inglês, português] e [inglês, português, emoji].
const p = (list: [string, string][]): Phrase[] => list.map(([en, pt]) => ({ en, pt }));
const w = (list: [string, string, string?][]): Word[] => list.map(([en, pt, emoji]) => ({ en, pt, emoji }));

const GENERAL: Unit[] = [
  // ---------------------------------------------------------------- KIDS
  {
    id: 'k1', level: 'kids', title: 'Hello! e as cores', icon: '👋',
    words: w([['red', 'vermelho', '🔴'], ['blue', 'azul', '🔵'], ['green', 'verde', '🟢'], ['yellow', 'amarelo', '🟡'],
      ['orange', 'laranja', '🟠'], ['purple', 'roxo', '🟣'], ['black', 'preto', '⚫'], ['white', 'branco', '⚪']]),
    phrases: p([['Hello!', 'Olá!'], ['Good morning!', 'Bom dia!'], ["What's your name?", 'Qual é o seu nome?'],
      ['My name is Ana.', 'Meu nome é Ana.'], ['Goodbye!', 'Tchau!'], ['I like blue.', 'Eu gosto de azul.']]),
  },
  {
    id: 'k2', level: 'kids', title: 'Animais', icon: '🐶',
    words: w([['dog', 'cachorro', '🐶'], ['cat', 'gato', '🐱'], ['bird', 'pássaro', '🐦'], ['fish', 'peixe', '🐟'],
      ['horse', 'cavalo', '🐴'], ['cow', 'vaca', '🐮'], ['lion', 'leão', '🦁'], ['monkey', 'macaco', '🐵']]),
    phrases: p([['I have a dog.', 'Eu tenho um cachorro.'], ['The cat is black.', 'O gato é preto.'],
      ['Lions are big.', 'Leões são grandes.'], ['The bird can fly.', 'O pássaro sabe voar.'], ['I like monkeys.', 'Eu gosto de macacos.']]),
  },
  {
    id: 'k3', level: 'kids', title: 'Números', icon: '🔢',
    words: w([['one', 'um', '1️⃣'], ['two', 'dois', '2️⃣'], ['three', 'três', '3️⃣'], ['four', 'quatro', '4️⃣'], ['five', 'cinco', '5️⃣'],
      ['six', 'seis', '6️⃣'], ['seven', 'sete', '7️⃣'], ['eight', 'oito', '8️⃣'], ['nine', 'nove', '9️⃣'], ['ten', 'dez', '🔟']]),
    phrases: p([['I am seven years old.', 'Eu tenho sete anos.'], ['I have two hands.', 'Eu tenho duas mãos.'],
      ['Count to ten!', 'Conte até dez!'], ['How old are you?', 'Quantos anos você tem?']]),
  },
  {
    id: 'k4', level: 'kids', title: 'Família', icon: '👨‍👩‍👧',
    words: w([['mom', 'mãe', '👩'], ['dad', 'pai', '👨'], ['baby', 'bebê', '👶'], ['grandma', 'avó', '👵'],
      ['grandpa', 'avô', '👴'], ['sister', 'irmã', '👧'], ['brother', 'irmão', '👦']]),
    phrases: p([['This is my mom.', 'Esta é minha mãe.'], ['I love my family.', 'Eu amo minha família.'],
      ['My brother is tall.', 'Meu irmão é alto.'], ['Grandma makes cake.', 'A vovó faz bolo.']]),
  },
  {
    id: 'k5', level: 'kids', title: 'Comidas', icon: '🍎',
    words: w([['apple', 'maçã', '🍎'], ['banana', 'banana', '🍌'], ['grapes', 'uvas', '🍇'], ['milk', 'leite', '🥛'],
      ['bread', 'pão', '🍞'], ['cake', 'bolo', '🍰'], ['water', 'água', '💧'], ['egg', 'ovo', '🥚']]),
    phrases: p([['I am hungry.', 'Estou com fome.'], ['I want water, please.', 'Eu quero água, por favor.'],
      ['I like apples.', 'Eu gosto de maçãs.'], ['Thank you!', 'Obrigado!']]),
  },
  {
    id: 'k6', level: 'kids', title: 'Corpo e brinquedos', icon: '🧸',
    words: w([['eye', 'olho', '👁️'], ['ear', 'orelha', '👂'], ['nose', 'nariz', '👃'], ['hand', 'mão', '✋'],
      ['foot', 'pé', '🦶'], ['ball', 'bola', '⚽'], ['teddy bear', 'ursinho', '🧸'], ['car', 'carro', '🚗']]),
    phrases: p([['Touch your nose!', 'Toque no seu nariz!'], ["Let's play!", 'Vamos brincar!'],
      ['Where is my ball?', 'Cadê minha bola?'], ['Clap your hands!', 'Bata palmas!']]),
  },

  // ---------------------------------------------------------------- A1
  {
    id: 'a1-1', level: 'A1', title: 'Se apresentando', icon: '🙋',
    words: w([['name', 'nome'], ['job', 'emprego'], ['city', 'cidade'], ['country', 'país'], ['friend', 'amigo'], ['married', 'casado']]),
    phrases: p([['Nice to meet you.', 'Prazer em conhecer você.'], ['Where are you from?', 'De onde você é?'],
      ["I'm from Brazil.", 'Eu sou do Brasil.'], ['What do you do?', 'O que você faz (profissão)?'],
      ['I work in an office.', 'Eu trabalho em um escritório.'], ["I'm thirty-three years old.", 'Eu tenho trinta e três anos.'],
      ['Can you repeat that, please?', 'Pode repetir, por favor?'], ["I don't understand.", 'Eu não entendo.']]),
  },
  {
    id: 'a1-2', level: 'A1', title: 'Rotina', icon: '⏰',
    words: w([['always', 'sempre'], ['never', 'nunca'], ['usually', 'geralmente'], ['morning', 'manhã'], ['evening', 'noite'], ['weekend', 'fim de semana']]),
    phrases: p([["I wake up at six o'clock.", 'Eu acordo às seis horas.'], ['I have breakfast at home.', 'Eu tomo café da manhã em casa.'],
      ['I go to work by car.', 'Eu vou para o trabalho de carro.'], ['I usually have lunch at noon.', 'Eu geralmente almoço ao meio-dia.'],
      ['I get home at seven.', 'Eu chego em casa às sete.'], ['I go to bed late.', 'Eu vou dormir tarde.']]),
  },
  {
    id: 'a1-3', level: 'A1', title: 'Comida e restaurante', icon: '🍽️',
    words: w([['chicken', 'frango'], ['rice', 'arroz'], ['beans', 'feijão'], ['juice', 'suco'], ['spoon', 'colher'], ['glass', 'copo']]),
    phrases: p([['Can I see the menu, please?', 'Posso ver o cardápio, por favor?'], ["I'd like a coffee, please.", 'Eu gostaria de um café, por favor.'],
      ['How much is it?', 'Quanto custa?'], ['Can I have the check, please?', 'Pode trazer a conta, por favor?'],
      ["I'm allergic to peanuts.", 'Sou alérgico a amendoim.'], ['This is delicious!', 'Isto está delicioso!']]),
  },
  {
    id: 'a1-4', level: 'A1', title: 'Lugares e direções', icon: '🗺️',
    words: w([['street', 'rua'], ['corner', 'esquina'], ['near', 'perto'], ['far', 'longe'], ['left', 'esquerda'], ['right', 'direita']]),
    phrases: p([['Where is the bathroom?', 'Onde fica o banheiro?'], ['Turn left at the corner.', 'Vire à esquerda na esquina.'],
      ['Go straight ahead.', 'Siga em frente.'], ["It's next to the bank.", 'Fica ao lado do banco.'],
      ['Is it far from here?', 'É longe daqui?'], ['The pharmacy is on the right.', 'A farmácia fica à direita.']]),
  },
  {
    id: 'a1-5', level: 'A1', title: 'Compras', icon: '🛍️',
    words: w([['cheap', 'barato'], ['expensive', 'caro'], ['size', 'tamanho'], ['sale', 'liquidação'], ['cash', 'dinheiro vivo'], ['receipt', 'recibo']]),
    phrases: p([["I'm just looking, thanks.", 'Só estou olhando, obrigado.'], ['Do you have this in a bigger size?', 'Tem esse num tamanho maior?'],
      ['Can I try it on?', 'Posso provar?'], ["I'll take it.", 'Vou levar.'], ['Can I pay by card?', 'Posso pagar com cartão?'],
      ["It's too expensive.", 'Está caro demais.']]),
  },
  {
    id: 'a1-6', level: 'A1', title: 'Casa e família', icon: '🏠',
    words: w([['kitchen', 'cozinha'], ['bedroom', 'quarto'], ['bathroom', 'banheiro'], ['living room', 'sala de estar'], ['wife', 'esposa'], ['husband', 'marido']]),
    phrases: p([['I live with my wife.', 'Eu moro com minha esposa.'], ['My house has two bedrooms.', 'Minha casa tem dois quartos.'],
      ['My parents live near here.', 'Meus pais moram perto daqui.'], ['I have a daughter and a son.', 'Eu tenho uma filha e um filho.'],
      ['The kitchen is small.', 'A cozinha é pequena.'], ['We have dinner together.', 'Nós jantamos juntos.']]),
  },

  // ---------------------------------------------------------------- A2
  {
    id: 'a2-1', level: 'A2', title: 'Fim de semana passado', icon: '📅',
    words: w([['yesterday', 'ontem'], ['last', 'passado'], ['ago', 'atrás'], ['went', 'foi'], ['saw', 'viu'], ['bought', 'comprou']]),
    phrases: p([['What did you do last weekend?', 'O que você fez no fim de semana passado?'], ['I visited my parents.', 'Eu visitei meus pais.'],
      ['We watched a movie at home.', 'Nós assistimos a um filme em casa.'], ["I didn't go out on Saturday.", 'Eu não saí no sábado.'],
      ['It was really fun.', 'Foi muito divertido.'], ['I stayed in bed until ten.', 'Fiquei na cama até as dez.']]),
  },
  {
    id: 'a2-2', level: 'A2', title: 'Viagem e aeroporto', icon: '✈️',
    words: w([['flight', 'voo'], ['luggage', 'bagagem'], ['passport', 'passaporte'], ['boarding pass', 'cartão de embarque'], ['delayed', 'atrasado'], ['gate', 'portão']]),
    phrases: p([["I'd like a window seat, please.", 'Eu gostaria de um assento na janela, por favor.'], ['Where is gate twelve?', 'Onde fica o portão doze?'],
      ['My flight was delayed.', 'Meu voo atrasou.'], ['I have a reservation under Silva.', 'Tenho uma reserva no nome de Silva.'],
      ['How long does it take to get downtown?', 'Quanto tempo leva para chegar ao centro?'], ['I lost my luggage.', 'Perdi minha bagagem.']]),
  },
  {
    id: 'a2-3', level: 'A2', title: 'Saúde', icon: '🩺',
    words: w([['fever', 'febre'], ['cough', 'tosse'], ['pain', 'dor'], ['medicine', 'remédio'], ['sick', 'doente'], ['appointment', 'consulta']]),
    phrases: p([["I don't feel well.", 'Não estou me sentindo bem.'], ['I have a headache.', 'Estou com dor de cabeça.'],
      ['I need to see a doctor.', 'Preciso ir ao médico.'], ['How long have you had this pain?', 'Há quanto tempo você tem essa dor?'],
      ['Take this medicine twice a day.', 'Tome este remédio duas vezes por dia.'], ["I'm feeling better now.", 'Estou me sentindo melhor agora.']]),
  },
  {
    id: 'a2-4', level: 'A2', title: 'Trabalho', icon: '💼',
    words: w([['meeting', 'reunião'], ['deadline', 'prazo'], ['boss', 'chefe'], ['coworker', 'colega de trabalho'], ['salary', 'salário'], ['task', 'tarefa']]),
    phrases: p([["I'm in a meeting right now.", 'Estou em uma reunião agora.'], ['Could you send me the report?', 'Você poderia me enviar o relatório?'],
      ['The deadline is on Friday.', 'O prazo é na sexta-feira.'], ["I'll call you back later.", 'Eu te ligo de volta mais tarde.'],
      ['My boss is very busy today.', 'Meu chefe está muito ocupado hoje.'], ["Let's schedule a call for tomorrow.", 'Vamos marcar uma ligação para amanhã.']]),
  },
  {
    id: 'a2-5', level: 'A2', title: 'Planos', icon: '✨',
    words: w([['tomorrow', 'amanhã'], ['next week', 'semana que vem'], ['maybe', 'talvez'], ['soon', 'em breve'], ['plan', 'plano'], ['goal', 'meta']]),
    phrases: p([["I'm going to travel next month.", 'Vou viajar no mês que vem.'], ['What are you doing tonight?', 'O que você vai fazer hoje à noite?'],
      ['I think it will rain tomorrow.', 'Acho que vai chover amanhã.'], ["We're planning a party.", 'Estamos planejando uma festa.'],
      ['I want to learn English this year.', 'Quero aprender inglês este ano.'], ["Maybe I'll stay home.", 'Talvez eu fique em casa.']]),
  },

  // ---------------------------------------------------------------- B1
  {
    id: 'b1-1', level: 'B1', title: 'Contando histórias', icon: '📖',
    words: w([['suddenly', 'de repente'], ['meanwhile', 'enquanto isso'], ['eventually', 'por fim'], ['afterwards', 'depois'], ['used to', 'costumava'], ['at first', 'no começo']]),
    phrases: p([['When I was a kid, I used to play soccer every day.', 'Quando eu era criança, eu jogava futebol todo dia.'],
      ['I was driving home when it started to rain.', 'Eu estava dirigindo para casa quando começou a chover.'],
      ['Suddenly, the lights went out.', 'De repente, as luzes se apagaram.'],
      ['I had never seen anything like that before.', 'Eu nunca tinha visto nada parecido antes.'],
      ['In the end, everything turned out fine.', 'No fim, deu tudo certo.'],
      ["You won't believe what happened to me.", 'Você não vai acreditar no que aconteceu comigo.']]),
  },
  {
    id: 'b1-2', level: 'B1', title: 'Dando opinião', icon: '💬',
    words: w([['agree', 'concordar'], ['disagree', 'discordar'], ['actually', 'na verdade'], ['however', 'porém'], ['although', 'embora'], ['point', 'argumento']]),
    phrases: p([["In my opinion, it's a good idea.", 'Na minha opinião, é uma boa ideia.'], ['I agree with you up to a point.', 'Concordo com você até certo ponto.'],
      ["I'm not sure about that.", 'Não tenho certeza sobre isso.'], ['That makes sense.', 'Isso faz sentido.'],
      ['I see your point, but I disagree.', 'Entendo seu ponto, mas discordo.'], ['What do you think about it?', 'O que você acha disso?']]),
  },
  {
    id: 'b1-3', level: 'B1', title: 'Telefone e reuniões', icon: '📞',
    words: w([['share', 'compartilhar'], ['mute', 'mudo'], ['agenda', 'pauta'], ['follow up', 'dar seguimento'], ['attend', 'participar'], ['available', 'disponível']]),
    phrases: p([["Sorry, you're breaking up.", 'Desculpe, sua ligação está cortando.'], ['Could you speak a little slower?', 'Você poderia falar um pouco mais devagar?'],
      ['Let me check and get back to you.', 'Deixe-me verificar e te retorno.'], ['Can everyone see my screen?', 'Todos conseguem ver minha tela?'],
      ["Let's move on to the next topic.", 'Vamos para o próximo tópico.'], ["I'll send a summary after the meeting.", 'Vou mandar um resumo depois da reunião.']]),
  },
  {
    id: 'b1-4', level: 'B1', title: 'Problemas e reclamações', icon: '🛠️',
    words: w([['refund', 'reembolso'], ['broken', 'quebrado'], ['complaint', 'reclamação'], ['replace', 'substituir'], ['order', 'pedido'], ['fix', 'consertar']]),
    phrases: p([['There seems to be a problem with my order.', 'Parece haver um problema com meu pedido.'],
      ["The air conditioning isn't working.", 'O ar-condicionado não está funcionando.'],
      ["I've been waiting for over an hour.", 'Estou esperando há mais de uma hora.'], ["I'd like to speak to the manager.", 'Gostaria de falar com o gerente.'],
      ['Could you give me a refund?', 'Você poderia me dar um reembolso?'], ["I'm sorry for the inconvenience.", 'Desculpe pelo transtorno.']]),
  },
  {
    id: 'b1-5', level: 'B1', title: 'E se...?', icon: '🤔',
    words: w([['wish', 'desejar'], ['unless', 'a menos que'], ['otherwise', 'caso contrário'], ['in case', 'caso'], ['lottery', 'loteria'], ['instead', 'em vez disso']]),
    phrases: p([['If I won the lottery, I would travel the world.', 'Se eu ganhasse na loteria, viajaria o mundo.'],
      ["If it rains, we'll stay inside.", 'Se chover, vamos ficar dentro de casa.'], ['I wish I spoke English fluently.', 'Eu queria falar inglês fluentemente.'],
      ['What would you do in my place?', 'O que você faria no meu lugar?'], ["If I were you, I'd talk to him.", 'Se eu fosse você, falaria com ele.'],
      ["Unless you hurry, you'll miss the bus.", 'A menos que você se apresse, vai perder o ônibus.']]),
  },

  // ---------------------------------------------------------------- B2
  {
    id: 'b2-1', level: 'B2', title: 'Argumentando', icon: '🎯',
    words: w([['drawback', 'desvantagem'], ['benefit', 'benefício'], ['overlook', 'deixar passar'], ['nevertheless', 'mesmo assim'], ['whereas', 'ao passo que'], ['likely', 'provável']]),
    phrases: p([['On the one hand, it saves time; on the other hand, it costs more.', 'Por um lado, economiza tempo; por outro, custa mais.'],
      ["There's no doubt that technology has changed our lives.", 'Não há dúvida de que a tecnologia mudou nossas vidas.'],
      ["It's worth bearing in mind that not everyone agrees.", 'Vale ter em mente que nem todos concordam.'],
      ["That's a fair point, but it overlooks the cost.", 'É um argumento justo, mas ignora o custo.'],
      ['The main drawback is the lack of flexibility.', 'A principal desvantagem é a falta de flexibilidade.'],
      ["All things considered, I'd go for the second option.", 'Considerando tudo, eu escolheria a segunda opção.']]),
  },
  {
    id: 'b2-2', level: 'B2', title: 'Entrevista de emprego', icon: '🤝',
    words: w([['strength', 'ponto forte'], ['weakness', 'ponto fraco'], ['skill', 'habilidade'], ['achievement', 'conquista'], ['hire', 'contratar'], ['background', 'experiência']]),
    phrases: p([['Tell me a little about yourself.', 'Fale um pouco sobre você.'],
      ["I'm responsible for managing a team of five people.", 'Sou responsável por gerenciar uma equipe de cinco pessoas.'],
      ['One of my strengths is solving problems under pressure.', 'Um dos meus pontos fortes é resolver problemas sob pressão.'],
      ["I'm looking for new challenges.", 'Estou buscando novos desafios.'],
      ['Where do you see yourself in five years?', 'Onde você se vê daqui a cinco anos?'],
      ['I handled a difficult situation by staying calm.', 'Lidei com uma situação difícil mantendo a calma.']]),
  },
  {
    id: 'b2-3', level: 'B2', title: 'Phrasal verbs', icon: '🔗',
    words: w([['figure out', 'descobrir'], ['run out of', 'ficar sem'], ['give up', 'desistir'], ['look into', 'investigar'], ['call off', 'cancelar'], ['put off', 'adiar']]),
    phrases: p([['I need to figure out what went wrong.', 'Preciso descobrir o que deu errado.'], ['We ran out of coffee.', 'Acabou o café.'],
      ["Don't give up on your goals.", 'Não desista dos seus objetivos.'], ['Can you look into this issue?', 'Você pode investigar esse problema?'],
      ['They called off the meeting.', 'Eles cancelaram a reunião.'], ["Let's put it off until next week.", 'Vamos adiar para a semana que vem.']]),
  },
  {
    id: 'b2-4', level: 'B2', title: 'Notícias e sociedade', icon: '📰',
    words: w([['measure', 'medida'], ['rise', 'aumentar'], ['warn', 'alertar'], ['issue', 'questão'], ['support', 'apoiar'], ['outcome', 'resultado']]),
    phrases: p([['The government announced new measures yesterday.', 'O governo anunciou novas medidas ontem.'],
      ['Prices have risen sharply over the last year.', 'Os preços subiram muito no último ano.'],
      ['Experts warn that the situation could get worse.', 'Especialistas alertam que a situação pode piorar.'],
      ['The issue has sparked a heated debate.', 'O tema gerou um debate acalorado.'],
      ['It remains to be seen whether it will work.', 'Resta saber se vai funcionar.'],
      ['Most people seem to support the decision.', 'A maioria das pessoas parece apoiar a decisão.']]),
  },

  // ---------------------------------------------------------------- C1
  {
    id: 'c1-1', level: 'C1', title: 'Registro formal', icon: '🎩',
    words: w([['hence', 'portanto'], ['albeit', 'ainda que'], ['thereby', 'desse modo'], ['likewise', 'da mesma forma'], ['notwithstanding', 'não obstante'], ['whereby', 'pelo qual']]),
    phrases: p([['I was wondering whether you might be able to help me.', 'Eu queria saber se você poderia me ajudar.'],
      ["I'm afraid that won't be possible.", 'Receio que isso não será possível.'],
      ["Should you have any questions, please don't hesitate to contact me.", 'Caso tenha alguma dúvida, não hesite em me contatar.'],
      ['It goes without saying that quality comes first.', 'Nem é preciso dizer que a qualidade vem primeiro.'],
      ['Not only did he apologize, but he also offered to pay.', 'Ele não só pediu desculpas, como também se ofereceu para pagar.'],
      ["I'd rather you didn't mention it.", 'Eu preferiria que você não mencionasse isso.']]),
  },
  {
    id: 'c1-2', level: 'C1', title: 'Expressões idiomáticas', icon: '🧩',
    words: w([['bite the bullet', 'encarar algo difícil'], ['cut corners', 'fazer de qualquer jeito'], ['hit the nail on the head', 'acertar em cheio'],
      ['the last straw', 'a gota d\'água'], ['under the weather', 'indisposto'], ['a piece of cake', 'moleza']]),
    phrases: p([["Let's not beat around the bush.", 'Vamos parar de enrolar.'], ["It's a blessing in disguise.", 'Há males que vêm para bem.'],
      ["I'll have to take a rain check.", 'Vou ter que deixar para outra vez.'], ["She's on the fence about the offer.", 'Ela está em cima do muro sobre a oferta.'],
      ['That ship has sailed.', 'Essa oportunidade já passou.'], ["We're on the same page.", 'Estamos alinhados.']]),
  },
  {
    id: 'c1-3', level: 'C1', title: 'Apresentações e persuasão', icon: '🎤',
    words: w([['findings', 'resultados'], ['outline', 'resumir'], ['highlight', 'destacar'], ['address', 'abordar'], ['compelling', 'convincente'], ['takeaway', 'lição principal']]),
    phrases: p([['Let me walk you through the main findings.', 'Deixe-me apresentar os principais resultados.'],
      ["I'd like to draw your attention to this chart.", 'Gostaria de chamar sua atenção para este gráfico.'],
      ['This raises an important question.', 'Isso levanta uma questão importante.'],
      ['To put it simply, we need to act now.', 'Em termos simples, precisamos agir agora.'],
      ["I'll keep this brief, as I know time is tight.", 'Vou ser breve, pois sei que o tempo está curto.'],
      ["I'd be happy to take any questions.", 'Fico à disposição para perguntas.']]),
  },
];

export const COURSE: Unit[] = [...GENERAL, ...BIBLE];

export const trackOf = (u: Unit): Track => u.track ?? 'general';
/** Unidades de uma trilha, na ordem em que são liberadas. */
export const trackUnits = (track: Track) => COURSE.filter((u) => trackOf(u) === track);
export const unitsOf = (level: Level, track: Track = 'general') => trackUnits(track).filter((u) => u.level === level);
export const unitById = (id: string) => COURSE.find((u) => u.id === id);
