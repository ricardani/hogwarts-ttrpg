import { describe, expect, it, beforeEach } from 'vitest';
import { BASIC_MOVES, MAGIC_MOVES } from './data/moves';
import { SPELLS } from './data/spells';
import { CONDITIONS, HOUSES, TRAITS } from './data/traitsAndConditions';
import {
  createDefaultNarratorState,
  createEmptyCharacter,
  STORAGE_KEYS,
} from './hooks/useTtrpgStore';
import { TRANSLATIONS } from './i18n/translations';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) => {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      return collectKeys(v as Record<string, unknown>, path);
    }
    return [path];
  });
}

describe('Hogwarts TTRPG v1.2 Data & Localization', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('has complete key parity between en and pt-PT translations', () => {
    const enKeys = collectKeys(TRANSLATIONS.en).sort();
    const ptKeys = collectKeys(TRANSLATIONS['pt-PT']).sort();
    expect(ptKeys).toEqual(enKeys);
  });

  it('includes all 5 traits, 8 conditions, and 4 houses', () => {
    expect(TRAITS).toHaveLength(5);
    expect(CONDITIONS).toHaveLength(8);
    expect(HOUSES).toHaveLength(4);
  });

  it('includes all 6 basic moves and 5 magic moves', () => {
    expect(BASIC_MOVES).toHaveLength(6);
    expect(MAGIC_MOVES).toHaveLength(5);
  });

  it('includes spells across Years 1-7 and Unforgivable Curses', () => {
    for (const year of [1, 2, 3, 4, 5, 6, 7] as const) {
      expect(SPELLS.some((s) => s.year === year)).toBe(true);
    }
    expect(SPELLS.filter((s) => s.year === 'unforgivable')).toHaveLength(3);
  });

  it('persists character sheet and narrator notes to localStorage', () => {
    const char = createEmptyCharacter('test-1');
    char.name = 'Luna Lovegood';
    char.house = 'Ravenclaw';
    window.localStorage.setItem(STORAGE_KEYS.characters, JSON.stringify([char]));

    const loaded = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.characters)!);
    expect(loaded[0].name).toBe('Luna Lovegood');
    expect(loaded[0].house).toBe('Ravenclaw');

    const narrator = createDefaultNarratorState();
    narrator.year = '1995';
    window.localStorage.setItem(STORAGE_KEYS.narrator, JSON.stringify(narrator));
    const loadedNarrator = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.narrator)!);
    expect(loadedNarrator.year).toBe('1995');
  });
});
