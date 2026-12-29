export type Language = 'en' | 'pt-PT';

export type HouseId = 'Gryffindor' | 'Hufflepuff' | 'Ravenclaw' | 'Slytherin';

export type TraitKey = 'bravery' | 'cunning' | 'intellect' | 'loyalty' | 'magic';

export type ConditionKey =
  | 'scared'
  | 'angry'
  | 'stressed'
  | 'jealous'
  | 'embarrassed'
  | 'injured'
  | 'hexed'
  | 'unconscious';

export type SpellCategory =
  | 'charm'
  | 'curse'
  | 'defence'
  | 'healing'
  | 'hex'
  | 'potion'
  | 'transfiguration'
  | 'unforgivable';

export interface BilingualText {
  en: string;
  'pt-PT': string;
}

export interface BilingualList {
  en: string[];
  'pt-PT': string[];
}

export interface CharacterSheet {
  id: string;
  name: string;
  house: HouseId | '';
  year: string;
  heritage: 'Muggle-born' | 'Half-blood' | 'Pure-blood' | '';
  patronus: string;
  traits: Record<TraitKey, number>;
  conditions: Record<ConditionKey, boolean>;
  scars: string;
  luck: [boolean, boolean, boolean];
  experience: [boolean, boolean, boolean, boolean];
  advancements: {
    upgradeTrait1: boolean;
    upgradeTrait2: boolean;
    learnSpellCount: number;
    acquireObjectCount: number;
    regainLuckCount: number;
  };
  friends: [string, string];
  rival: string;
  pet: {
    kind: string;
    name: string;
  };
  magicalObjects: string[];
  knownSpells: string[];
  notes: string;
  updatedAt: string;
}

export interface QuidditchMatchup {
  id: string;
  home: HouseId;
  away: HouseId;
  homeScore: number;
  awayScore: number;
  completed: boolean;
}

export interface QuidditchState {
  currentTeamA: string;
  currentScoreA: number;
  currentTeamB: string;
  currentScoreB: number;
  lastYearsWinner: HouseId | '';
  season: QuidditchMatchup[];
  totals: Record<HouseId, number>;
}

export interface NarratorCharacter {
  id: string;
  name: string;
  role: string;
  feature: string;
}

export interface NarratorThreat {
  id: string;
  title: string;
  whosInvolved: string;
  whatsAtStake: string;
  nextStep: string;
}

export interface NarratorMystery {
  id: string;
  question: string;
  solved: boolean;
  answer: string;
}

export interface NarratorMainCharacterRow {
  id: string;
  name: string;
  house: string;
  year: string;
}

export interface NarratorNotesState {
  year: string;
  mainCharacters: NarratorMainCharacterRow[];
  housePoints: Record<HouseId, number>;
  lastYearsWinner: HouseId | '';
  mysteries: NarratorMystery[];
  narratorCharacters: NarratorCharacter[];
  threats: NarratorThreat[];
  sessionNotes: string;
  updatedAt: string;
}
