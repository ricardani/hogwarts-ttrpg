import type { BilingualText, SpellCategory } from '../types/ttrpg';

export interface SpellEntry {
  id: string;
  year: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 'unforgivable';
  name: string;
  subtitle: BilingualText;
  category: SpellCategory;
  footnote?: '*' | '**' | '***';
}

export const SPELL_CATEGORIES: Record<SpellCategory, BilingualText> = {
  charm: { en: 'Charm', 'pt-PT': 'Encantamento' },
  curse: { en: 'Curse', 'pt-PT': 'Maldição' },
  defence: { en: 'Defence', 'pt-PT': 'Defesa' },
  healing: { en: 'Healing', 'pt-PT': 'Cura' },
  hex: { en: 'Hex', 'pt-PT': 'Feitiço (Hex)' },
  potion: { en: 'Potion', 'pt-PT': 'Poção' },
  transfiguration: { en: 'Transfiguration', 'pt-PT': 'Transfiguração' },
  unforgivable: { en: 'Unforgivable Curse', 'pt-PT': 'Maldição Imperdoável' },
};

export const SPELL_RULES = {
  spellsAndConditions: [
    {
      en: "A healing spell can clear the Injured, Hexed, or Unconscious Conditions, if the spell's effect would heal the cause of the Condition.",
      'pt-PT': 'Um feitiço de cura pode remover as Condições Ferido/a, Enfeitiçado/a ou Inconsciente, se o efeito do feitiço curar a causa da Condição.',
    },
    {
      en: "A defence spell can prevent someone from taking a Condition if the spell's effect would block the cause of the Condition.",
      'pt-PT': 'Um feitiço de defesa pode impedir alguém de sofrer uma Condição se o efeito do feitiço bloquear a causa da Condição.',
    },
    {
      en: "A hex can cause the Hexed Condition, in addition to the spell's effect.",
      'pt-PT': 'Um feitiço (Hex) pode causar a Condição Enfeitiçado/a, além do efeito do feitiço.',
    },
    {
      en: "A curse can cause the Injured or Unconscious Conditions, in addition to the spell's effect.",
      'pt-PT': 'Uma maldição pode causar as Condições Ferido/a ou Inconsciente, além do efeito do feitiço.',
    },
  ] as BilingualText[],
  learningSpells: [
    {
      en: 'You can learn a spell from a class, a mentor, a book, or even from another student. If another student teaches you a spell, they must successfully roll to help someone.',
      'pt-PT': 'Podes aprender um feitiço numa aula, com um mentor, num livro ou até com outro estudante. Se outro estudante te ensinar um feitiço, tem de ser bem-sucedido ao lançar para ajudar alguém.',
    },
    {
      en: 'You never have to roll to learn a spell or potion, unless the information on how to cast or concoct it is somehow hidden.',
      'pt-PT': 'Nunca precisas de lançar dados para aprender um feitiço ou poção, a menos que a informação sobre como o lançar ou preparar esteja de alguma forma escondida.',
    },
    {
      en: "You immediately learn any spell taught in a classroom lesson, even if your 1st casting isn't successful.",
      'pt-PT': 'Aprendes imediatamente qualquer feitiço ensinado numa aula, mesmo que o teu 1.º lançamento não tenha sucesso.',
    },
  ] as BilingualText[],
  unforgivableCurses: [
    {
      en: 'Unforgivable Curses cannot be learned at the start of play, by taking an Advancement, completing a school year, or from a class.',
      'pt-PT': 'As Maldições Imperdoáveis não podem ser aprendidas no início do jogo, através de um Avanço, ao completar um ano letivo ou numa aula.',
    },
    {
      en: 'When you cast an Unforgivable Curse, the Narrator may tell you a Serious Consequence that happens to you as a result.',
      'pt-PT': 'Quando lanças uma Maldição Imperdoável, o Narrador pode indicar uma Consequência Grave que te acontece em resultado disso.',
    },
  ] as BilingualText[],
  footnotes: {
    '*': {
      en: '*When you learn the Patronus Charm, pick your Patronus from the table on the Create Your Witch/Wizard Sheet.',
      'pt-PT': '*Quando aprendes o Patronus Charm, escolhe o teu Patronus na tabela da folha Criar Feiticeiro/Feiticeira.',
    },
    '**': {
      en: '**You must pass a test and receive a license from the Ministry of Magic to apparate.',
      'pt-PT': '**Tens de passar num exame e receber uma licença do Ministério da Magia para aparatar.',
    },
    '***': {
      en: '***Making a portkey requires Ministry of Magic permission.',
      'pt-PT': '***Criar um portkey requer autorização do Ministério da Magia.',
    },
  },
};

export const SPELLS: SpellEntry[] = [
  // YEAR 1
  { id: 'alohamora', year: 1, name: 'Alohamora', subtitle: { en: 'Unlocking Charm', 'pt-PT': 'Encantamento para Destrancar' }, category: 'charm' },
  { id: 'calvario', year: 1, name: 'Calvario', subtitle: { en: 'Hair Loss Curse', 'pt-PT': 'Maldição de Perda de Cabelo' }, category: 'curse' },
  { id: 'colovaria', year: 1, name: 'Colovaria', subtitle: { en: 'Color Change Charm', 'pt-PT': 'Encantamento de Mudança de Cor' }, category: 'charm' },
  { id: 'diminuendo', year: 1, name: 'Diminuendo', subtitle: { en: 'Shrinking Charm', 'pt-PT': 'Encantamento de Encolhimento' }, category: 'charm' },
  { id: 'finite-incantatem', year: 1, name: 'Finite Incantatem', subtitle: { en: 'Counter-Spell', 'pt-PT': 'Contra-Feitiço' }, category: 'defence' },
  { id: 'locomotor-mortis', year: 1, name: 'Locomotor Mortis', subtitle: { en: 'Leg-Locker Curse', 'pt-PT': 'Maldição das Pernas Presas' }, category: 'curse' },
  { id: 'lumos', year: 1, name: 'Lumos', subtitle: { en: 'Wand-Lighting Charm', 'pt-PT': 'Encantamento de Luz na Varinha' }, category: 'charm' },
  { id: 'periculum', year: 1, name: 'Periculum', subtitle: { en: 'Red Sparks Charm', 'pt-PT': 'Encantamento de Faíscas Vermelhas' }, category: 'charm' },
  { id: 'petrificus-totalus', year: 1, name: 'Petrificus Totalus', subtitle: { en: 'Full Body-Bind Curse', 'pt-PT': 'Maldição de Paralisia Total' }, category: 'curse' },
  { id: 'slugulus-eructo', year: 1, name: 'Slugulus Eructo', subtitle: { en: 'Slug-Vomiting Curse', 'pt-PT': 'Maldição de Vomitar Lesmas' }, category: 'curse' },
  { id: 'spongify', year: 1, name: 'Spongify', subtitle: { en: 'Softening Charm', 'pt-PT': 'Encantamento Amaciador' }, category: 'charm' },
  { id: 'tergeo', year: 1, name: 'Tergeo', subtitle: { en: 'Cleaning Charm', 'pt-PT': 'Encantamento de Limpeza' }, category: 'charm' },
  { id: 'ventus', year: 1, name: 'Ventus', subtitle: { en: 'Wind Hex', 'pt-PT': 'Feitiço de Vento' }, category: 'hex' },
  { id: 'wingardium-leviosa', year: 1, name: 'Wingardium Leviosa', subtitle: { en: 'Levitation Charm', 'pt-PT': 'Encantamento de Levitação' }, category: 'charm' },
  { id: 'babbling-beverage', year: 1, name: 'Babbling Beverage', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'calming-draught', year: 1, name: 'Calming Draught', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'cough-potion', year: 1, name: 'Cough Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção para a Tosse' }, category: 'potion' },
  { id: 'shrinking-solution', year: 1, name: 'Shrinking Solution', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },

  // YEAR 2
  { id: 'epoximise', year: 2, name: 'Epoximise', subtitle: { en: 'Bonding Spell', 'pt-PT': 'Feitiço de Colagem' }, category: 'charm' },
  { id: 'expelliarmus', year: 2, name: 'Expelliarmus', subtitle: { en: 'Disarming Charm', 'pt-PT': 'Encantamento de Desarmamento' }, category: 'defence' },
  { id: 'flagrate', year: 2, name: 'Flagrate', subtitle: { en: 'Fire-Writing Spell', 'pt-PT': 'Feitiço de Escrita de Fogo' }, category: 'charm' },
  { id: 'fumos', year: 2, name: 'Fumos', subtitle: { en: 'Smoke-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Fumo' }, category: 'defence' },
  { id: 'incendio', year: 2, name: 'Incendio', subtitle: { en: 'Fire-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Fogo' }, category: 'charm' },
  { id: 'mucus-ad-nauseam', year: 2, name: 'Mucus ad Nauseam', subtitle: { en: 'Head Cold Curse', 'pt-PT': 'Maldição da Constipação' }, category: 'curse' },
  { id: 'obscuro', year: 2, name: 'Obscuro', subtitle: { en: 'Blindfolding Charm', 'pt-PT': 'Encantamento da Venda' }, category: 'charm' },
  { id: 'protego', year: 2, name: 'Protego', subtitle: { en: 'Shield Person Spell', 'pt-PT': 'Feitiço de Escudo Pessoal' }, category: 'defence' },
  { id: 'reparo', year: 2, name: 'Reparo', subtitle: { en: 'Repairing Charm', 'pt-PT': 'Encantamento de Reparação' }, category: 'charm' },
  { id: 'rictusempra', year: 2, name: 'Rictusempra', subtitle: { en: 'Laughing Hex', 'pt-PT': 'Feitiço do Riso' }, category: 'hex' },
  { id: 'serpensortia', year: 2, name: 'Serpensortia', subtitle: { en: 'Snake-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Serpente' }, category: 'transfiguration' },
  { id: 'steleus', year: 2, name: 'Steleus', subtitle: { en: 'Sneezing Hex', 'pt-PT': 'Feitiço dos Espirros' }, category: 'hex' },
  { id: 'titillando', year: 2, name: 'Titillando', subtitle: { en: 'Tickling Hex', 'pt-PT': 'Feitiço das Cócegas' }, category: 'hex' },
  { id: 'ageing-potion', year: 2, name: 'Ageing Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção de Envelhecimento' }, category: 'potion' },
  { id: 'beautification-potion', year: 2, name: 'Beautification Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção de Embelezamento' }, category: 'potion' },
  { id: 'hiccoughing-solution', year: 2, name: 'Hiccoughing Solution', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'mandrake-draught', year: 2, name: 'Mandrake Draught', subtitle: { en: 'Anti-Curse Potion', 'pt-PT': 'Poção Anti-Maldição' }, category: 'potion' },
  { id: 'murtlap-essence', year: 2, name: 'Murtlap Essence', subtitle: { en: 'Pain-soothing Potion', 'pt-PT': 'Poção Calmante da Dor' }, category: 'potion' },

  // YEAR 3
  { id: 'anteoculatia', year: 3, name: 'Anteoculatia', subtitle: { en: 'Antler-Growing Hex', 'pt-PT': 'Feitiço de Crescimento de Hastes' }, category: 'hex' },
  { id: 'colloshoo', year: 3, name: 'Colloshoo', subtitle: { en: 'Stickfast Hex', 'pt-PT': 'Feitiço dos Sapatos Colados' }, category: 'hex' },
  { id: 'engorgio', year: 3, name: 'Engorgio', subtitle: { en: 'Swelling Hex', 'pt-PT': 'Feitiço de Inchaço' }, category: 'hex' },
  { id: 'ferula', year: 3, name: 'Ferula', subtitle: { en: 'Splinting/Bandaging Spell', 'pt-PT': 'Feitiço de Tala/Ligadura' }, category: 'healing' },
  { id: 'herbivicus', year: 3, name: 'Herbivicus', subtitle: { en: 'Plant Growth Charm', 'pt-PT': 'Encantamento de Crescimento de Plantas' }, category: 'charm' },
  { id: 'illegibilus', year: 3, name: 'Illegibilus', subtitle: { en: 'Text-Scrambling Charm', 'pt-PT': 'Encantamento de Texto Ilegível' }, category: 'charm' },
  { id: 'impervius', year: 3, name: 'Impervius', subtitle: { en: 'Waterproofing Charm', 'pt-PT': 'Encantamento Impermeabilizante' }, category: 'defence' },
  { id: 'mimble-wimble', year: 3, name: 'Mimble Wimble', subtitle: { en: 'Tongue-Tying Curse', 'pt-PT': 'Maldição da Língua Presa' }, category: 'curse' },
  { id: 'orchideous', year: 3, name: 'Orchideous', subtitle: { en: 'Flower-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Flores' }, category: 'transfiguration' },
  { id: 'prior-incantato', year: 3, name: 'Prior Incantato', subtitle: { en: 'Recent Spell Charm', 'pt-PT': 'Encantamento do Feitiço Recente' }, category: 'charm' },
  { id: 'reparifarge', year: 3, name: 'Reparifarge', subtitle: { en: 'Undo Transfiguration Spell', 'pt-PT': 'Feitiço de Reverter Transfiguração' }, category: 'transfiguration' },
  { id: 'riddikulus', year: 3, name: 'Riddikulus', subtitle: { en: 'Boggart Defence Spell', 'pt-PT': 'Feitiço de Defesa contra Boggart' }, category: 'defence' },
  { id: 'tarantallegra', year: 3, name: 'Tarantallegra', subtitle: { en: 'Dancing Hex', 'pt-PT': 'Feitiço da Dança' }, category: 'hex' },
  { id: 'deflating-draught', year: 3, name: 'Deflating Draught', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'pepperup-potion', year: 3, name: 'Pepperup Potion', subtitle: { en: 'Cold-Curing Potion', 'pt-PT': 'Poção Cura-Constipações' }, category: 'potion' },
  { id: 'unctuous-unction', year: 3, name: 'Unctuous Unction', subtitle: { en: 'Friendship Potion', 'pt-PT': 'Poção da Amizade' }, category: 'potion' },
  { id: 'sleeping-draught', year: 3, name: 'Sleeping Draught', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'swelling-solution', year: 3, name: 'Swelling Solution', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },

  // YEAR 4
  { id: 'accio', year: 4, name: 'Accio', subtitle: { en: 'Summoning Charm', 'pt-PT': 'Encantamento de Invocação' }, category: 'charm' },
  { id: 'avis', year: 4, name: 'Avis', subtitle: { en: 'Bird-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Pássaros' }, category: 'transfiguration' },
  { id: 'densaugeo', year: 4, name: 'Densaugeo', subtitle: { en: 'Teeth-Elongating Hex', 'pt-PT': 'Feitiço de Alongar Dentes' }, category: 'hex' },
  { id: 'depulsio', year: 4, name: 'Depulsio', subtitle: { en: 'Banishing Charm', 'pt-PT': 'Encantamento de Repulsão' }, category: 'charm' },
  { id: 'diffindo', year: 4, name: 'Diffindo', subtitle: { en: 'Cutting Charm', 'pt-PT': 'Encantamento de Corte' }, category: 'charm' },
  { id: 'episkey', year: 4, name: 'Episkey', subtitle: { en: 'Minor Healing Spell', 'pt-PT': 'Feitiço de Cura Ligeira' }, category: 'healing' },
  { id: 'furnunculus', year: 4, name: 'Furnunculus', subtitle: { en: 'Pimple/Boil Hex', 'pt-PT': 'Feitiço de Borbulhas/Furúnculos' }, category: 'hex' },
  { id: 'impedimenta', year: 4, name: 'Impedimenta', subtitle: { en: 'Slowing Hex', 'pt-PT': 'Feitiço de Abrandamento' }, category: 'hex' },
  { id: 'incaercerous', year: 4, name: 'Incaercerous', subtitle: { en: 'Chain-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Correntes' }, category: 'transfiguration' },
  { id: 'locomotor-wibbly', year: 4, name: 'Locomotor Wibbly', subtitle: { en: 'Jelly-Legs Hex', 'pt-PT': 'Feitiço das Pernas de Gelatina' }, category: 'hex' },
  { id: 'quietus', year: 4, name: 'Quietus', subtitle: { en: 'Quieting Charm', 'pt-PT': 'Encantamento Silenciador de Voz' }, category: 'charm' },
  { id: 'reducto', year: 4, name: 'Reducto', subtitle: { en: 'Smashing Curse', 'pt-PT': 'Maldição Destruidora' }, category: 'curse' },
  { id: 'sonorus', year: 4, name: 'Sonorus', subtitle: { en: 'Amplifying Charm', 'pt-PT': 'Encantamento Amplificador' }, category: 'charm' },
  { id: 'stupefy', year: 4, name: 'Stupefy', subtitle: { en: 'Stunning Charm', 'pt-PT': 'Encantamento de Atordoamento' }, category: 'defence' },
  { id: 'blemish-blitzer', year: 4, name: 'Blemish Blitzer', subtitle: { en: 'Acne Treatment Potion', 'pt-PT': 'Poção de Tratamento de Acne' }, category: 'potion' },
  { id: 'fire-protection-potion', year: 4, name: 'Fire Protection Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção de Proteção contra o Fogo' }, category: 'potion' },
  { id: 'laxative-potion', year: 4, name: 'Laxative Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção Laxante' }, category: 'potion' },
  { id: 'invigoration-draught', year: 4, name: 'Invigoration Draught', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },

  // YEAR 5
  { id: 'anapneo', year: 5, name: 'Anapneo', subtitle: { en: 'Reverse Choking Spell', 'pt-PT': 'Feitiço contra Asfixia' }, category: 'healing' },
  { id: 'aperio', year: 5, name: 'Aperio', subtitle: { en: 'Opening Charm', 'pt-PT': 'Encantamento de Abertura' }, category: 'charm' },
  { id: 'cantis', year: 5, name: 'Cantis', subtitle: { en: 'Singing Hex', 'pt-PT': 'Feitiço do Canto' }, category: 'hex' },
  { id: 'colloportus', year: 5, name: 'Colloportus', subtitle: { en: 'Locking Charm', 'pt-PT': 'Encantamento de Trancar' }, category: 'charm' },
  { id: 'evanesco', year: 5, name: 'Evanesco', subtitle: { en: 'Vanishing Spell', 'pt-PT': 'Feitiço de Desaparecimento' }, category: 'transfiguration' },
  { id: 'expecto-patronum', year: 5, name: 'Expecto Patronum', subtitle: { en: 'Patronus Charm', 'pt-PT': 'Encantamento do Patronus' }, category: 'defence', footnote: '*' },
  { id: 'oppugno', year: 5, name: 'Oppugno', subtitle: { en: 'Attacking Objects Hex', 'pt-PT': 'Feitiço de Objetos Atacantes' }, category: 'hex' },
  { id: 'protego-totalum', year: 5, name: 'Protego Totalum', subtitle: { en: 'Shield Area Spell', 'pt-PT': 'Feitiço de Escudo de Área' }, category: 'defence' },
  { id: 'relashio', year: 5, name: 'Relashio', subtitle: { en: 'Releasing Hex', 'pt-PT': 'Feitiço de Libertação' }, category: 'hex' },
  { id: 'repello-muggletum', year: 5, name: 'Repello Muggletum', subtitle: { en: 'Anti-Muggle Charm', 'pt-PT': 'Encantamento Anti-Muggle' }, category: 'defence' },
  { id: 'silencio', year: 5, name: 'Silencio', subtitle: { en: 'Silencing Charm', 'pt-PT': 'Encantamento Silenciador' }, category: 'charm' },
  { id: 'specialis-revelio', year: 5, name: 'Specialis Revelio', subtitle: { en: 'Hex-Revealing Charm', 'pt-PT': 'Encantamento Revelador de Feitiços' }, category: 'charm' },
  { id: 'vulnera-sanentur', year: 5, name: 'Vulnera Sanentur', subtitle: { en: 'Gash-Healing Spell', 'pt-PT': 'Feitiço de Cura de Golpes' }, category: 'healing' },
  { id: 'amortentia', year: 5, name: 'Amortentia', subtitle: { en: 'Love Potion', 'pt-PT': 'Poção do Amor' }, category: 'potion' },
  { id: 'befuddlement-draught', year: 5, name: 'Befuddlement Draught', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'essence-of-dittany', year: 5, name: 'Essence of Dittany', subtitle: { en: 'Healing Potion', 'pt-PT': 'Poção de Cura' }, category: 'potion' },
  { id: 'love-potion-antidote', year: 5, name: 'Love Potion Antidote', subtitle: { en: 'Potion', 'pt-PT': 'Antídoto da Poção do Amor' }, category: 'potion' },
  { id: 'wit-sharpening-potion', year: 5, name: 'Wit-Sharpening Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção Aguça-Engenho' }, category: 'potion' },

  // YEAR 6
  { id: 'aguamenti', year: 6, name: 'Aguamenti', subtitle: { en: 'Water-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Água' }, category: 'charm' },
  { id: 'apparrate', year: 6, name: 'Apparrate', subtitle: { en: 'Teleportation Spell', 'pt-PT': 'Feitiço de Teletransporte' }, category: 'transfiguration', footnote: '**' },
  { id: 'confundo', year: 6, name: 'Confundo', subtitle: { en: 'Confusion Charm', 'pt-PT': 'Encantamento de Confusão' }, category: 'charm' },
  { id: 'deprimo', year: 6, name: 'Deprimo', subtitle: { en: 'Hole-Blasting Charm', 'pt-PT': 'Encantamento de Abrir Buracos' }, category: 'charm' },
  { id: 'ebublio', year: 6, name: 'Ebublio', subtitle: { en: 'Bubble Hex', 'pt-PT': 'Feitiço da Bolha' }, category: 'hex' },
  { id: 'emendo', year: 6, name: 'Emendo', subtitle: { en: 'Bone-Mending Spell', 'pt-PT': 'Feitiço de Reparar Ossos' }, category: 'healing' },
  { id: 'flipendo', year: 6, name: 'Flipendo', subtitle: { en: 'Knockback Hex', 'pt-PT': 'Feitiço de Repulsão' }, category: 'hex' },
  { id: 'gemino', year: 6, name: 'Gemino', subtitle: { en: 'Duplicating Objects Curse', 'pt-PT': 'Maldição de Duplicar Objetos' }, category: 'curse' },
  { id: 'langlock', year: 6, name: 'Langlock', subtitle: { en: 'Tongue-Locking Hex', 'pt-PT': 'Feitiço de Prender a Língua' }, category: 'hex' },
  { id: 'melofors', year: 6, name: 'Melofors', subtitle: { en: 'Pumpkin-Head Hex', 'pt-PT': 'Feitiço Cabeça-de-Abóbora' }, category: 'hex' },
  { id: 'muffliato', year: 6, name: 'Muffliato', subtitle: { en: 'Ear-Buzzing Charm', 'pt-PT': 'Encantamento de Zumbido nos Ouvidos' }, category: 'charm' },
  { id: 'pullus', year: 6, name: 'Pullus', subtitle: { en: 'Chicken/Goose Hex', 'pt-PT': 'Feitiço de Galinha/Ganso' }, category: 'hex' },
  { id: 'revelio', year: 6, name: 'Revelio', subtitle: { en: 'Revealing Charm', 'pt-PT': 'Encantamento Revelador' }, category: 'charm' },
  { id: 'draught-of-living-death', year: 6, name: 'Draught of Living Death', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'garroting-gas', year: 6, name: 'Garroting Gas', subtitle: { en: 'Choking Potion', 'pt-PT': 'Poção Asfixiante' }, category: 'potion' },
  { id: 'strengthening-solution', year: 6, name: 'Strengthening Solution', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'veritaserum', year: 6, name: 'Veritaserum', subtitle: { en: 'Truth Potion', 'pt-PT': 'Poção da Verdade' }, category: 'potion' },
  { id: 'veritaserum-antidote', year: 6, name: 'Veritaserum Antidote', subtitle: { en: 'Potion', 'pt-PT': 'Antídoto de Veritaserum' }, category: 'potion' },

  // YEAR 7
  { id: 'baubillious', year: 7, name: 'Baubillious', subtitle: { en: 'Lightning-Conjuring Spell', 'pt-PT': 'Feitiço de Conjuração de Relâmpago' }, category: 'charm' },
  { id: 'confrigo', year: 7, name: 'Confrigo', subtitle: { en: 'Blasting Curse', 'pt-PT': 'Maldição Explosiva' }, category: 'curse' },
  { id: 'duro', year: 7, name: 'Duro', subtitle: { en: 'Hardening Charm', 'pt-PT': 'Encantamento de Endurecimento' }, category: 'transfiguration' },
  { id: 'fianto-duri', year: 7, name: 'Fianto Duri', subtitle: { en: 'Increase Protection Spell', 'pt-PT': 'Feitiço de Reforço de Proteção' }, category: 'defence' },
  { id: 'homenum-revelio', year: 7, name: 'Homenum Revelio', subtitle: { en: 'Reveal Person Charm', 'pt-PT': 'Encantamento Revelador de Pessoas' }, category: 'charm' },
  { id: 'legillimens', year: 7, name: 'Legillimens', subtitle: { en: 'Mind-seeing Charm', 'pt-PT': 'Encantamento de Leitura da Mente' }, category: 'charm' },
  { id: 'levicorpus', year: 7, name: 'Levicorpus', subtitle: { en: 'Body-Lifting Hex', 'pt-PT': 'Feitiço de Levitação Corporal' }, category: 'hex' },
  { id: 'mutatio', year: 7, name: 'Mutatio', subtitle: { en: 'Mutation Hex', 'pt-PT': 'Feitiço de Mutação' }, category: 'hex' },
  { id: 'obliviate', year: 7, name: 'Obliviate', subtitle: { en: 'Memory-Erasing Charm', 'pt-PT': 'Encantamento de Apagar Memórias' }, category: 'charm' },
  { id: 'portus', year: 7, name: 'Portus', subtitle: { en: 'Portkey-Creating Charm', 'pt-PT': 'Encantamento Criador de Portkey' }, category: 'charm', footnote: '***' },
  { id: 'redactum', year: 7, name: 'Redactum', subtitle: { en: 'Shrinking Hex', 'pt-PT': 'Feitiço de Encolhimento' }, category: 'hex' },
  { id: 'vermiculus', year: 7, name: 'Vermiculus', subtitle: { en: 'Worm Hex', 'pt-PT': 'Feitiço do Verme' }, category: 'hex' },
  { id: 'blood-replenishing-potion', year: 7, name: 'Blood-Replenishing Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção Reposição de Sangue' }, category: 'potion' },
  { id: 'euphoria-elixir', year: 7, name: 'Euphoria Elixir', subtitle: { en: 'Potion', 'pt-PT': 'Poção' }, category: 'potion' },
  { id: 'felix-felicis', year: 7, name: 'Felix Felicis', subtitle: { en: 'Luck Potion', 'pt-PT': 'Poção da Sorte' }, category: 'potion' },
  { id: 'forgetfulness-potion', year: 7, name: 'Forgetfulness Potion', subtitle: { en: 'Potion', 'pt-PT': 'Poção do Esquecimento' }, category: 'potion' },
  { id: 'polyjuice-potion', year: 7, name: 'Polyjuice Potion', subtitle: { en: 'Transformation Potion', 'pt-PT': 'Poção de Transformação' }, category: 'potion' },
  { id: 'skele-gro', year: 7, name: 'Skele-Gro', subtitle: { en: 'Bone Regrowth Potion', 'pt-PT': 'Poção de Regeneração Óssea' }, category: 'potion' },

  // UNFORGIVABLE CURSES
  { id: 'avada-kedavra', year: 'unforgivable', name: 'Avada Kedavra', subtitle: { en: 'Killing Curse', 'pt-PT': 'Maldição da Morte' }, category: 'unforgivable' },
  { id: 'crucio', year: 'unforgivable', name: 'Crucio', subtitle: { en: 'Pain Curse', 'pt-PT': 'Maldição da Dor' }, category: 'unforgivable' },
  { id: 'imperio', year: 'unforgivable', name: 'Imperio', subtitle: { en: 'Mind-Control Curse', 'pt-PT': 'Maldição de Controlo Mental' }, category: 'unforgivable' },
];
