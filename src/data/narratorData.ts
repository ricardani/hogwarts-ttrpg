import type { BilingualList, BilingualText } from '../types/ttrpg';

export const NARRATOR_PRINCIPLES: BilingualText[] = [
  { en: 'Be a fan of the main characters.', 'pt-PT': 'Sê fã das personagens principais.' },
  { en: 'Speak to the witches & wizards, not the players.', 'pt-PT': 'Fala com os feiticeiros e feiticeiras, não com os jogadores.' },
  { en: 'Ask questions and build on the answers.', 'pt-PT': 'Faz perguntas e constrói sobre as respostas.' },
  { en: 'When in doubt, ask the players.', 'pt-PT': 'Em caso de dúvida, pergunta aos jogadores.' },
  { en: 'Bring the world and the people in it to life.', 'pt-PT': 'Dá vida ao mundo e às pessoas que nele vivem.' },
  { en: "Make your move, but don't say it out loud.", 'pt-PT': 'Faz a tua ação, mas não a digas em voz alta.' },
  { en: 'Think off-page, too.', 'pt-PT': 'Pensa também no que acontece fora de cena.' },
];

export const HOGWARTS_PRINCIPLES: BilingualText[] = [
  { en: 'Embrace the whimsical.', 'pt-PT': 'Abraça o lado excêntrico e maravilhoso.' },
  { en: 'Describe the world with a sense of wonder & danger.', 'pt-PT': 'Descreve o mundo com um sentido de maravilha e perigo.' },
  { en: 'Make the threats real and the consequences serious.', 'pt-PT': 'Torna as ameaças reais e as consequências sérias.' },
  { en: 'Make the adults wise, disbelieving, & useless.', 'pt-PT': 'Torna os adultos sábios, incrédulos e inúteis.' },
  { en: 'Use the books & films as a starting point, but follow the story where it goes.', 'pt-PT': 'Usa os livros e filmes como ponto de partida, mas segue a história para onde ela for.' },
];

export const NARRATOR_MOVES = {
  general: [
    { en: 'Split them up', 'pt-PT': 'Separa-os' },
    { en: 'Put them together', 'pt-PT': 'Junta-os' },
    { en: "Change someone's attitude towards them", 'pt-PT': 'Muda a atitude de alguém em relação a eles' },
    { en: 'Put something they care about at risk', 'pt-PT': 'Põe em risco algo com que se importam' },
    { en: 'Present them with a difficult decision', 'pt-PT': 'Apresenta-lhes uma decisão difícil' },
    { en: 'Offer an opportunity, with or without a cost', 'pt-PT': 'Oferece uma oportunidade, com ou sem custo' },
    { en: 'Turn their move back on them', 'pt-PT': 'Vira a ação deles contra eles' },
    { en: 'Ask a question', 'pt-PT': 'Faz uma pergunta' },
    { en: 'Ask, "What do you do?"', 'pt-PT': 'Pergunta: "O que fazes?"' },
  ] as BilingualText[],
  character: [
    { en: 'Award or deduct House Points', 'pt-PT': 'Atribui ou retira Pontos das Casas' },
    { en: 'Give them extra work', 'pt-PT': 'Dá-lhes trabalho extra' },
    { en: 'Make something off limits to them', 'pt-PT': 'Proíbe-lhes o acesso a algo' },
    { en: 'Cast a spell on them', 'pt-PT': 'Lança-lhes um feitiço' },
  ] as BilingualText[],
  story: [
    { en: 'Show signs of an ongoing or future threat', 'pt-PT': 'Mostra sinais de uma ameaça atual ou futura' },
    { en: 'Introduce a new character, place, or threat', 'pt-PT': 'Introduz uma nova personagem, local ou ameaça' },
  ] as BilingualText[],
};

export const SERIOUS_CONSEQUENCES: BilingualText[] = [
  {
    en: "Give them a Condition (Scared, Angry, Stressed, Jealous, Embarrassed, Injured, Hexed, Unconscious) that matches what's happening in the story",
    'pt-PT': 'Dá-lhes uma Condição (Assustado/a, Zangado/a, Stressado/a, Ciumento/a, Envergonhado/a, Ferido/a, Enfeitiçado/a, Inconsciente) que corresponda ao que está a acontecer',
  },
  {
    en: 'Discipline them (Deduct points, give detention, revoke privileges, notify parents, suspend, expel)',
    'pt-PT': 'Disciplina-os (Retirar pontos, dar castigo, revogar privilégios, avisar os pais, suspender, expulsar)',
  },
  { en: 'Take something away from them', 'pt-PT': 'Tira-lhes algo' },
  { en: 'Hurt someone they care about', 'pt-PT': 'Magoa alguém de quem gostam' },
  { en: 'Force them into an impossible situation', 'pt-PT': 'Força-os para uma situação impossível' },
  { en: "Change someone's attitude towards them, negatively", 'pt-PT': 'Muda negativamente a atitude de alguém em relação a eles' },
  { en: 'Expose their secret', 'pt-PT': 'Expõe o seu segredo' },
  { en: 'Let their rival win', 'pt-PT': 'Deixa o seu rival vencer' },
];

export const HOUSE_POINTS_GUIDE = [
  {
    tier: { en: '5 points for trivial things like...', 'pt-PT': '5 pontos por coisas triviais como...' },
    examples: [
      { en: '[+] Answering a question correctly in class.', 'pt-PT': '[+] Responder corretamente a uma pergunta na aula.' },
      { en: '[-] Not paying attention in class.', 'pt-PT': '[-] Não prestar atenção na aula.' },
    ],
  },
  {
    tier: { en: '10 points for minor things like...', 'pt-PT': '10 pontos por coisas menores como...' },
    examples: [
      { en: '[+] Clever answers on assignments.', 'pt-PT': '[+] Respostas inteligentes nos trabalhos.' },
      { en: '[-] Arriving late to class.', 'pt-PT': '[-] Chegar atrasado à aula.' },
    ],
  },
  {
    tier: { en: '20 points for notable things like...', 'pt-PT': '20 pontos por coisas notáveis como...' },
    examples: [
      { en: '[-] Disobeying a teacher.', 'pt-PT': '[-] Desobedecer a um professor.' },
      { en: '[-] Being out of bounds or out of bed after hours.', 'pt-PT': '[-] Estar fora dos limites ou fora da cama após o recolher.' },
    ],
  },
  {
    tier: { en: '50 points for major things like...', 'pt-PT': '50 pontos por coisas graves/importantes como...' },
    examples: [
      { en: "[+] Saving another student's life.", 'pt-PT': '[+] Salvar a vida de outro estudante.' },
      { en: '[-] Putting another student in danger.', 'pt-PT': '[-] Pôr outro estudante em perigo.' },
    ],
  },
];

export const NON_PLAYER_POINTS_TABLE = [
  { roll: 1, points: 250 },
  { roll: 2, points: 275 },
  { roll: 3, points: 300 },
  { roll: 4, points: 325 },
  { roll: 5, points: 350 },
  { roll: 6, points: 375 },
];

export const HOW_TO_PLAY_SECTIONS: {
  title: BilingualText;
  paragraphs: (BilingualText | BilingualList)[];
}[] = [
  {
    title: { en: 'You Will Need...', 'pt-PT': 'Vais Precisar de...' },
    paragraphs: [
      {
        en: ["Yourself and 2-5 other players", "At least two 6-sided dice", "One copy of each \"PLAYER\" sheet for each player", "One copy of each \"NARRATOR\" sheet for yourself", "One copy of each \"GROUP\" sheet for the whole group", "Pencils, extra paper/notebooks, and index cards (optional)."],
        'pt-PT': ["Tu e mais 2 a 5 jogadores", "Pelo menos dois dados de 6 lados", "Uma cópia das folhas de \"JOGADOR\" para cada jogador", "Uma cópia das folhas de \"NARRADOR\" para ti", "Uma cópia das folhas de \"GRUPO\" para todo o grupo", "Lápis, papel/cadernos extra e fichas (opcional)."],
      },
    ],
  },
  {
    title: { en: '1. Explain the Rules', 'pt-PT': '1. Explicar as Regras' },
    paragraphs: [
      {
        en: "Start the first session by explaining to everyone that you're getting together to create an original, collaborative story in the world of Harry Potter. Each player plays one of the main characters; you are the Narrator, playing everyone and everything else.",
        'pt-PT': 'Começa a primeira sessão a explicar a todos que se juntaram para criar uma história original e colaborativa no mundo de Harry Potter. Cada jogador interpreta uma das personagens principais; tu és o Narrador e interpretas tudo e todos os restantes.',
      },
      {
        en: 'Rolling: A player rolls two 6-sided dice (2d6) and adds any relevant traits or bonuses. On 10+, they succeed. On 7-9, they succeed with a cost. On 6-, they fail and mark 1 Experience.',
        'pt-PT': 'Lançar dados: Um jogador lança dois dados de 6 lados (2d6) e soma os atributos ou bónus relevantes. Com 10+, tem sucesso. Com 7-9, tem sucesso mas há um custo. Com 6-, falha e marca 1 ponto de Experiência.',
      },
      {
        en: 'Conditions: Emotional Conditions (Scared, Angry, Stressed, Jealous, Embarrassed) clear when you give in to negative feelings, are comforted by another witch/wizard, or shift when spending time with a pet. Physical Conditions (Injured, Hexed, Unconscious) must be healed with medicine or magic.',
        'pt-PT': 'Condições: As Condições emocionais (Assustado/a, Zangado/a, Stressado/a, Ciumento/a, Envergonhado/a) desaparecem ao cederes aos sentimentos negativos, ao seres confortado/a por outro feiticeiro/feiticeira ou ao mudarem quando passas tempo com o teu animal. As físicas (Ferido/a, Enfeitiçado/a, Inconsciente) têm de ser curadas com medicina ou magia.',
      },
      {
        en: 'Luck: Every witch or wizard has 3 points of Luck to do something they normally couldn’t or turn a roll into a 10+.',
        'pt-PT': 'Sorte: Cada feiticeiro ou feiticeira tem 3 pontos de Sorte para fazer algo que normalmente não conseguiria ou transformar um lançamento num 10+.',
      },
    ],
  },
  {
    title: { en: '2. Ask Some Questions', 'pt-PT': '2. Fazer Algumas Perguntas' },
    paragraphs: [
      {
        en: ["What year does the story take place? (Any time between the 10th century and now.)", "Is everyone in the same Year and House?", "What do players want to see (and not see) in the story?", "When does your story start? (Summer holiday, Hogwarts Express, Welcoming Feast, or a regular class.)"],
        'pt-PT': ["Em que ano decorre a história? (Qualquer altura entre o século X e o presente.)", "Estão todos no mesmo Ano e na mesma Casa?", "O que os jogadores querem ver (e não ver) na história?", "Quando começa a história? (Férias de verão, Hogwarts Express, Banquete de Boas-Vindas ou uma aula normal.)"],
      },
    ],
  },
  {
    title: { en: '3. Make the Characters & 4. Play the First Scene', 'pt-PT': '3. Criar as Personagens e 4. Jogar a Primeira Cena' },
    paragraphs: [
      {
        en: 'Follow the 12 steps on Create Your Witch/Wizard I & II. Then set the scene with wonder and danger, introduce the main characters, and introduce something strange & unexpected!',
        'pt-PT': 'Sigam os 12 passos de Criar Feiticeiro/Feiticeira I e II. Depois prepara a cena com maravilha e perigo, apresenta as personagens principais e introduz algo estranho e inesperado!',
      },
    ],
  },
  {
    title: { en: '5. Additional Scenes, 6. End the Session & Between Sessions', 'pt-PT': '5. Cenas Adicionais, 6. Terminar a Sessão e Entre Sessões' },
    paragraphs: [
      {
        en: "Include something unexpected in every scene. Track Mysteries (who/what/when/where/why/how questions) and Threats (Title, Who's Involved, What's at Stake, Next Step). At the end of a session, update Friends/Rivals and take Advancements at 4 Experience.",
        'pt-PT': 'Inclui algo inesperado em cada cena. Regista os Mistérios (perguntas quem/o quê/quando/onde/porquê/como) e Ameaças (Título, Quem Está Envolvido, O Que Está em Jogo, Próximo Passo). No final da sessão, atualizem Amigos/Rivais e escolham Avanços ao atingir 4 de Experiência.',
      },
    ],
  },
];
