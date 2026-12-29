import type { BilingualText, HouseId } from '../types/ttrpg';

export const QUIDDITCH_RULES = {
  intro: {
    en: 'Quidditch is played between two teams of seven witches/wizards, flying in the air on broomsticks.',
    'pt-PT': 'O Quidditch é jogado entre duas equipas de sete feiticeiros/feiticeiras, a voar no ar em vassouras.',
  },
  balls: [
    {
      name: { en: '1 Quaffle', 'pt-PT': '1 Quaffle' },
      desc: {
        en: "A large ball which each team attempts to throw into the opposing team's goal to score, awarding 10 points for each goal.",
        'pt-PT': 'Uma bola grande que cada equipa tenta atirar para os arcos da equipa adversária para marcar, valendo 10 pontos por golo.',
      },
    },
    {
      name: { en: '2 Bludgers', 'pt-PT': '2 Bludgers' },
      desc: {
        en: 'Small, heavy balls which are enchanted to fly at the Quidditch players.',
        'pt-PT': 'Bolas pequenas e pesadas que estão encantadas para voar contra os jogadores de Quidditch.',
      },
    },
    {
      name: { en: '1 Golden Snitch', 'pt-PT': '1 Golden Snitch' },
      desc: {
        en: 'A tiny ball with golden wings which is enchanted to fly up and around the field, seemingly at random. Catching the Golden Snitch ends the match and awards the catching team 150 points.',
        'pt-PT': 'Uma bola minúscula com asas douradas encantada para voar pelo campo aparentemente ao acaso. Apanhar a Golden Snitch termina o jogo e dá 150 pontos à equipa que a apanha.',
      },
    },
  ],
  positions: [
    {
      name: { en: '3 Chasers', 'pt-PT': '3 Chasers' },
      desc: {
        en: "Attempt to toss the Quaffle into the other team's goal to score for 10 points.",
        'pt-PT': 'Tentam atirar a Quaffle para a baliza da outra equipa para marcar 10 pontos.',
      },
    },
    {
      name: { en: '1 Keeper', 'pt-PT': '1 Keeper' },
      desc: { en: 'Guards the goal posts.', 'pt-PT': 'Guarda os postes de baliza.' },
    },
    {
      name: { en: '2 Beaters', 'pt-PT': '2 Beaters' },
      desc: {
        en: "Armed with special bats, keep the Bludgers away from their team and try to hit them at the other team's players.",
        'pt-PT': 'Armados com tacos especiais, mantêm os Bludgers longe da sua equipa e tentam atirá-los contra os jogadores adversários.',
      },
    },
    {
      name: { en: '1 Seeker', 'pt-PT': '1 Seeker' },
      desc: {
        en: 'Attempts to spot and catch the Golden Snitch, which ends the game and awards the team who gets it 150 points.',
        'pt-PT': 'Tenta avistar e apanhar a Golden Snitch, o que termina o jogo e dá 150 pontos à equipa que a apanha.',
      },
    },
  ],
  pitchAndCup: [
    {
      en: 'A match must be played on a Quidditch pitch, with two sets of three goal posts at each end. The oval-shaped pitch is generally surrounded by stands for spectators.',
      'pt-PT': 'Um jogo tem de ser disputado num campo de Quidditch, com dois conjuntos de três postes de baliza em cada extremidade. O campo oval é geralmente rodeado por bancadas para os espetadores.',
    },
    {
      en: 'Each House has its own Quidditch team, with one game against each of the other Houses during the school year. At the end of the school year, the Quidditch Cup is awarded to the House whose team scored the most points during all of their games that year. Winning a Quidditch match also gains a House 50 points towards the House Cup.',
      'pt-PT': 'Cada Casa tem a sua própria equipa de Quidditch, com um jogo contra cada uma das outras Casas durante o ano letivo. No final do ano letivo, a Taça de Quidditch é atribuída à Casa cuja equipa marcou mais pontos durante todos os seus jogos desse ano. Vencer um jogo de Quidditch também dá à Casa 50 pontos para a Taça das Casas.',
    },
    {
      en: 'Remember, lots of things besides Quidditch happen during a Quidditch match! You might be trying to solve a mystery in the stands, or settle a personal rivalry on the pitch. You can do anything and make any move that you could make elsewhere in the story.',
      'pt-PT': 'Lembra-te de que muitas coisas além do Quidditch acontecem durante um jogo! Podes estar a tentar resolver um mistério nas bancadas ou a resolver uma rivalidade pessoal em campo. Podes fazer qualquer coisa e qualquer ação que farias noutra parte da história.',
    },
  ] as BilingualText[],
};

export const QUIDDITCH_MOVES = [
  {
    id: 'play-a-quidditch-match',
    name: { en: 'Play a Quidditch Match', 'pt-PT': 'Jogar um Jogo de Quidditch' },
    intro: {
      en: 'When you play a Quidditch match, pick one of the following positions: Beater, Chaser, Keeper, Seeker, Announcer, or Fan. The Narrator will pick someone to start with control of the match & hand them this sheet. When you have control, you get to say what happens on the pitch. Describe the match up until your team is about to make a risky play, then roll…',
      'pt-PT': 'Quando jogas um jogo de Quidditch, escolhe uma das seguintes posições: Beater, Chaser, Keeper, Seeker, Locutor/a ou Adepto/a. O Narrador escolhe alguém para começar com o controlo do jogo. Quando tens o controlo, dizes o que acontece em campo. Descreve o jogo até a tua equipa estar prestes a fazer uma jogada arriscada, depois lança…',
    },
    traits: [
      { en: '+Bravery if your team is playing boldly.', 'pt-PT': '+Coragem se a tua equipa estiver a jogar com ousadia.' },
      { en: '+Cunning if your team is playing dirty.', 'pt-PT': '+Astúcia se a tua equipa estiver a jogar sujo.' },
      { en: '+Intellect if your team is playing tactically.', 'pt-PT': '+Intelecto se a tua equipa estiver a jogar taticamente.' },
      { en: '+Loyalty if your team is playing with great teamwork.', 'pt-PT': '+Lealdade se a tua equipa estiver a jogar com grande trabalho de equipa.' },
    ],
    hit10Plus: {
      en: 'On a 10+, you keep control of the match and your team scores 10 points!',
      'pt-PT': 'Com 10+, manténs o controlo do jogo e a tua equipa marca 10 pontos!',
    },
    hit7To9: {
      summary: {
        en: "On a 7-9, neither team scores and you pass control of the match & this sheet to your left. Your team doesn't get a goal because (pick one)...",
        'pt-PT': 'Com 7-9, nenhuma equipa marca e passas o controlo do jogo para a pessoa à tua esquerda. A tua equipa não marca porque (escolhe uma)...',
      },
      choices: [
        { en: 'Someone on your team misses a throw or a catch!', 'pt-PT': 'Alguém da tua equipa falha um passe ou uma receção!' },
        { en: 'Someone on your team is hit by a Bludger!', 'pt-PT': 'Alguém da tua equipa é atingido por um Bludger!' },
        { en: "Your team's play doesn't go as planned!", 'pt-PT': 'A jogada da tua equipa não corre como planeado!' },
        { en: 'The other team pulls a trick play!', 'pt-PT': 'A outra equipa faz uma jogada astuta!' },
      ],
    },
    miss6Minus: {
      en: "On a 6-, mark a point of Experience and pass control & this sheet to the person to your left. Your team doesn't score, and the Narrator describes how the other team scores 10 points. They may also tell you a Serious Consequence that occurs as a result of your attempt.",
      'pt-PT': 'Com 6-, marca 1 ponto de Experiência e passa o controlo para a pessoa à tua esquerda. A tua equipa não marca e o Narrador descreve como a outra equipa marca 10 pontos. Também pode indicar uma Consequência Grave.',
    },
  },
  {
    id: 'catch-the-golden-snitch',
    name: { en: 'Catch the Golden Snitch', 'pt-PT': 'Apanhar a Golden Snitch' },
    intro: {
      en: "At some point during the match, the Narrator will announce that someone has spotted the Golden Snitch. If you have control of the match, your team's Seeker can try to catch the Golden Snitch. Work with anyone playing a Seeker to describe the match up until your team's Seeker is about to catch the Golden Snitch, then roll…",
      'pt-PT': 'A certa altura durante o jogo, o Narrador anunciará que alguém avistou a Golden Snitch. Se tiveres o controlo do jogo, o Seeker da tua equipa pode tentar apanhá-la. Descreve com quem joga de Seeker até estar prestes a apanhá-la, depois lança…',
    },
    traits: [
      { en: '+Bravery if your Seeker makes a daring maneuver to catch the Snitch.', 'pt-PT': '+Coragem se o teu Seeker fizer uma manobra ousada para apanhar a Snitch.' },
      { en: '+Cunning if your team sabotages the other Seeker to catch the Snitch.', 'pt-PT': '+Astúcia se a tua equipa sabotar o outro Seeker para apanhar a Snitch.' },
      { en: '+Intellect if your team outwits the other Seeker to catch the Snitch.', 'pt-PT': '+Intelecto se a tua equipa superar em astúcia o outro Seeker.' },
      { en: '+Loyalty if a teammate helps your Seeker catch the Snitch.', 'pt-PT': '+Lealdade se um colega ajudar o teu Seeker a apanhar a Snitch.' },
    ],
    hit10Plus: {
      en: 'On a 10+, you do it! Your team catches the Golden Snitch and ends the match, giving your team 150 points.',
      'pt-PT': 'Com 10+, consegues! A tua equipa apanha a Golden Snitch e termina o jogo, ganhando 150 pontos.',
    },
    hit7To9: {
      summary: {
        en: "On a 7-9, your team isn't able to catch the Golden Snitch, but neither is the other team. Pass control of the match & this sheet to the person to your left.",
        'pt-PT': 'Com 7-9, a tua equipa não consegue apanhar a Golden Snitch, mas a outra equipa também não. Passa o controlo do jogo para a pessoa à tua esquerda.',
      },
      choices: [],
    },
    miss6Minus: {
      en: 'On a 6-, mark a point of Experience. Your team fails to catch the Golden Snitch, and the other team gets it for 150 points. The Narrator may also tell you a Serious Consequence that occurs as a result of your attempt.',
      'pt-PT': 'Com 6-, marca 1 ponto de Experiência. A tua equipa falha em apanhar a Golden Snitch e a outra equipa apanha-a, ganhando 150 pontos. O Narrador também pode indicar uma Consequência Grave.',
    },
  },
];

export const DEFAULT_QUIDDITCH_MATCHUPS: { id: string; home: HouseId; away: HouseId }[] = [
  { id: 'gry-huf', home: 'Gryffindor', away: 'Hufflepuff' },
  { id: 'sly-huf', home: 'Slytherin', away: 'Hufflepuff' },
  { id: 'gry-rav', home: 'Gryffindor', away: 'Ravenclaw' },
  { id: 'rav-sly', home: 'Ravenclaw', away: 'Slytherin' },
  { id: 'sly-gry', home: 'Slytherin', away: 'Gryffindor' },
  { id: 'huf-rav', home: 'Hufflepuff', away: 'Ravenclaw' },
];

export const MAGICAL_OBJECTS: { name: string; desc: BilingualText }[] = [
  { name: 'Auto-Answer Quill', desc: { en: 'Writes the correct answer to a question automatically. Used for cheating.', 'pt-PT': 'Escreve automaticamente a resposta correta a uma pergunta. Usada para fazer batota.' } },
  { name: 'Bezoar', desc: { en: 'A stone taken from the stomach of a goat. Cures most poisons.', 'pt-PT': 'Uma pedra retirada do estômago de uma cabra. Cura a maioria dos venenos.' } },
  { name: 'Broomstick', desc: { en: 'Used for transportation and to play Quidditch. Ride it to fly.', 'pt-PT': 'Usada para transporte e para jogar Quidditch. Monta-a para voar.' } },
  { name: 'Collapsible Cauldron', desc: { en: 'A cauldron which folds for portability.', 'pt-PT': 'Um caldeirão que se dobra para facilitar o transporte.' } },
  { name: 'Deluminator', desc: { en: 'A device shaped like a lighter that puts out lights in an area.', 'pt-PT': 'Um dispositivo em forma de isqueiro que apaga as luzes numa área.' } },
  { name: 'Enchanted Map', desc: { en: 'A map that changes to reflect the real world area it depicts.', 'pt-PT': 'Um mapa que muda para refletir a área real que representa.' } },
  { name: 'Everlasting Candle', desc: { en: 'A candle enchanted to burn indefinitely.', 'pt-PT': 'Uma vela encantada para arder indefinidamente.' } },
  { name: 'Exploding Snap Deck', desc: { en: 'A deck of wizard cards which spontaneously explode during gameplay.', 'pt-PT': 'Um baralho de cartas mágicas que explodem espontaneamente durante o jogo.' } },
  { name: 'Fireproof Clothing', desc: { en: 'An item of clothing (shirt, gloves, etc) that protects the wearer from fire.', 'pt-PT': 'Uma peça de roupa (camisa, luvas, etc.) que protege quem a usa do fogo.' } },
  { name: 'Foe-Glass', desc: { en: 'A mirror that shows shadows of your enemies, which become clearer as they get nearer to you.', 'pt-PT': 'Um espelho que mostra sombras dos teus inimigos, ficando mais nítidas à medida que se aproximam.' } },
  { name: 'Hiccough Sweet', desc: { en: 'Prank candy that induces hiccoughing.', 'pt-PT': 'Rebuçado de partida que provoca soluços.' } },
  { name: 'Invisibility Cloak', desc: { en: 'A cloak that renders the wearer invisible.', 'pt-PT': 'Uma capa que torna quem a usa invisível.' } },
  { name: 'Magic Tent', desc: { en: 'Charmed to be significantly larger on the inside than on the outside. Can contain several amenities.', 'pt-PT': 'Encantada para ser significativamente maior por dentro do que por fora. Pode conter várias comodidades.' } },
  { name: 'Omnioculars', desc: { en: 'Binoculars that can magically slow down and replay what the viewer sees.', 'pt-PT': 'Binóculos que podem abrandar e repetir magicamente o que o utilizador vê.' } },
  { name: 'Quick-Quotes Quill', desc: { en: 'A quill that automatically writes what is spoken in its presence.', 'pt-PT': 'Uma pena que escreve automaticamente o que é dito na sua presença.' } },
  { name: 'Remembrall', desc: { en: "A small glass ball that fills with red smoke when you've forgotten something.", 'pt-PT': 'Uma pequena bola de vidro que se enche de fumo vermelho quando te esqueceste de algo.' } },
  { name: 'Self-Stirring Cauldron', desc: { en: 'Does what it says on the tin.', 'pt-PT': 'Faz exatamente o que o nome indica.' } },
  { name: 'Sneakoscope', desc: { en: 'A glass top that lights up, spins, and whistles if someone nearby is doing something untrustworthy.', 'pt-PT': 'Um pião de vidro que se ilumina, gira e apita se alguém por perto estiver a fazer algo suspeito.' } },
  { name: 'Spell-Checking Quill', desc: { en: "Automatically corrects the user's spelling.", 'pt-PT': 'Corrige automaticamente a ortografia de quem a usa.' } },
  { name: 'Sticky Trainers', desc: { en: 'A pair of shoes with suction cups on the soles. Used to walk up walls and across ceilings.', 'pt-PT': 'Um par de sapatilhas com ventosas nas solas. Usadas para caminhar pelas paredes e tetos.' } },
  { name: 'Stink Pellets', desc: { en: 'Small pellets that release a foul odor.', 'pt-PT': 'Pequenas pastilhas que libertam um odor nauseabundo.' } },
  { name: 'Time-Turner', desc: { en: 'A small hourglass, worn on a chain around the neck, that allows the wearer to travel back one hour in time for each turn, up to five hours.', 'pt-PT': 'Uma pequena ampulheta, usada ao pescoço numa corrente, que permite viajar uma hora atrás no tempo por cada volta, até cinco horas.' } },
  { name: 'Trick Wand', desc: { en: 'Appears normal, but when someone tries to cast a spell with it, it turns into a random, non-wand object.', 'pt-PT': 'Parece normal, mas quando alguém tenta lançar um feitiço com ela, transforma-se num objeto aleatório.' } },
  { name: 'Two-Way Mirror', desc: { en: 'A pair of mirrors that allow two people to talk to each other while in different locations.', 'pt-PT': 'Um par de espelhos que permitem a duas pessoas falar uma com a outra em locais diferentes.' } },
  { name: 'Wizard Chess Set', desc: { en: 'A magical chess set where the pieces are enchanted to move themselves. Violent.', 'pt-PT': 'Um tabuleiro de xadrez mágico onde as peças estão encantadas para se moverem sozinhas. Violento.' } },
];

export const LOCATIONS = {
  hogwarts: [
    'Astronomy Tower', 'Boathouse', "Caretaker's Office", 'Dungeons', 'Grand Staircase',
    'Forbidden Forest', "Gamekeeper's Hut", 'Great Hall', 'Great Lake', 'Greenhouses & Gardens',
    'Gryffindor Tower', "Headmaster's Office", 'Hospital Wing', 'Hufflepuff Basement', 'Kitchens',
    'Lavatories', 'Library', 'Owlery', "Prefect's Bathroom", 'Quidditch Pitch',
    'Ravenclaw Tower', 'Room of Requirement', 'Slytherin Dungeon', 'Staffroom', "Teachers' Offices",
  ],
  hogsmeade: [
    'Gladrags Wizardwear', "Hog's Head Inn", 'Hogsmeade Station', 'Honeydukes',
    "Madam Puddifoot's Tea Shop", 'The Shrieking Shack', 'The Three Broomsticks Pub', "Zonko's Joke Shop",
  ],
  diagonAlley: [
    "Flourish & Blott's Bookshop", 'Gringotts Bank', 'Knockturn Alley', "Madam Malkin's Robes",
    'Magical Menagerie', "Ollivander's Wand Shop", 'Quality Quidditch Supplies',
    'Slug & Jiggers Apothecary', 'The Leaky Cauldron Pub', "Weasley' Wizard Wheezes",
  ],
};

export const YEARLY_EVENTS: BilingualText[] = [
  { en: 'The Hogwarts Express', 'pt-PT': 'O Hogwarts Express' },
  { en: 'Welcoming Feast', 'pt-PT': 'Banquete de Boas-Vindas' },
  { en: 'Quidditch Team Trials', 'pt-PT': 'Provas das Equipas de Quidditch' },
  { en: 'Halloween Feast', 'pt-PT': 'Banquete de Halloween' },
  { en: 'Quidditch Matches', 'pt-PT': 'Jogos de Quidditch' },
  { en: 'Christmas Feast', 'pt-PT': 'Banquete de Natal' },
  { en: 'Yule Ball', 'pt-PT': 'Baile de Inverno' },
  { en: 'Christmas & Easter Holidays', 'pt-PT': 'Férias de Natal e Páscoa' },
  { en: 'Final Exams (+O.W.L.s & N.E.W.T.s)', 'pt-PT': 'Exames Finais (+O.W.L.s e N.E.W.T.s)' },
  { en: 'End-of-Term Feast', 'pt-PT': 'Banquete de Fim de Ano' },
  { en: 'Summer Holiday', 'pt-PT': 'Férias de Verão' },
];

export const MAGICAL_CREATURES = [
  '3-Headed Dog', 'Basilisk', 'Blast-Ended Skrewt', 'Boggart', 'Bowtruckle', 'Centaur',
  'Crup', 'Dementor', 'Doxy', 'Dragon', 'Fire Crab', 'Ghoul', 'Giant', 'Giant Spider',
  'Gnome', 'Goblin', 'Hippogriff', 'House Elf', 'Kappa', 'Kelpie', 'Knarl', 'Kneazle',
  'Merpeople', 'Niffler', 'Phoenix', 'Pixie', 'Sphinx', 'Thestral', 'Troll', 'Unicorn',
  'Werewolf', 'Winged Horse',
];

export const GROUP_AGENDA: { title: BilingualText; desc: BilingualText }[] = [
  {
    title: { en: '1) Portray a magical boarding school.', 'pt-PT': '1) Retratar um colégio interno mágico.' },
    desc: {
      en: "There are many stories to be told about the wider wizarding world. However, this one is about young witches & wizards at school. It's your job to tell that story and bring it to life.",
      'pt-PT': 'Há muitas histórias por contar sobre o mundo mágico em geral. Contudo, esta é sobre jovens feiticeiros e feiticeiras na escola. Cabe-vos contar essa história e dar-lhe vida.',
    },
  },
  {
    title: { en: "2) Fill the students' lives with mystery, wonder, danger, & hope.", 'pt-PT': '2) Encher a vida dos alunos com mistério, maravilha, perigo e esperança.' },
    desc: {
      en: "A young witch or wizard's time at school is about much more than going to class and sitting for exams. There are wonders to experience, questions to answer, and threats to face.",
      'pt-PT': 'O tempo de um jovem feiticeiro na escola é muito mais do que ir às aulas e fazer exames. Há maravilhas para viver, perguntas para responder e ameaças para enfrentar.',
    },
  },
  {
    title: { en: '3) Play to find out what happens.', 'pt-PT': '3) Jogar para descobrir o que acontece.' },
    desc: {
      en: "This game is about surprise and collaboration. You're building the story together, scene by scene and session by session. It's fine to plan out things you'd like to happen. But in the end, all the outcomes are up to the main characters and the dice.",
      'pt-PT': 'Este jogo é sobre surpresa e colaboração. Estão a construir a história juntos, cena a cena e sessão a sessão. Podem planear coisas que gostariam que acontecessem, mas no final tudo depende das personagens principais e dos dados.',
    },
  },
];
