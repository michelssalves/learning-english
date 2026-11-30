import type { Phrase, Unit, Word } from '../types';

// Trilha bíblica: as histórias são as mesmas do Quiz Bíblico da Bomba, recontadas em inglês simples
// e subindo de nível (presente → passado → narrativa). Versículos citados vêm de traduções em domínio
// público (KJV ou WEB), com a referência na tradução em português.
const p = (list: [string, string][]): Phrase[] => list.map(([en, pt]) => ({ en, pt }));
const w = (list: [string, string, string?][]): Word[] => list.map(([en, pt, emoji]) => ({ en, pt, emoji }));

export const BIBLE: Unit[] = [
  // ---------------------------------------------------------------- KIDS
  {
    id: 'bk1', track: 'bible', level: 'kids', title: 'Deus criou o mundo', icon: '🌍',
    words: w([['sun', 'sol', '☀️'], ['moon', 'lua', '🌙'], ['star', 'estrela', '⭐'], ['tree', 'árvore', '🌳'],
      ['sea', 'mar', '🌊'], ['flower', 'flor', '🌸'], ['bird', 'pássaro', '🐦'], ['fish', 'peixe', '🐟']]),
    phrases: p([['God made the world.', 'Deus fez o mundo.'], ['God made the sun and the moon.', 'Deus fez o sol e a lua.'],
      ['God made you and me.', 'Deus fez você e eu.'], ['God loves you.', 'Deus ama você.'], ['Thank you, God!', 'Obrigado, Deus!']]),
  },
  {
    id: 'bk2', track: 'bible', level: 'kids', title: 'A arca de Noé', icon: '🚢',
    words: w([['boat', 'barco', '🚢'], ['rain', 'chuva', '🌧️'], ['rainbow', 'arco-íris', '🌈'], ['dove', 'pomba', '🕊️'],
      ['elephant', 'elefante', '🐘'], ['giraffe', 'girafa', '🦒'], ['lion', 'leão', '🦁'], ['water', 'água', '💧']]),
    phrases: p([['Noah built a big boat.', 'Noé construiu um barco grande.'], ['The animals came two by two.', 'Os animais vieram de dois em dois.'],
      ['It rained and rained.', 'Choveu e choveu.'], ['The dove came back.', 'A pomba voltou.'], ['God sent a rainbow.', 'Deus mandou um arco-íris.']]),
  },
  {
    id: 'bk3', track: 'bible', level: 'kids', title: 'Davi e o gigante', icon: '🪨',
    words: w([['sheep', 'ovelha', '🐑'], ['stone', 'pedra', '🪨'], ['king', 'rei', '👑'], ['heart', 'coração', '❤️'],
      ['sword', 'espada', '🗡️'], ['music', 'música', '🎵'], ['strong', 'forte', '💪'], ['shield', 'escudo', '🛡️']]),
    phrases: p([['David was a little shepherd.', 'Davi era um pastorzinho.'], ['Goliath was a giant.', 'Golias era um gigante.'],
      ['David was not afraid.', 'Davi não teve medo.'], ['God helped David.', 'Deus ajudou Davi.'], ['Be brave!', 'Seja corajoso!']]),
  },
  {
    id: 'bk4', track: 'bible', level: 'kids', title: 'Jesus ama as crianças', icon: '🧒',
    words: w([['children', 'crianças', '🧒'], ['friend', 'amigo', '🤝'], ['pray', 'orar', '🙏'], ['love', 'amor', '❤️'],
      ['baby', 'bebê', '👶'], ['star', 'estrela', '⭐'], ['happy', 'feliz', '😊'], ['church', 'igreja', '⛪']]),
    phrases: p([['Jesus loves the children.', 'Jesus ama as crianças.'], ["Let's pray.", 'Vamos orar.'],
      ['Jesus is my friend.', 'Jesus é meu amigo.'], ['Thank you, Jesus!', 'Obrigado, Jesus!'], ['I love you, Jesus.', 'Eu te amo, Jesus.']]),
  },

  // ---------------------------------------------------------------- A1
  {
    id: 'ba1', track: 'bible', level: 'A1', title: 'Na igreja', icon: '⛪',
    words: w([['church', 'igreja'], ['service', 'culto'], ['hymn', 'hino'], ['Bible', 'Bíblia'], ['prayer', 'oração'], ['pastor', 'pastor']]),
    phrases: p([['I go to church on Sunday.', 'Eu vou à igreja no domingo.'], ['The service starts at seven.', 'O culto começa às sete.'],
      ['Welcome to our church!', 'Bem-vindo à nossa igreja!'], ["Let's sing together.", 'Vamos cantar juntos.'],
      ['Please open your Bible.', 'Por favor, abra sua Bíblia.'], ['Can I sit here?', 'Posso sentar aqui?'],
      ['See you next Sunday!', 'Até o próximo domingo!']]),
  },
  {
    id: 'ba2', track: 'bible', level: 'A1', title: 'Orando', icon: '🙏',
    words: w([['pray', 'orar'], ['thank', 'agradecer'], ['bless', 'abençoar'], ['forgive', 'perdoar'], ['heal', 'curar'], ['Lord', 'Senhor']]),
    phrases: p([["Let's pray.", 'Vamos orar.'], ['Thank you, Lord.', 'Obrigado, Senhor.'], ['Please bless my family.', 'Por favor, abençoe minha família.'],
      ['Can I pray for you?', 'Posso orar por você?'], ['I will pray for you.', 'Vou orar por você.'], ['God bless you!', 'Deus te abençoe!'],
      ["In Jesus' name, amen.", 'Em nome de Jesus, amém.']]),
  },
  {
    id: 'ba3', track: 'bible', level: 'A1', title: 'A criação', icon: '🌅',
    words: w([['heaven', 'céu'], ['earth', 'terra'], ['light', 'luz'], ['garden', 'jardim'], ['rest', 'descansar'], ['good', 'bom']]),
    phrases: p([['In the beginning, God created the heavens and the earth.', 'No princípio, Deus criou os céus e a terra. (Gênesis 1:1)'],
      ['Let there be light.', 'Haja luz. (Gênesis 1:3)'], ['God saw that it was good.', 'Deus viu que era bom.'],
      ['God created the world in six days.', 'Deus criou o mundo em seis dias.'], ['On the seventh day, God rested.', 'No sétimo dia, Deus descansou.'],
      ['Adam and Eve lived in a garden.', 'Adão e Eva moravam em um jardim.']]),
  },
  {
    id: 'ba4', track: 'bible', level: 'A1', title: 'O nascimento de Jesus', icon: '🌟',
    words: w([['born', 'nascido'], ['angel', 'anjo'], ['shepherd', 'pastor de ovelhas'], ['gift', 'presente'], ['wise men', 'magos'], ['manger', 'manjedoura']]),
    phrases: p([['Jesus was born in Bethlehem.', 'Jesus nasceu em Belém.'], ['His mother is Mary.', 'A mãe dele é Maria.'],
      ["Joseph is Mary's husband.", 'José é o marido de Maria.'], ['The baby is in a manger.', 'O bebê está numa manjedoura.'],
      ['There is a big star in the sky.', 'Há uma estrela grande no céu.'], ['The wise men bring gifts.', 'Os magos trazem presentes.']]),
  },

  // ---------------------------------------------------------------- A2 (histórias no passado)
  {
    id: 'bb1', track: 'bible', level: 'A2', title: 'Noé e o dilúvio', icon: '🌈',
    words: w([['ark', 'arca'], ['flood', 'dilúvio'], ['build', 'construir'], ['dove', 'pomba'], ['rainbow', 'arco-íris'], ['promise', 'promessa']]),
    phrases: p([['God asked Noah to build a big boat.', 'Deus pediu a Noé que construísse um grande barco.'],
      ['The animals went into the ark two by two.', 'Os animais entraram na arca de dois em dois.'],
      ['It rained for forty days and forty nights.', 'Choveu durante quarenta dias e quarenta noites.'],
      ['Noah sent out a dove.', 'Noé soltou uma pomba.'], ['The dove came back with a leaf.', 'A pomba voltou com uma folha.'],
      ["The rainbow is a sign of God's promise.", 'O arco-íris é um sinal da promessa de Deus.']]),
  },
  {
    id: 'bb2', track: 'bible', level: 'A2', title: 'Moisés e o Mar Vermelho', icon: '🌊',
    words: w([['slave', 'escravo'], ['bush', 'arbusto (sarça)'], ['staff', 'cajado'], ['desert', 'deserto'], ['law', 'lei'], ['mountain', 'monte']]),
    phrases: p([['The Israelites were slaves in Egypt.', 'Os israelitas eram escravos no Egito.'], ['Moses saw a burning bush.', 'Moisés viu uma sarça ardente.'],
      ['Let my people go!', 'Deixe o meu povo ir!'], ['God opened the Red Sea.', 'Deus abriu o Mar Vermelho.'],
      ['The people walked on dry ground.', 'O povo andou em terra seca.'], ['Moses received the Ten Commandments.', 'Moisés recebeu os Dez Mandamentos.']]),
  },
  {
    id: 'bb3', track: 'bible', level: 'A2', title: 'Davi e Golias', icon: '🪨',
    words: w([['giant', 'gigante'], ['shepherd', 'pastor de ovelhas'], ['sling', 'funda'], ['stone', 'pedra'], ['army', 'exército'], ['afraid', 'com medo']]),
    phrases: p([['Goliath was a giant soldier.', 'Golias era um soldado gigante.'], ['All the soldiers were afraid.', 'Todos os soldados estavam com medo.'],
      ['David was a young shepherd.', 'Davi era um jovem pastor de ovelhas.'], ['He took five smooth stones.', 'Ele pegou cinco pedras lisas.'],
      ['David hit Goliath with a stone.', 'Davi acertou Golias com uma pedra.'], ['Later, David became king of Israel.', 'Mais tarde, Davi se tornou rei de Israel.']]),
  },
  {
    id: 'bb4', track: 'bible', level: 'A2', title: 'Jonas e o grande peixe', icon: '🐋',
    words: w([['ship', 'navio'], ['storm', 'tempestade'], ['sailor', 'marinheiro'], ['swallow', 'engolir'], ['obey', 'obedecer'], ['run away', 'fugir']]),
    phrases: p([['God sent Jonah to Nineveh.', 'Deus enviou Jonas a Nínive.'], ['Jonah ran away on a ship.', 'Jonas fugiu num navio.'],
      ['There was a terrible storm.', 'Houve uma tempestade terrível.'], ['A big fish swallowed Jonah.', 'Um grande peixe engoliu Jonas.'],
      ['Jonah was inside the fish for three days.', 'Jonas ficou dentro do peixe por três dias.'], ['Then Jonah obeyed God.', 'Então Jonas obedeceu a Deus.']]),
  },
  {
    id: 'bb5', track: 'bible', level: 'A2', title: 'Daniel e os leões', icon: '🦁',
    words: w([['lion', 'leão'], ['den', 'cova'], ['window', 'janela'], ['angel', 'anjo'], ['king', 'rei'], ['safe', 'a salvo']]),
    phrases: p([['Daniel prayed three times a day.', 'Daniel orava três vezes por dia.'], ['Some men wanted to hurt Daniel.', 'Alguns homens queriam prejudicar Daniel.'],
      ["They threw Daniel into the lions' den.", 'Eles jogaram Daniel na cova dos leões.'], ['God sent an angel.', 'Deus enviou um anjo.'],
      ["The angel shut the lions' mouths.", 'O anjo fechou a boca dos leões.'], ['In the morning, Daniel was safe.', 'De manhã, Daniel estava a salvo.']]),
  },

  // ---------------------------------------------------------------- B1 (narrativa e versículos)
  {
    id: 'bc1', track: 'bible', level: 'B1', title: 'Jesus e os discípulos', icon: '⛵',
    words: w([['disciple', 'discípulo'], ['fisherman', 'pescador'], ['net', 'rede'], ['follow', 'seguir'], ['miracle', 'milagre'], ['faith', 'fé']]),
    phrases: p([['Jesus chose twelve disciples.', 'Jesus escolheu doze discípulos.'], ['Peter and Andrew were fishermen.', 'Pedro e André eram pescadores.'],
      ['Follow me, and I will make you fishers of men.', 'Sigam-me, e eu farei de vocês pescadores de homens. (Mateus 4:19)'],
      ['Peter walked on the water toward Jesus.', 'Pedro andou sobre as águas em direção a Jesus.'],
      ['When he looked at the waves, he started to sink.', 'Quando olhou para as ondas, ele começou a afundar.'],
      ['Why did you doubt?', 'Por que você duvidou?']]),
  },
  {
    id: 'bc2', track: 'bible', level: 'B1', title: 'Zaqueu', icon: '🌳',
    words: w([['tax collector', 'cobrador de impostos'], ['crowd', 'multidão'], ['climb', 'subir'], ['guest', 'convidado'], ['give back', 'devolver'], ['change', 'mudar']]),
    phrases: p([['Zacchaeus was a rich tax collector.', 'Zaqueu era um rico cobrador de impostos.'],
      ['He was too short to see over the crowd.', 'Ele era baixo demais para ver por cima da multidão.'], ['So he climbed a tree.', 'Então ele subiu numa árvore.'],
      ['Jesus looked up and called his name.', 'Jesus olhou para cima e chamou o nome dele.'],
      ['I must stay at your house today.', 'Hoje preciso ficar na sua casa. (Lucas 19:5)'],
      ['He decided to give back what he had taken.', 'Ele decidiu devolver o que tinha tomado.']]),
  },
  {
    id: 'bc3', track: 'bible', level: 'B1', title: 'Parábolas de Jesus', icon: '🐑',
    words: w([['parable', 'parábola'], ['neighbor', 'próximo'], ['lost', 'perdido'], ['mercy', 'misericórdia'], ['servant', 'servo'], ['welcome', 'acolher']]),
    phrases: p([['A man was attacked on the road to Jericho.', 'Um homem foi atacado na estrada para Jericó.'],
      ['A Samaritan stopped to help him.', 'Um samaritano parou para ajudá-lo.'], ['Who is my neighbor?', 'Quem é o meu próximo?'],
      ['The shepherd left the ninety-nine sheep to find the lost one.', 'O pastor deixou as noventa e nove ovelhas para encontrar a perdida.'],
      ['The father ran to meet his son.', 'O pai correu ao encontro do filho.'],
      ['He was lost, and is found.', 'Estava perdido e foi achado. (Lucas 15:24)']]),
  },
  {
    id: 'bc4', track: 'bible', level: 'B1', title: 'Versículos para decorar', icon: '📜',
    words: w([['verse', 'versículo'], ['chapter', 'capítulo'], ['strength', 'força'], ['truth', 'verdade'], ['eternal', 'eterno'], ['shall', 'há de / irá']]),
    phrases: p([['For God so loved the world, that he gave his one and only Son.', 'Porque Deus amou tanto o mundo que deu o seu único Filho. (João 3:16)'],
      ['The Lord is my shepherd; I shall not want.', 'O Senhor é o meu pastor; nada me faltará. (Salmo 23:1)'],
      ['I can do all things through Christ, who strengthens me.', 'Tudo posso em Cristo, que me fortalece. (Filipenses 4:13)'],
      ['You shall love your neighbor as yourself.', 'Amarás o teu próximo como a ti mesmo. (Mateus 22:39)'],
      ['I am the way, the truth, and the life.', 'Eu sou o caminho, a verdade e a vida. (João 14:6)'],
      ['God is love.', 'Deus é amor. (1 João 4:8)']]),
  },
];
