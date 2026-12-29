import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_QUIDDITCH_MATCHUPS } from '../data/quidditchAndSetting';
import type { CharacterSheet, NarratorNotesState, QuidditchState } from '../types/ttrpg';

export const STORAGE_KEYS = {
  characters: 'hogwarts-ttrpg:v1:characters',
  activeCharacterId: 'hogwarts-ttrpg:v1:activeCharacterId',
  quidditch: 'hogwarts-ttrpg:v1:quidditch',
  narrator: 'hogwarts-ttrpg:v1:narrator',
} as const;

export function createEmptyCharacter(id: string = crypto.randomUUID()): CharacterSheet {
  return {
    id,
    name: '',
    house: '',
    year: '1st Year',
    heritage: '',
    patronus: '',
    traits: {
      bravery: 0,
      cunning: 0,
      intellect: 0,
      loyalty: 0,
      magic: 0,
    },
    conditions: {
      scared: false,
      angry: false,
      stressed: false,
      jealous: false,
      embarrassed: false,
      injured: false,
      hexed: false,
      unconscious: false,
    },
    scars: '',
    luck: [false, false, false],
    experience: [false, false, false, false],
    advancements: {
      upgradeTrait1: false,
      upgradeTrait2: false,
      learnSpellCount: 0,
      acquireObjectCount: 0,
      regainLuckCount: 0,
    },
    friends: ['', ''],
    rival: '',
    pet: { kind: '', name: '' },
    magicalObjects: [],
    knownSpells: [],
    notes: '',
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultQuidditchState(): QuidditchState {
  return {
    currentTeamA: 'Gryffindor',
    currentScoreA: 0,
    currentTeamB: 'Slytherin',
    currentScoreB: 0,
    lastYearsWinner: '',
    season: DEFAULT_QUIDDITCH_MATCHUPS.map((m) => ({
      ...m,
      homeScore: 0,
      awayScore: 0,
      completed: false,
    })),
    totals: {
      Gryffindor: 0,
      Hufflepuff: 0,
      Ravenclaw: 0,
      Slytherin: 0,
    },
  };
}

export function createDefaultNarratorState(): NarratorNotesState {
  return {
    year: '',
    mainCharacters: Array.from({ length: 4 }, (_, i) => ({
      id: `mc-${i + 1}`,
      name: '',
      house: '',
      year: '',
    })),
    housePoints: {
      Gryffindor: 0,
      Hufflepuff: 0,
      Ravenclaw: 0,
      Slytherin: 0,
    },
    lastYearsWinner: '',
    mysteries: [],
    narratorCharacters: [],
    threats: [
      { id: 'threat-1', title: '', whosInvolved: '', whatsAtStake: '', nextStep: '' },
      { id: 'threat-2', title: '', whosInvolved: '', whatsAtStake: '', nextStep: '' },
    ],
    sessionNotes: '',
    updatedAt: new Date().toISOString(),
  };
}

export function useLocalStorageState<T>(key: string, defaultFactory: () => T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return defaultFactory();
      return JSON.parse(raw) as T;
    } catch {
      return defaultFactory();
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [key, state]);

  const update = useCallback((updater: T | ((prev: T) => T)) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? (updater as (p: T) => T)(prev) : updater;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, [key]);

  return [state, update] as const;
}

export function useCharactersStore() {
  const [characters, setCharacters] = useLocalStorageState<CharacterSheet[]>(
    STORAGE_KEYS.characters,
    () => [createEmptyCharacter('default-witch-wizard')]
  );

  const [activeId, setActiveId] = useLocalStorageState<string>(
    STORAGE_KEYS.activeCharacterId,
    () => 'default-witch-wizard'
  );

  const activeCharacter =
    characters.find((c) => c.id === activeId) ?? characters[0] ?? createEmptyCharacter('default-witch-wizard');

  const updateActiveCharacter = useCallback(
    (updater: (prev: CharacterSheet) => CharacterSheet) => {
      setCharacters((prevList) => {
        const targetId = activeCharacter.id;
        const idx = prevList.findIndex((c) => c.id === targetId);
        const updated = { ...updater(activeCharacter), updatedAt: new Date().toISOString() };
        if (idx === -1) return [...prevList, updated];
        const copy = [...prevList];
        copy[idx] = updated;
        return copy;
      });
    },
    [activeCharacter, setCharacters]
  );

  const addCharacter = useCallback(
    (char?: CharacterSheet) => {
      const created = char ?? createEmptyCharacter();
      setCharacters((prev) => [...prev, created]);
      setActiveId(created.id);
      return created;
    },
    [setCharacters, setActiveId]
  );

  const deleteCharacter = useCallback(
    (id: string) => {
      setCharacters((prev) => {
        const remaining = prev.filter((c) => c.id !== id);
        if (remaining.length === 0) {
          const fresh = createEmptyCharacter();
          setActiveId(fresh.id);
          return [fresh];
        }
        if (activeId === id) {
          setActiveId(remaining[0].id);
        }
        return remaining;
      });
    },
    [activeId, setActiveId, setCharacters]
  );

  return {
    characters,
    activeCharacter,
    setActiveId,
    updateActiveCharacter,
    addCharacter,
    deleteCharacter,
  };
}
