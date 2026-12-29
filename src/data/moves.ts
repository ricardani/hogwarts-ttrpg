import type { BilingualText } from '../types/ttrpg';

export interface MoveDefinition {
  id: string;
  category: 'basic' | 'magic';
  name: BilingualText;
  trigger: BilingualText;
  outcomes: {
    hit10Plus: { summary: BilingualText; choices?: BilingualText[] };
    hit7To9: { summary: BilingualText; choices?: BilingualText[] };
    miss6Minus: BilingualText;
  };
  extraSections?: {
    title: BilingualText;
    body?: BilingualText;
    hit10Plus?: { summary: BilingualText; choices?: BilingualText[] };
    hit7To9?: { summary: BilingualText; choices?: BilingualText[] };
    miss6Minus?: BilingualText;
  }[];
  note?: BilingualText;
}

export const BASIC_MOVES: MoveDefinition[] = [
  {
    id: 'stand-in-the-face-of-danger',
    category: 'basic',
    name: { en: 'Stand in the Face of Danger', 'pt-PT': 'Enfrentar o Perigo' },
    trigger: {
      en: 'When you stand in the face of danger, physical or otherwise, roll +Bravery.',
      'pt-PT': 'Quando enfrentas o perigo, físico ou não, lança +Coragem.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, pick one:', 'pt-PT': 'Com 10+, escolhe uma:' },
        choices: [
          { en: 'You stand firm and nobody gets hurt.', 'pt-PT': 'Manténs-te firme e ninguém se magoa.' },
          { en: "You aren't hurt, and you hurt the threat right back.", 'pt-PT': 'Não te magoas e retribuis o golpe à ameaça.' },
        ],
      },
      hit7To9: {
        summary: { en: 'On a 7-9, pick one:', 'pt-PT': 'Com 7-9, escolhe uma:' },
        choices: [
          { en: 'You hurt the threat, but it hurts you as well.', 'pt-PT': 'Magoas a ameaça, mas ela também te magoa a ti.' },
          { en: "You aren't able to act, but the threat backs off.", 'pt-PT': 'Não consegues agir, mas a ameaça recua.' },
          { en: "You flee, but you don't suffer any Serious Consequences.", 'pt-PT': 'Foges, mas não sofres quaisquer Consequências Graves.' },
          { en: 'You avoid Serious Consequences, but someone else suffers them instead.', 'pt-PT': 'Evitas Consequências Graves, mas outra pessoa sofre-as no teu lugar.' },
        ],
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You aren't able to face the danger, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não consegues enfrentar o perigo e o Narrador pode indicar uma Consequência Grave que acontece em resultado disso.',
      },
    },
  },
  {
    id: 'gain-knowledge',
    category: 'basic',
    name: { en: 'Gain Knowledge', 'pt-PT': 'Obter Conhecimento' },
    trigger: {
      en: 'When you want to gain knowledge about a person, object, situation, or place; from a conversation, book, newspaper, or other document; or from your own memory, roll +Intellect.',
      'pt-PT': 'Quando queres obter conhecimento sobre uma pessoa, objeto, situação ou local; a partir de uma conversa, livro, jornal ou outro documento; ou da tua própria memória, lança +Intelecto.',
    },
    outcomes: {
      hit10Plus: {
        summary: {
          en: 'On a 10+, you gain the knowledge you wanted. You may ask the Narrator a question and they must give a true answer. You might ask:',
          'pt-PT': 'Com 10+, obténs o conhecimento que querias. Podes fazer uma pergunta ao Narrador e ele tem de dar uma resposta verdadeira. Podes perguntar:',
        },
        choices: [
          { en: "What here isn't what it seems to be?", 'pt-PT': 'O que aqui não é o que parece?' },
          { en: "Where is the thing I'm looking for?", 'pt-PT': 'Onde está aquilo que procuro?' },
          { en: "What's the history of this?", 'pt-PT': 'Qual é a história disto?' },
          { en: 'How do I make this useful?', 'pt-PT': 'Como posso tornar isto útil?' },
          { en: 'Are they telling the truth?', 'pt-PT': 'Estão a dizer a verdade?' },
          { en: 'What do they really want?', 'pt-PT': 'O que querem realmente?' },
          { en: 'What do I remember about this?', 'pt-PT': 'Do que me lembro sobre isto?' },
        ],
      },
      hit7To9: {
        summary: {
          en: "On a 7-9, you get some of the knowledge you wanted. You may ask the Narrator a question. They must give you a true answer, but they don't have to give you a full answer.",
          'pt-PT': 'Com 7-9, obténs parte do conhecimento que querias. Podes fazer uma pergunta ao Narrador. Ele tem de dar uma resposta verdadeira, mas não tem de dar uma resposta completa.',
        },
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You're not sure if you got the knowledge you wanted. You may ask the Narrator a question, but they don't have to give you a full answer, or a true one. The Narrator may also tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não tens a certeza se obtiveste o conhecimento que querias. Podes fazer uma pergunta ao Narrador, mas ele não tem de dar uma resposta completa nem verdadeira. O Narrador também pode indicar uma Consequência Grave.',
      },
    },
  },
  {
    id: 'hide-and-sneak',
    category: 'basic',
    name: { en: 'Hide & Sneak', 'pt-PT': 'Esconder e Esgueirar' },
    trigger: {
      en: 'When you hide yourself or something else, try to move around unnoticed, or otherwise hide & sneak about, roll +Cunning.',
      'pt-PT': 'Quando te escondes ou escondes algo, tentas deslocar-te sem ser visto/a ou te esgueiras por aí, lança +Astúcia.',
    },
    outcomes: {
      hit10Plus: {
        summary: {
          en: "On a 10+, you or whatever you're hiding aren't detected.",
          'pt-PT': 'Com 10+, tu ou o que estás a esconder não são detetados.',
        },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, pick one:', 'pt-PT': 'Com 7-9, escolhe uma:' },
        choices: [
          { en: "Someone or something is looking for you or what you've hidden.", 'pt-PT': 'Alguém ou algo está à tua procura ou do que escondeste.' },
          { en: "Someone or something knows you're here or that you've hidden something, but not where.", 'pt-PT': 'Alguém ou algo sabe que estás aqui ou que escondeste algo, mas não onde.' },
          { en: 'You leave some kind of trace or evidence behind.', 'pt-PT': 'Deixas algum tipo de rasto ou prova para trás.' },
        ],
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You or whatever you're hiding are found, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Tu ou o que estás a esconder são descobertos e o Narrador pode indicar uma Consequência Grave que acontece em resultado disso.',
      },
    },
  },
  {
    id: 'get-what-you-seek',
    category: 'basic',
    name: { en: 'Get What You Seek', 'pt-PT': 'Conseguir o Que Procuras' },
    trigger: {
      en: 'When you want to get an object or persuade someone to do or think something and you get what you seek with… honesty, negotiation, charisma, or humility, roll +Bravery. …trickery, cheating, underhandedness, or theft, roll +Cunning.',
      'pt-PT': 'Quando queres obter um objeto ou persuadir alguém a fazer ou pensar algo e consegues o que procuras com… honestidade, negociação, carisma ou humildade, lança +Coragem. …engano, batota, deslealdade ou roubo, lança +Astúcia.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, you get what you wanted, no problem.', 'pt-PT': 'Com 10+, consegues o que querias, sem problemas.' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, you get what you wanted, but (pick one)...', 'pt-PT': 'Com 7-9, consegues o que querias, mas (escolhe uma)...' },
        choices: [
          { en: 'The person you got it from is suspicious.', 'pt-PT': 'A pessoa de quem o obtiveste fica desconfiada.' },
          { en: 'You must give or promise something in return.', 'pt-PT': 'Tens de dar ou prometer algo em troca.' },
          { en: 'The person you got it from changes their attitude towards you.', 'pt-PT': 'A pessoa de quem o obtiveste muda de atitude em relação a ti.' },
        ],
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You don't get what you wanted, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não consegues o que querias e o Narrator pode indicar uma Consequência Grave que acontece em resultado disso.',
      },
    },
  },
  {
    id: 'help-or-hinder-someone',
    category: 'basic',
    name: { en: 'Help or Hinder Someone', 'pt-PT': 'Ajudar ou Atrapalhar Alguém' },
    trigger: {
      en: 'When you assist, defend, or otherwise help someone, or when you trip up, interfere with, or otherwise hinder someone, roll +Loyalty. If the person is a Friend or a Rival, you may add +1 to your roll.',
      'pt-PT': 'Quando auxilias, defendes ou ajudas alguém, ou quando fazes tropeçar, interferes ou atrapalhas alguém, lança +Lealdade. Se a pessoa for um Amigo ou um Rival, podes somar +1 ao teu lançamento.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'For Other Main Characters — On a 10+, pick one:', 'pt-PT': 'Para Outras Personagens Principais — Com 10+, escolhe uma:' },
        choices: [
          { en: 'Give them +/-1 to their roll.', 'pt-PT': 'Dá-lhes +/-1 ao lançamento.' },
          { en: 'Prevent them from taking a Condition.', 'pt-PT': 'Impede-as de sofrer uma Condição.' },
          { en: "Offer them 1 Experience to stop what they're doing.", 'pt-PT': 'Oferece-lhes 1 Experiência para pararem o que estão a fazer.' },
        ],
      },
      hit7To9: {
        summary: {
          en: 'On a 7-9, pick one of the above options, but take a Condition as a result of your efforts.',
          'pt-PT': 'Com 7-9, escolhe uma das opções acima, mas sofre uma Condição em resultado dos teus esforços.',
        },
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You aren't able to help or hinder them, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não consegues ajudar nem atrapalhar e o Narrador pode indicar uma Consequência Grave.',
      },
    },
    extraSections: [
      {
        title: { en: 'For Narrator Characters', 'pt-PT': 'Para Personagens do Narrador' },
        hit10Plus: {
          summary: { en: 'On a 10+, you help or hinder them as you want.', 'pt-PT': 'Com 10+, ajudas ou atrapalhas como quiseres.' },
        },
        hit7To9: {
          summary: { en: 'On a 7-9, you help or hinder them, but (pick one)...', 'pt-PT': 'Com 7-9, ajudas ou atrapalhas, mas (escolhe uma)...' },
          choices: [
            { en: 'You take a Condition in the process.', 'pt-PT': 'Sofres uma Condição no processo.' },
            { en: "They're accidentally hurt in the process.", 'pt-PT': 'Elas ficam acidentalmente feridas no processo.' },
            { en: 'They are upset with you for doing so.', 'pt-PT': 'Elas ficam chateadas contigo por o fazeres.' },
            { en: 'They are suspicious of your motives.', 'pt-PT': 'Elas ficam desconfiadas das tuas intenções.' },
          ],
        },
        miss6Minus: {
          en: "On a 6-, mark a point of Experience. You aren't able to help or hinder them, and the Narrator may tell you a Serious Consequence that happens as a result.",
          'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não consegues ajudar nem atrapalhar e o Narrador pode indicar uma Consequência Grave.',
        },
      },
    ],
  },
  {
    id: 'roll',
    category: 'basic',
    name: { en: 'Roll', 'pt-PT': 'Lançar Dados' },
    trigger: {
      en: "When you do something that has a chance of failing, and there's absolutely no move that applies, you can always roll +one of your traits. Use the trait that best matches what you're doing.",
      'pt-PT': 'Quando fazes algo que tem hipótese de falhar e não há absolutamente nenhuma ação aplicável, podes sempre lançar +um dos teus atributos. Usa o atributo que melhor corresponde ao que estás a fazer.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+ you do it without a problem. Wicked!', 'pt-PT': 'Com 10+ consegues fazê-lo sem problemas. Brilhante!' },
      },
      hit7To9: {
        summary: { en: "On a 7-9 you do it, but there's a cost.", 'pt-PT': 'Com 7-9 consegues fazê-lo, mas há um custo.' },
      },
      miss6Minus: {
        en: "On a 6- you don't manage it and the Narrator tells you how things get worse, but you get to mark a point of Experience.",
        'pt-PT': 'Com 6- não consegues e o Narrador diz-te como as coisas pioram, mas marcas 1 ponto de Experiência.',
      },
    },
  },
];

export const MAGIC_MOVES: MoveDefinition[] = [
  {
    id: 'cast-a-spell',
    category: 'magic',
    name: { en: 'Cast a Spell', 'pt-PT': 'Lançar um Feitiço' },
    trigger: {
      en: "When you cast a spell you know, first say the incantation and wave a wand, then roll +Magic. If you don't know the spell, don't say the incantation, or don't wave a wand, you must mark a point of Luck, then roll +Magic.",
      'pt-PT': 'Quando lanças um feitiço que conheces, diz primeiro a fórmula e agita uma varinha, depois lança +Magia. Se não conheces o feitiço, não dizes a fórmula ou não agitas uma varinha, tens de gastar 1 ponto de Sorte e depois lançar +Magia.',
    },
    note: {
      en: "You don't need to roll to cast a spell if there's no chance it would fail. In general, you can always cast a spell two or more years below your current year, unless you're casting it in a stressful situation.",
      'pt-PT': 'Não precisas de lançar dados se não houver hipótese de falhar. Em geral, podes sempre lançar um feitiço de dois ou mais anos abaixo do teu ano atual, a menos que estejas numa situação de stress.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, you successfully cast the spell the way you wanted.', 'pt-PT': 'Com 10+, lanças o feitiço com sucesso da forma que querias.' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, you successfully cast the spell, but (pick one)...', 'pt-PT': 'Com 7-9, lanças o feitiço com sucesso, mas (escolhe uma)...' },
        choices: [
          { en: "The effect isn't as powerful as it should be.", 'pt-PT': 'O efeito não é tão poderoso como deveria.' },
          { en: "The effect doesn't last as long as it should.", 'pt-PT': 'O efeito não dura tanto tempo como deveria.' },
          { en: 'You attract unwanted attention.', 'pt-PT': 'Atrais atenção indesejada.' },
        ],
      },
      miss6Minus: {
        en: 'On a 6-, mark a point of Experience. You fail to cast the spell, and the Narrator may tell you a Serious Consequence that happens as a result.',
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Falhas ao lançar o feitiço e o Narrador pode indicar uma Consequência Grave.',
      },
    },
  },
  {
    id: 'concoct-a-potion',
    category: 'magic',
    name: { en: 'Concoct a Potion', 'pt-PT': 'Preparar uma Poção' },
    trigger: {
      en: "When you mix, brew, or otherwise concoct a potion you know, roll +Magic. You must have the proper ingredients, a way to assemble them, and a wand. When you concoct a potion you don't know, you must mark a point of Luck, then roll +Magic.",
      'pt-PT': 'Quando misturas ou preparas uma poção que conheces, lança +Magia. Tens de ter os ingredientes certos, forma de os juntar e uma varinha. Quando preparas uma poção que não conheces, tens de gastar 1 ponto de Sorte e depois lançar +Magia.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, you correctly create the potion you wanted.', 'pt-PT': 'Com 10+, crias corretamente a poção que querias.' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, you create the potion, but (pick one)...', 'pt-PT': 'Com 7-9, crias a poção, mas (escolhe uma)...' },
        choices: [
          { en: 'It has some unintended side effect.', 'pt-PT': 'Tem algum efeito secundário inesperado.' },
          { en: 'The process goes wonky and you take a Condition.', 'pt-PT': 'O processo corre mal e sofres uma Condição.' },
          { en: 'You accidentally make a different potion (the Narrator tells you which one).', 'pt-PT': 'Fazes acidentalmente uma poção diferente (o Narrador diz-te qual).' },
        ],
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. You don't create the potion successfully, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. Não consegues criar a poção com sucesso e o Narrador pode indicar uma Consequência Grave.',
      },
    },
  },
  {
    id: 'use-a-magical-object',
    category: 'magic',
    name: { en: 'Use a Magical Object', 'pt-PT': 'Usar um Objeto Mágico' },
    trigger: {
      en: 'When you use a magical object, roll +Magic.',
      'pt-PT': 'Quando usas um objeto mágico, lança +Magia.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, the object works exactly as expected and you make full use of it.', 'pt-PT': 'Com 10+, o objeto funciona exatamente como esperado e tiras total proveito dele.' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, pick one:', 'pt-PT': 'Com 7-9, escolhe uma:' },
        choices: [
          { en: 'The object does something unexpected but helpful.', 'pt-PT': 'O objeto faz algo inesperado, mas útil.' },
          { en: "The object's effect isn't as powerful as it should be.", 'pt-PT': 'O efeito do objeto não é tão poderoso como deveria.' },
          { en: 'The object works as expected, but you take a Condition from using it.', 'pt-PT': 'O objeto funciona como esperado, mas sofres uma Condição ao usá-lo.' },
          { en: 'The object works, but it breaks in the process.', 'pt-PT': 'O objeto funciona, mas parte-se no processo.' },
        ],
      },
      miss6Minus: {
        en: "On a 6-, mark a point of Experience. The magical object doesn't work correctly, and the Narrator may tell you a Serious Consequence that happens as a result.",
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. O objeto mágico não funciona corretamente e o Narrador pode indicar uma Consequência Grave.',
      },
    },
  },
  {
    id: 'approach-a-magical-creature',
    category: 'magic',
    name: { en: 'Approach a Magical Creature', 'pt-PT': 'Aproximar-se de uma Criatura Mágica' },
    trigger: {
      en: 'When you try to tame, help, get help from, or otherwise approach a magical creature, roll +Loyalty.',
      'pt-PT': 'Quando tentas domesticar, ajudar, obter ajuda de, ou aproximar-te de uma criatura mágica, lança +Lealdade.',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, the creature acts as you want.', 'pt-PT': 'Com 10+, a criatura age como queres.' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, pick one:', 'pt-PT': 'Com 7-9, escolhe uma:' },
        choices: [
          { en: 'The creature acts as you want, but you take a Condition for your efforts.', 'pt-PT': 'A criatura age como queres, mas sofres uma Condição pelo esforço.' },
          { en: 'The creature acts as you want, but it attracts unwanted attention.', 'pt-PT': 'A criatura age como queres, mas atrai atenção indesejada.' },
          { en: "The creature doesn't act as you want, but it does something else helpful.", 'pt-PT': 'A criatura não age como queres, mas faz outra coisa útil.' },
        ],
      },
      miss6Minus: {
        en: 'On a 6-, mark a point of Experience. The creature goes wild, and the Narrator may tell you a Serious Consequence that happens as a result.',
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. A criatura fica descontrolada e o Narrador pode indicar uma Consequência Grave.',
      },
    },
  },
  {
    id: 'duel',
    category: 'magic',
    name: { en: 'Duel', 'pt-PT': 'Duelar' },
    trigger: {
      en: "When you get into a wizard's duel, roll +Magic to cast a spell, but use these options:",
      'pt-PT': 'Quando entras num duelo de feiticeiros, lança +Magia para lançar um feitiço, mas usa estas opções:',
    },
    outcomes: {
      hit10Plus: {
        summary: { en: 'On a 10+, your spell hits the other witch/wizard, and their spell misses!', 'pt-PT': 'Com 10+, o teu feitiço acerta no outro feiticeiro/feiticeira e o feitiço dele falha!' },
      },
      hit7To9: {
        summary: { en: 'On a 7-9, pick one:', 'pt-PT': 'Com 7-9, escolhe uma:' },
        choices: [
          { en: 'Your spells collide in midair!', 'pt-PT': 'Os vossos feitiços colidem a meio do ar!' },
          { en: 'Your spell misses, but so does theirs!', 'pt-PT': 'O teu feitiço falha, mas o dele também!' },
          { en: 'Both spells hit!', 'pt-PT': 'Ambos os feitiços acertam!' },
        ],
      },
      miss6Minus: {
        en: 'On a 6-, mark a point of Experience. Your spell misses, and their spell hits! The Narrator tells you a Serious Consequence that happens to you as a result.',
        'pt-PT': 'Com 6-, marca 1 ponto de Experiência. O teu feitiço falha e o dele acerta! O Narrador indica uma Consequência Grave que te acontece.',
      },
    },
    note: {
      en: 'If you’re casting a defensive or healing spell, treat a "hit" as a block or a success. The duel ends when a witch/wizard yields or when they can’t cast spells anymore.',
      'pt-PT': 'Se estiveres a lançar um feitiço defensivo ou de cura, trata um "acerto" como um bloqueio ou sucesso. O duelo termina quando um feiticeiro/feiticeira se rende ou já não consegue lançar feitiços.',
    },
    extraSections: [
      {
        title: { en: "If You're Dueling Another Main Character…", 'pt-PT': 'Se Estiveres a Duelar Outra Personagem Principal…' },
        body: {
          en: "First, roll +Bravery. The witch/wizard with the higher result takes the first turn. When it's your turn, both witches/wizards wave their wands and say what spell they cast. Then, roll +Magic (the other witch/wizard does not roll). Use the options above to figure out the outcome. Then it's the other witch/wizard's turn.",
          'pt-PT': 'Primeiro, lancem +Coragem. O feiticeiro ou feiticeira com o resultado mais alto joga primeiro. No teu turno, ambos agitam as varinhas e dizem que feitiço lançam. Depois, lança +Magia (o outro não lança). Usa as opções acima para determinar o resultado. Depois é a vez do outro feiticeiro/feiticeira.',
        },
      },
    ],
  },
];
