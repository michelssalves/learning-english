import type { Level, Skill } from '../types';

export interface PlacementQuestion {
  level: Level;
  skill: Skill;
  /** 'choice' = escolher alternativa; 'speak' = repetir a frase em voz alta */
  type: 'choice' | 'speak';
  prompt: string;
  /** Texto em inglês tocado em áudio (listening) ou a frase a falar (speaking). */
  audio?: string;
  /** Velocidade da fala no áudio; níveis altos usam velocidade natural. */
  rate?: number;
  /** Esconde o texto do áudio — é o que torna a questão de listening de verdade. */
  hideText?: boolean;
  options?: string[];
  answer?: string;
}

const q = (x: PlacementQuestion) => x;

// Ordem importa: o teste avança nível a nível e para no primeiro que não for aprovado.
export const ADULT_TEST: PlacementQuestion[] = [
  // A1
  q({ level: 'A1', skill: 'vocab', type: 'choice', prompt: 'O que significa "kitchen"?', options: ['cozinha', 'quarto', 'banheiro', 'jardim'], answer: 'cozinha' }),
  q({ level: 'A1', skill: 'grammar', type: 'choice', prompt: 'Complete: "She ___ a teacher."', options: ['is', 'are', 'am', 'be'], answer: 'is' }),
  q({ level: 'A1', skill: 'listening', type: 'choice', prompt: 'Ouça e escolha a frase que você ouviu.', audio: 'I have two brothers.', hideText: true, rate: 0.9,
    options: ['I have two brothers.', 'I had two brothers.', 'I have two sisters.', 'I have a brother.'], answer: 'I have two brothers.' }),
  q({ level: 'A1', skill: 'speaking', type: 'speak', prompt: 'Leia em voz alta:', audio: 'Good morning, how are you?' }),
  // A2
  q({ level: 'A2', skill: 'vocab', type: 'choice', prompt: 'O que significa "borrow"?', options: ['pegar emprestado', 'devolver', 'comprar', 'perder'], answer: 'pegar emprestado' }),
  q({ level: 'A2', skill: 'grammar', type: 'choice', prompt: 'Complete: "Yesterday I ___ to the cinema."', options: ['went', 'go', 'goes', 'going'], answer: 'went' }),
  q({ level: 'A2', skill: 'listening', type: 'choice', prompt: 'Ouça: que horas o trem sai?', audio: 'The train leaves at a quarter past seven.', hideText: true, rate: 0.95,
    options: ['7:15', '7:45', '6:45', '7:30'], answer: '7:15' }),
  q({ level: 'A2', skill: 'speaking', type: 'speak', prompt: 'Leia em voz alta:', audio: 'I usually take the bus to work.' }),
  // B1
  q({ level: 'B1', skill: 'vocab', type: 'choice', prompt: 'O que significa "I\'m looking forward to the trip"?',
    options: ['Estou animado pela viagem', 'Estou procurando a viagem', 'Estou adiando a viagem', 'Estou olhando a viagem'], answer: 'Estou animado pela viagem' }),
  q({ level: 'B1', skill: 'grammar', type: 'choice', prompt: 'Complete: "If I ___ more time, I would learn the guitar."', options: ['had', 'have', 'will have', 'would have'], answer: 'had' }),
  q({ level: 'B1', skill: 'listening', type: 'choice', prompt: 'Ouça: por que a pessoa não ligou?', audio: 'I would have called you, but my phone ran out of battery.', hideText: true, rate: 1,
    options: ['A bateria acabou', 'Ela esqueceu', 'Ela estava ocupada', 'Ela estava sem crédito'], answer: 'A bateria acabou' }),
  q({ level: 'B1', skill: 'speaking', type: 'speak', prompt: 'Leia em voz alta:', audio: "I've been working here for almost three years." }),
  // B2
  q({ level: 'B2', skill: 'vocab', type: 'choice', prompt: 'O que significa "reluctant"?', options: ['relutante', 'animado', 'atrasado', 'confiante'], answer: 'relutante' }),
  q({ level: 'B2', skill: 'grammar', type: 'choice', prompt: 'Complete: "By the time we arrived, the movie ___."',
    options: ['had already started', 'has already started', 'already starts', 'was already start'], answer: 'had already started' }),
  q({ level: 'B2', skill: 'listening', type: 'choice', prompt: 'Ouça: como ela chegou?', audio: 'Despite the heavy traffic, she managed to get there on time.', hideText: true, rate: 1.05,
    options: ['Na hora certa', 'Atrasada', 'Ela não foi', 'Muito cedo'], answer: 'Na hora certa' }),
  q({ level: 'B2', skill: 'speaking', type: 'speak', prompt: 'Leia em voz alta:', audio: "It's not worth worrying about things you can't control." }),
  // C1
  q({ level: 'C1', skill: 'vocab', type: 'choice', prompt: 'O que significa "to take something for granted"?',
    options: ['Não dar o devido valor', 'Pegar algo emprestado', 'Aceitar um presente', 'Ter certeza absoluta'], answer: 'Não dar o devido valor' }),
  q({ level: 'C1', skill: 'grammar', type: 'choice', prompt: 'Complete: "Hardly ___ the house when it started to rain."',
    options: ['had I left', 'I had left', 'I left', 'did I leave'], answer: 'had I left' }),
  q({ level: 'C1', skill: 'listening', type: 'choice', prompt: 'Ouça: o que a pessoa está dizendo?', audio: "Had I known about the meeting in advance, I'd have rescheduled my appointments.", hideText: true, rate: 1.1,
    options: ['Se soubesse antes, teria remarcado', 'Ela sabia e remarcou', 'Ela esqueceu da reunião', 'A reunião foi cancelada'], answer: 'Se soubesse antes, teria remarcado' }),
  q({ level: 'C1', skill: 'speaking', type: 'speak', prompt: 'Leia em voz alta:', audio: 'Whether or not we agree, we should hear them out.' }),
];

// Teste das crianças: quase tudo por áudio e figura, porque muitas ainda não leem bem.
export const KIDS_TEST: PlacementQuestion[] = [
  q({ level: 'kids', skill: 'listening', type: 'choice', prompt: 'Ouça e toque no bichinho!', audio: 'dog', hideText: true, rate: 0.8, options: ['🐶', '🐱', '🐟', '🐦'], answer: '🐶' }),
  q({ level: 'kids', skill: 'listening', type: 'choice', prompt: 'Ouça e toque na cor!', audio: 'red', hideText: true, rate: 0.8, options: ['🔵', '🔴', '🟢', '🟡'], answer: '🔴' }),
  q({ level: 'kids', skill: 'listening', type: 'choice', prompt: 'Ouça e toque no número!', audio: 'three', hideText: true, rate: 0.8, options: ['1', '2', '3', '4'], answer: '3' }),
  q({ level: 'kids', skill: 'vocab', type: 'choice', prompt: 'Ouça e toque na fruta!', audio: 'apple', hideText: true, rate: 0.8, options: ['🍌', '🍇', '🍎', '🍓'], answer: '🍎' }),
  q({ level: 'kids', skill: 'speaking', type: 'speak', prompt: 'Fale comigo:', audio: 'Hello!' }),
  q({ level: 'A1', skill: 'vocab', type: 'choice', prompt: 'O que é "mom"?', audio: 'mom', rate: 0.8, options: ['👩 mãe', '👨 pai', '👶 bebê', '👵 vovó'], answer: '👩 mãe' }),
  q({ level: 'A1', skill: 'listening', type: 'choice', prompt: 'Ouça e escolha:', audio: 'I am hungry.', hideText: true, rate: 0.8,
    options: ['😋 Estou com fome', '😴 Estou com sono', '😢 Estou triste', '😀 Estou feliz'], answer: '😋 Estou com fome' }),
  q({ level: 'A1', skill: 'speaking', type: 'speak', prompt: 'Fale comigo:', audio: 'I like apples.' }),
];
