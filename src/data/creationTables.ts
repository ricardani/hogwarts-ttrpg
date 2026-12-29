import type { BilingualText, HouseId } from '../types/ttrpg';

export const YEARS: BilingualText[] = [
  { en: '1st Year', 'pt-PT': '1.º Ano' },
  { en: '2nd Year', 'pt-PT': '2.º Ano' },
  { en: '3rd Year', 'pt-PT': '3.º Ano' },
  { en: '4th Year', 'pt-PT': '4.º Ano' },
  { en: '5th Year', 'pt-PT': '5.º Ano' },
  { en: '6th Year', 'pt-PT': '6.º Ano' },
  { en: '7th Year', 'pt-PT': '7.º Ano' },
  { en: 'Graduate', 'pt-PT': 'Diplomado/a' },
];

export const LOOK_TABLES = {
  complexion: [
    { roll: 1, label: { en: 'Dark', 'pt-PT': 'Escura' } },
    { roll: 2, label: { en: 'Freckled', 'pt-PT': 'Sardenta' } },
    { roll: 3, label: { en: 'Olive', 'pt-PT': 'Morena' } },
    { roll: 4, label: { en: 'Pale', 'pt-PT': 'Pálida' } },
    { roll: 5, label: { en: 'Ruddy', 'pt-PT': 'Corada' } },
    { roll: 6, label: { en: 'Tan', 'pt-PT': 'Bronzeada' } },
  ],
  hair: [
    { roll: 1, label: { en: 'Black', 'pt-PT': 'Preto' } },
    { roll: 2, label: { en: 'Blonde', 'pt-PT': 'Loiro' } },
    { roll: 3, label: { en: 'Brown', 'pt-PT': 'Castanho' } },
    { roll: 4, label: { en: 'Covered', 'pt-PT': 'Coberto' } },
    { roll: 5, label: { en: 'Dyed', 'pt-PT': 'Pintado' } },
    { roll: 6, label: { en: 'Red', 'pt-PT': 'Ruivo' } },
  ],
  frame: [
    { roll: 1, label: { en: 'Athletic', 'pt-PT': 'Atlético/a' } },
    { roll: 2, label: { en: 'Big', 'pt-PT': 'Robusto/a' } },
    { roll: 3, label: { en: 'Short', 'pt-PT': 'Baixo/a' } },
    { roll: 4, label: { en: 'Stout', 'pt-PT': 'Forte' } },
    { roll: 5, label: { en: 'Tall', 'pt-PT': 'Alto/a' } },
    { roll: 6, label: { en: 'Thin', 'pt-PT': 'Magro/a' } },
  ],
};

export const WAND_TABLES = {
  ambitionWood: [
    { roll: 1, ambition: { en: 'Achievement', 'pt-PT': 'Realização' }, wood: { en: 'Maple', 'pt-PT': 'Ácer' } },
    { roll: 2, ambition: { en: 'Knowledge', 'pt-PT': 'Conhecimento' }, wood: { en: 'Walnut', 'pt-PT': 'Nogueira' } },
    { roll: 3, ambition: { en: 'Fun', 'pt-PT': 'Diversão' }, wood: { en: 'Spruce', 'pt-PT': 'Abeto' } },
    { roll: 4, ambition: { en: 'Friendship', 'pt-PT': 'Amizade' }, wood: { en: 'Cedar', 'pt-PT': 'Cedro' } },
    { roll: 5, ambition: { en: 'Power', 'pt-PT': 'Poder' }, wood: { en: 'Yew', 'pt-PT': 'Teixo' } },
    { roll: 6, ambition: { en: 'Status', 'pt-PT': 'Estatuto' }, wood: { en: 'Elm', 'pt-PT': 'Olmo' } },
  ],
  look: [
    { roll: 1, label: { en: 'Flexible', 'pt-PT': 'Flexível' } },
    { roll: 2, label: { en: 'Long', 'pt-PT': 'Comprida' } },
    { roll: 3, label: { en: 'Ornate', 'pt-PT': 'Ornamentada' } },
    { roll: 4, label: { en: 'Plain', 'pt-PT': 'Simples' } },
    { roll: 5, label: { en: 'Second-hand', 'pt-PT': 'Em segunda mão' } },
    { roll: 6, label: { en: 'Short', 'pt-PT': 'Curta' } },
  ],
  core: [
    { rolls: '1-2', label: { en: 'Dragon', 'pt-PT': 'Dragão' } },
    { rolls: '3-4', label: { en: 'Phoenix', 'pt-PT': 'Fénix' } },
    { rolls: '5-6', label: { en: 'Unicorn', 'pt-PT': 'Unicórnio' } },
  ],
};

export const HERITAGE_OPTIONS = [
  {
    rolls: '1-2',
    value: 'Muggle-born' as const,
    spells: 1,
    xp: 3,
    label: { en: 'Muggle-born (Start with 1 spell and 3 Experience)', 'pt-PT': 'Nascido/a Muggle (Começa com 1 feitiço e 3 Experiência)' },
  },
  {
    rolls: '3-4',
    value: 'Half-blood' as const,
    spells: 2,
    xp: 2,
    label: { en: 'Half-blood (Start with 2 spells and 2 Experience)', 'pt-PT': 'Mestiço/a (Começa com 2 feitiços e 2 Experiência)' },
  },
  {
    rolls: '5-6',
    value: 'Pure-blood' as const,
    spells: 3,
    xp: 1,
    label: { en: 'Pure-blood (Start with 3 spells and 1 Experience)', 'pt-PT': 'Sangue-puro (Começa com 3 feitiços e 1 Experiência)' },
  },
];

export const SUBJECTS = {
  core: [
    { roll: 1, name: { en: 'Charms', 'pt-PT': 'Encantamentos' } },
    { roll: 2, name: { en: 'Defence Against the Dark Arts', 'pt-PT': 'Defesa Contra as Artes das Trevas' } },
    { roll: 3, name: { en: 'Herbology', 'pt-PT': 'Herbologia' } },
    { roll: 4, name: { en: 'History of Magic', 'pt-PT': 'História da Magia' } },
    { roll: 5, name: { en: 'Potions', 'pt-PT': 'Poções' } },
    { roll: 6, name: { en: 'Transfiguration', 'pt-PT': 'Transfiguração' } },
  ],
  electives: [
    { roll: 1, name: { en: 'Arithmancy', 'pt-PT': 'Aritmancia' } },
    { roll: 2, name: { en: 'Astronomy', 'pt-PT': 'Astronomia' } },
    { roll: 3, name: { en: 'Care of Magical Creatures', 'pt-PT': 'Trato das Criaturas Mágicas' } },
    { roll: 4, name: { en: 'Divination', 'pt-PT': 'Adivinhação' } },
    { roll: 5, name: { en: 'Muggle Studies', 'pt-PT': 'Estudos Muggle' } },
    { roll: 6, name: { en: 'Quidditch', 'pt-PT': 'Quidditch' } },
  ],
};

export const TRAIT_ARRAY = [-1, 0, 1, 1, 2];

export const NAME_TABLES = {
  muggleGiven: [
    'Ahmad', 'Arthur', 'Aurora', 'Chiwetel', 'Cormac', 'Daniel', 'Dev', 'Dimitrios',
    'Eleni', 'Emma', 'Fatima', 'Gabriela', 'Genevieve', 'James', 'Jing', 'Joanne',
    'Lorenzo', 'Maggie', 'Nnedi', 'Pablo', 'Penelope', 'Richard', 'Riya', 'Rupert',
    'Scarlett', 'Sean', 'Susan', 'Terry', 'Wei', 'Zoe',
  ],
  wizardGiven: [
    'Alecto', 'Andromeda', 'Arabella', 'Argus', 'Ariana', 'Arsenius', 'Augusta',
    'Cuthbert', 'Dedalus', 'Eldred', 'Elphias', 'Emeric', 'Emmeline', 'Filius', 'Griselda',
    'Helena', 'Imelda', 'Ludo', 'Mafalda', 'Merope', 'Newt', 'Phyllida', 'Rodolphus',
    'Rolanda', 'Septima', 'Silvanus', 'Sybill', 'Thorfinn', 'Wilbert', 'Wilhelmina',
  ],
  surnames: [
    'Adebayo', 'Ali', 'Bagshot', 'Chowdhry', 'Davies', 'Diaz', 'Dubois', 'Finnigan',
    'Goldstein', 'Grint', 'Johnson', 'Kazinsky', 'Khan', 'Leung', 'Macmillan',
    'Mwangi', 'Ogden', 'Okafor', 'Patel', 'Quinn', 'Radcliffe', 'Santos', 'Schmidt',
    'Spinnet', 'Tarkowski', 'Thomas', 'Valentini', 'Warren', 'Watson', 'Wong',
  ],
};

export const PET_OPTIONS = [
  { rolls: '1-2', kind: { en: 'Owl', 'pt-PT': 'Coruja' }, note: { en: 'Can send and receive mail', 'pt-PT': 'Pode enviar e receber correio' } },
  { rolls: '3-4', kind: { en: 'Rat', 'pt-PT': 'Rato' }, note: { en: 'Cannot send or receive mail', 'pt-PT': 'Não pode enviar nem receber correio' } },
  { rolls: '5-6', kind: { en: 'Cat', 'pt-PT': 'Gato' }, note: { en: 'Will not send or receive mail', 'pt-PT': 'Recusa-se a enviar ou receber correio' } },
];

export const FRIENDS_RIVALS_QUESTIONS: Record<HouseId, { roll: number; type: 'Friend' | 'Rival'; text: BilingualText }[]> = {
  Gryffindor: [
    { roll: 1, type: 'Friend', text: { en: 'Which one of you did I stand up for when some older students were picking on you?', 'pt-PT': 'Qual de vocês defendi quando alguns alunos mais velhos estavam a implicar contigo?' } },
    { roll: 2, type: 'Friend', text: { en: 'Which one of you had detention with me after we spoke out against an unfair teacher?', 'pt-PT': 'Qual de vocês ficou de castigo comigo depois de falarmos contra um professor injusto?' } },
    { roll: 3, type: 'Friend', text: { en: 'Which one of you is my best mate on the Quidditch team?', 'pt-PT': 'Qual de vocês é o meu melhor colega na equipa de Quidditch?' } },
    { roll: 4, type: 'Friend', text: { en: 'Which one of you is my go-to person when I need to find something in the library?', 'pt-PT': 'Qual de vocês é a pessoa a quem recorro quando preciso de encontrar algo na biblioteca?' } },
    { roll: 5, type: 'Rival', text: { en: "Which one of you plays the same position as me on another House's Quidditch team?", 'pt-PT': 'Qual de vocês joga na mesma posição que eu na equipa de Quidditch de outra Casa?' } },
    { roll: 6, type: 'Rival', text: { en: 'Which one of you did I challenge to a duel for insulting a friend?', 'pt-PT': 'Qual de vocês desafiei para um duelo por insultar um amigo?' } },
  ],
  Ravenclaw: [
    { roll: 1, type: 'Friend', text: { en: 'Which one of you stayed up past midnight with me to study for a big History of Magic exam?', 'pt-PT': 'Qual de vocês ficou acordado/a até depois da meia-noite comigo a estudar para um grande exame de História da Magia?' } },
    { roll: 2, type: 'Friend', text: { en: 'Which one of you do I always let copy my Charms assignments?', 'pt-PT': 'Qual de vocês deixo sempre copiar os meus trabalhos de Encantamentos?' } },
    { roll: 3, type: 'Friend', text: { en: 'Which one of you shares my weird obsession with a rare magical creature?', 'pt-PT': 'Qual de vocês partilha a minha estranha obsessão por uma criatura mágica rara?' } },
    { roll: 4, type: 'Friend', text: { en: "Which one of you do I go to when I need to know something I can't look up in the library?", 'pt-PT': 'Qual de vocês procuro quando preciso de saber algo que não consigo encontrar na biblioteca?' } },
    { roll: 5, type: 'Rival', text: { en: 'Which one of you do I resent for getting better marks than me in my favourite class?', 'pt-PT': 'Qual de vocês invejo por ter melhores notas do que eu na minha disciplina favorita?' } },
    { roll: 6, type: 'Rival', text: { en: 'Which one of you am I upset with for cheating on an assignment?', 'pt-PT': 'Qual de vocês me deixou chateado/a por copiar num trabalho?' } },
  ],
  Hufflepuff: [
    { roll: 1, type: 'Friend', text: { en: 'Which one of you did I once help to find your missing pet?', 'pt-PT': 'Qual de vocês ajudei uma vez a encontrar o teu animal de estimação desaparecido?' } },
    { roll: 2, type: 'Friend', text: { en: 'Which one of you snuck into the kitchens with me before the Halloween feast?', 'pt-PT': 'Qual de vocês se esgueirou para as cozinhas comigo antes do banquete de Halloween?' } },
    { roll: 3, type: 'Friend', text: { en: 'Which one of you likes to spend weekend afternoons in the greenhouses with me?', 'pt-PT': 'Qual de vocês gosta de passar tardes de fim de semana nas estufas comigo?' } },
    { roll: 4, type: 'Friend', text: { en: 'Which one of you sat with me on our first trip on the Hogwarts Express?', 'pt-PT': 'Qual de vocês se sentou comigo na nossa primeira viagem no Hogwarts Express?' } },
    { roll: 5, type: 'Rival', text: { en: 'Which one of you did I get into a row with after you insulted my pet?', 'pt-PT': 'Qual de vocês discutiu comigo depois de insultares o meu animal de estimação?' } },
    { roll: 6, type: 'Rival', text: { en: 'Which one of you do I dislike for spending too much time with my best friend?', 'pt-PT': 'Qual de vocês me desagrada por passar demasiado tempo com o meu melhor amigo?' } },
  ],
  Slytherin: [
    { roll: 1, type: 'Friend', text: { en: 'Which one of you found an undiscovered room in the castle with me?', 'pt-PT': 'Qual de vocês descobriu uma sala secreta no castelo comigo?' } },
    { roll: 2, type: 'Friend', text: { en: 'Which one of you owes me for not telling on you when you snuck out after curfew?', 'pt-PT': 'Qual de vocês me deve um favor por não ter contado quando saíste às escondidas depois do recolher?' } },
    { roll: 3, type: 'Friend', text: { en: 'Which one of you always sits with me at meals?', 'pt-PT': 'Qual de vocês se senta sempre comigo às refeições?' } },
    { roll: 4, type: 'Friend', text: { en: 'Which one of your families has been close to my family for generations?', 'pt-PT': 'Qual das vossas famílias tem sido próxima da minha há gerações?' } },
    { roll: 5, type: 'Rival', text: { en: 'Which one of you do I think is a big show-off?', 'pt-PT': 'Qual de vocês acho que é um grande exibicionista?' } },
    { roll: 6, type: 'Rival', text: { en: 'Which one of you publicly doubts my academic or athletic skills?', 'pt-PT': 'Qual de vocês duvida publicamente das minhas capacidades académicas ou atléticas?' } },
  ],
};

export const PATRONUS_CATEGORIES: {
  roll: number;
  category: BilingualText;
  animals: BilingualText[];
}[] = [
  {
    roll: 1,
    category: { en: 'Birds of Prey', 'pt-PT': 'Aves de Rapina' },
    animals: [
      { en: 'Albatross', 'pt-PT': 'Albatroz' },
      { en: 'Eagle', 'pt-PT': 'Águia' },
      { en: 'Falcon', 'pt-PT': 'Falcão' },
      { en: 'Hawk', 'pt-PT': 'Gavião' },
      { en: 'Heron', 'pt-PT': 'Garça' },
      { en: 'Osprey', 'pt-PT': 'Águia-pesqueira' },
    ],
  },
  {
    roll: 2,
    category: { en: 'Other Birds', 'pt-PT': 'Outras Aves' },
    animals: [
      { en: 'Blackbird', 'pt-PT': 'Melro' },
      { en: 'Crow', 'pt-PT': 'Corvo' },
      { en: 'Hummingbird', 'pt-PT': 'Beija-flor' },
      { en: 'Pheasant', 'pt-PT': 'Faisão' },
      { en: 'Robin', 'pt-PT': 'Pisco-de-peito-ruivo' },
      { en: 'Sparrow', 'pt-PT': 'Pardal' },
    ],
  },
  {
    roll: 3,
    category: { en: 'Carnivores', 'pt-PT': 'Carnívoros' },
    animals: [
      { en: 'Badger', 'pt-PT': 'Texugo' },
      { en: 'Bear', 'pt-PT': 'Urso' },
      { en: 'Boar', 'pt-PT': 'Javali' },
      { en: 'Lion', 'pt-PT': 'Leão' },
      { en: 'Snake', 'pt-PT': 'Serpente' },
      { en: 'Wolf', 'pt-PT': 'Lobo' },
    ],
  },
  {
    roll: 4,
    category: { en: 'Herbivores', 'pt-PT': 'Herbívoros' },
    animals: [
      { en: 'Aardvark', 'pt-PT': 'Oricteropo' },
      { en: 'Deer', 'pt-PT': 'Veado' },
      { en: 'Hedgehog', 'pt-PT': 'Ouriço' },
      { en: 'Mouse', 'pt-PT': 'Ratinho' },
      { en: 'Salmon', 'pt-PT': 'Salmão' },
      { en: 'Squirrel', 'pt-PT': 'Esquilo' },
    ],
  },
  {
    roll: 5,
    category: { en: 'Tame Animals', 'pt-PT': 'Animais Domésticos' },
    animals: [
      { en: 'Cat', 'pt-PT': 'Gato' },
      { en: 'Dog', 'pt-PT': 'Cão' },
      { en: 'Horse', 'pt-PT': 'Cavalo' },
      { en: 'Rabbit', 'pt-PT': 'Coelho' },
      { en: 'Rat', 'pt-PT': 'Rato' },
      { en: 'Swan', 'pt-PT': 'Cisne' },
    ],
  },
  {
    roll: 6,
    category: { en: 'Rare Animals', 'pt-PT': 'Animais Raros' },
    animals: [
      { en: 'Dragon', 'pt-PT': 'Dragão' },
      { en: 'Hippogriff', 'pt-PT': 'Hippogriff' },
      { en: 'Owl', 'pt-PT': 'Coruja' },
      { en: 'Phoenix', 'pt-PT': 'Fénix' },
      { en: 'Unicorn', 'pt-PT': 'Unicórnio' },
      { en: 'Winged Horse', 'pt-PT': 'Cavalo Alado' },
    ],
  },
];
