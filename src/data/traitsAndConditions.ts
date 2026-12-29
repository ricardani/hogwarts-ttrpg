import type { BilingualText, ConditionKey, HouseId, TraitKey } from '../types/ttrpg';

export interface TraitDefinition {
  key: TraitKey;
  name: BilingualText;
  description: BilingualText;
  linkedMoves: BilingualText[];
}

export const TRAITS: TraitDefinition[] = [
  {
    key: 'bravery',
    name: { en: 'Bravery', 'pt-PT': 'Coragem' },
    description: {
      en: "Describes a witch or wizard's courage, integrity, honesty, and nerve.",
      'pt-PT': 'Descreve a coragem, integridade, honestidade e audácia de um feiticeiro ou feiticeira.',
    },
    linkedMoves: [
      { en: 'Stand in the Face of Danger', 'pt-PT': 'Enfrentar o Perigo' },
      { en: 'Get What You Seek', 'pt-PT': 'Conseguir o Que Procuras' },
    ],
  },
  {
    key: 'cunning',
    name: { en: 'Cunning', 'pt-PT': 'Astúcia' },
    description: {
      en: "Describes a witch or wizard's ability to trick, hide, deceive, or manipulate.",
      'pt-PT': 'Descreve a capacidade de um feiticeiro ou feiticeira para enganar, esconder, dissimular ou manipular.',
    },
    linkedMoves: [
      { en: 'Hide & Sneak', 'pt-PT': 'Esconder e Esgueirar' },
      { en: 'Get What You Seek', 'pt-PT': 'Conseguir o Que Procuras' },
    ],
  },
  {
    key: 'intellect',
    name: { en: 'Intellect', 'pt-PT': 'Intelecto' },
    description: {
      en: "Describes a witch or wizard's wit, knowledge, memory, and ability to gather information.",
      'pt-PT': 'Descreve a perspicácia, o conhecimento, a memória e a capacidade de recolher informação.',
    },
    linkedMoves: [{ en: 'Gain Knowledge', 'pt-PT': 'Obter Conhecimento' }],
  },
  {
    key: 'loyalty',
    name: { en: 'Loyalty', 'pt-PT': 'Lealdade' },
    description: {
      en: "Describes a witch or wizard's helpfulness and dedication to their friends & classmates.",
      'pt-PT': 'Descreve a entreajuda e dedicação de um feiticeiro ou feiticeira aos seus amigos e colegas.',
    },
    linkedMoves: [
      { en: 'Help or Hinder Someone', 'pt-PT': 'Ajudar ou Atrapalhar Alguém' },
      { en: 'Approach a Magical Creature', 'pt-PT': 'Aproximar-se de uma Criatura Mágica' },
    ],
  },
  {
    key: 'magic',
    name: { en: 'Magic', 'pt-PT': 'Magia' },
    description: {
      en: "Describes a witch or wizard's skill with casting spells, making potions, or using magical objects.",
      'pt-PT': 'Descreve a perícia a lançar feitiços, preparar poções ou usar objetos mágicos.',
    },
    linkedMoves: [
      { en: 'Cast a Spell / Duel', 'pt-PT': 'Lançar um Feitiço / Duelar' },
      { en: 'Concoct a Potion', 'pt-PT': 'Preparar uma Poção' },
      { en: 'Use a Magical Object', 'pt-PT': 'Usar um Objeto Mágico' },
    ],
  },
];

export interface ConditionDefinition {
  key: ConditionKey;
  kind: 'emotional' | 'physical';
  name: BilingualText;
  effect: BilingualText;
}

export const CONDITIONS: ConditionDefinition[] = [
  {
    key: 'scared',
    kind: 'emotional',
    name: { en: 'Scared', 'pt-PT': 'Assustado/a' },
    effect: {
      en: '(-2 to Bravery until you avoid something difficult.)',
      'pt-PT': '(-2 em Coragem até evitares algo difícil.)',
    },
  },
  {
    key: 'angry',
    kind: 'emotional',
    name: { en: 'Angry', 'pt-PT': 'Zangado/a' },
    effect: {
      en: '(-2 to Cunning until you hurt someone or break something.)',
      'pt-PT': '(-2 em Astúcia até magoares alguém ou partires algo.)',
    },
  },
  {
    key: 'stressed',
    kind: 'emotional',
    name: { en: 'Stressed', 'pt-PT': 'Stressado/a' },
    effect: {
      en: '(-2 to Intellect until you say something hurtful to someone.)',
      'pt-PT': '(-2 em Intelecto até dizeres algo ofensivo a alguém.)',
    },
  },
  {
    key: 'jealous',
    kind: 'emotional',
    name: { en: 'Jealous', 'pt-PT': 'Ciumento/a' },
    effect: {
      en: '(-2 to Loyalty until you betray a friend.)',
      'pt-PT': '(-2 em Lealdade até traíres um amigo.)',
    },
  },
  {
    key: 'embarrassed',
    kind: 'emotional',
    name: { en: 'Embarrassed', 'pt-PT': 'Envergonhado/a' },
    effect: {
      en: '(-2 to Magic until you take a comment the wrong way.)',
      'pt-PT': '(-2 em Magia até interpretares mal um comentário.)',
    },
  },
  {
    key: 'injured',
    kind: 'physical',
    name: { en: 'Injured', 'pt-PT': 'Ferido/a' },
    effect: {
      en: '(-1 to all traits until healed with medicine or magic.)',
      'pt-PT': '(-1 em todos os atributos até seres curado/a com medicina ou magia.)',
    },
  },
  {
    key: 'hexed',
    kind: 'physical',
    name: { en: 'Hexed', 'pt-PT': 'Enfeitiçado/a' },
    effect: {
      en: "(-1 to 1 trait of the Narrator's choice until cured.)",
      'pt-PT': '(-1 num atributo à escolha do Narrador até seres curado/a.)',
    },
  },
  {
    key: 'unconscious',
    kind: 'physical',
    name: { en: 'Unconscious', 'pt-PT': 'Inconsciente' },
    effect: {
      en: '(Unable to act until revived, can avoid by taking a different Condition.)',
      'pt-PT': '(Incapaz de agir até seres reanimado/a; podes evitar sofrendo outra Condição.)',
    },
  },
];

export const HOUSES: { id: HouseId; trait: TraitKey; bonusLabel: BilingualText }[] = [
  { id: 'Gryffindor', trait: 'bravery', bonusLabel: { en: '+1 to Bravery', 'pt-PT': '+1 em Coragem' } },
  { id: 'Hufflepuff', trait: 'loyalty', bonusLabel: { en: '+1 to Loyalty', 'pt-PT': '+1 em Lealdade' } },
  { id: 'Ravenclaw', trait: 'intellect', bonusLabel: { en: '+1 to Intellect', 'pt-PT': '+1 em Intelecto' } },
  { id: 'Slytherin', trait: 'cunning', bonusLabel: { en: '+1 to Cunning', 'pt-PT': '+1 em Astúcia' } },
];
