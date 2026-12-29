import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Plus, Star, Trash2, Upload } from 'lucide-react';
import { Select } from '../../components/Select';
import { YEARS } from '../../data/creationTables';
import { SPELLS } from '../../data/spells';
import { CONDITIONS, HOUSES, TRAITS } from '../../data/traitsAndConditions';
import { createEmptyCharacter, useCharactersStore } from '../../hooks/useTtrpgStore';
import { useI18n } from '../../i18n/LanguageContext';
import type { CharacterSheet, ConditionKey, HouseId, TraitKey } from '../../types/ttrpg';

const HOUSE_COLORS: Record<HouseId, string> = {
  Gryffindor: 'var(--house-gryffindor)',
  Hufflepuff: 'var(--house-hufflepuff)',
  Ravenclaw: 'var(--house-ravenclaw)',
  Slytherin: 'var(--house-slytherin)',
};

export const CharacterSheetPage: React.FC = () => {
  const { t, bi } = useI18n();
  const {
    characters,
    activeCharacter,
    setActiveId,
    updateActiveCharacter,
    addCharacter,
    deleteCharacter,
  } = useCharactersStore();

  const [newObject, setNewObject] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const houseAccent = activeCharacter.house ? HOUSE_COLORS[activeCharacter.house] : 'var(--accent-wax)';

  const setField = <K extends keyof CharacterSheet>(key: K, value: CharacterSheet[K]) => {
    updateActiveCharacter((prev) => ({ ...prev, [key]: value }));
  };

  const setTrait = (key: TraitKey, delta: number) => {
    updateActiveCharacter((prev) => ({
      ...prev,
      traits: {
        ...prev.traits,
        [key]: Math.max(-3, Math.min(3, (prev.traits[key] ?? 0) + delta)),
      },
    }));
  };

  const toggleCondition = (key: ConditionKey) => {
    updateActiveCharacter((prev) => ({
      ...prev,
      conditions: { ...prev.conditions, [key]: !prev.conditions[key] },
    }));
  };

  const toggleLuck = (idx: 0 | 1 | 2) => {
    updateActiveCharacter((prev) => {
      const next: [boolean, boolean, boolean] = [...prev.luck];
      next[idx] = !next[idx];
      return { ...prev, luck: next };
    });
  };

  const toggleXp = (idx: 0 | 1 | 2 | 3) => {
    updateActiveCharacter((prev) => {
      const next: [boolean, boolean, boolean, boolean] = [...prev.experience];
      next[idx] = !next[idx];
      return { ...prev, experience: next };
    });
  };

  const handleAddObject = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newObject.trim();
    if (!trimmed) return;
    updateActiveCharacter((prev) => ({
      ...prev,
      magicalObjects: [...prev.magicalObjects, trimmed],
    }));
    setNewObject('');
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(activeCharacter, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(activeCharacter.name || 'hogwarts-character').toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<CharacterSheet>;
        const merged: CharacterSheet = {
          ...createEmptyCharacter(),
          ...parsed,
          id: crypto.randomUUID(),
          updatedAt: new Date().toISOString(),
        };
        addCharacter(merged);
      } catch {
        // Invalid JSON ignored
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const markedConditionsCount = Object.values(activeCharacter.conditions).filter(Boolean).length;
  const knownSpellObjects = SPELLS.filter((s) => activeCharacter.knownSpells.includes(s.id));

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {/* Top Character Bar */}
      <div className="wiz-card" style={{ borderTop: `3px solid ${houseAccent}` }}>
        <div className="wiz-card-body flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 min-w-0">
            <Select
              className="sm:max-w-xs"
              value={activeCharacter.id}
              onValueChange={setActiveId}
              aria-label={t.sheet.characters}
              options={characters.map((c) => ({
                value: c.id,
                label: `${c.name || t.sheet.newCharacter}${c.house ? ` (${c.house})` : ''}`,
              }))}
            />
            <div className="flex items-center gap-2">
              <button type="button" className="wiz-btn wiz-btn-primary flex-1 sm:flex-none" onClick={() => addCharacter()}>
                <Plus size={14} /> {t.sheet.newCharacter}
              </button>
              <button
                type="button"
                className="wiz-btn"
                onClick={() => deleteCharacter(activeCharacter.id)}
                title={t.sheet.deleteCharacter}
                aria-label={t.sheet.deleteCharacter}
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="wiz-pill text-emerald-700 dark:text-emerald-300">
              ● {t.common.saveAuto}
            </span>
            <button type="button" className="wiz-btn" onClick={handleExport}>
              <Download size={14} /> <span className="hidden sm:inline">{t.common.exportJson}</span>
            </button>
            <button type="button" className="wiz-btn" onClick={() => fileInputRef.current?.click()}>
              <Upload size={14} /> <span className="hidden sm:inline">{t.common.importJson}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={handleImport}
            />
          </div>
        </div>
      </div>

      {/* Identity */}
      <section className="wiz-card" style={{ borderTop: `3px solid ${houseAccent}` }}>
        <div className="wiz-card-header">
          <h2 className="wiz-card-title">{t.sheet.title}</h2>
          {activeCharacter.house && (
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: houseAccent }}
            >
              {activeCharacter.house}
            </span>
          )}
        </div>
        <div className="wiz-card-body flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="wiz-label">{t.sheet.name}</label>
              <input
                className="wiz-input"
                value={activeCharacter.name}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="e.g. Hermione Granger"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="wiz-label">{t.sheet.house}</label>
              <Select
                value={activeCharacter.house}
                onValueChange={(v) => setField('house', v as HouseId | '')}
                placeholder={t.sheet.selectHouse}
                options={HOUSES.map((h) => ({ value: h.id, label: `${h.id} (${bi(h.bonusLabel)})` }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="wiz-label">{t.sheet.year}</label>
              <Select
                value={activeCharacter.year}
                onValueChange={(v) => setField('year', v)}
                options={YEARS.map((y) => ({ value: y.en, label: bi(y) }))}
              />
            </div>
            <div>
              <label className="wiz-label">{t.sheet.heritage}</label>
              <Select
                value={activeCharacter.heritage}
                onValueChange={(v) => setField('heritage', v as CharacterSheet['heritage'])}
                options={[
                  { value: '', label: '—' },
                  { value: 'Muggle-born', label: 'Muggle-born' },
                  { value: 'Half-blood', label: 'Half-blood' },
                  { value: 'Pure-blood', label: 'Pure-blood' },
                ]}
              />
            </div>
            <div>
              <label className="wiz-label">{t.sheet.patronus}</label>
              <input
                className="wiz-input"
                value={activeCharacter.patronus}
                onChange={(e) => setField('patronus', e.target.value)}
              />
            </div>
          </div>

        </div>
      </section>


      {/* Main Sheet Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* TRAITS */}
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.sheet.traits}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2.5">
            {TRAITS.map((tr) => {
              const val = activeCharacter.traits[tr.key] ?? 0;
              return (
                <div
                  key={tr.key}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-surface-muted)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm">{bi(tr.name)}</div>
                    <div className="text-[11px] truncate" style={{ color: 'var(--ink-secondary)' }}>
                      {tr.linkedMoves.map((m) => bi(m)).join(' • ')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      className="wiz-btn wiz-btn-sm w-9 h-9 p-0"
                      onClick={() => setTrait(tr.key, -1)}
                      aria-label={`Decrease ${tr.key}`}
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-display font-extrabold text-base">
                      {val >= 0 ? `+${val}` : val}
                    </span>
                    <button
                      type="button"
                      className="wiz-btn wiz-btn-sm w-9 h-9 p-0"
                      onClick={() => setTrait(tr.key, 1)}
                      aria-label={`Increase ${tr.key}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONDITIONS */}
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.sheet.conditions}</h3>
            <span className="wiz-pill">{markedConditionsCount}/8</span>
          </div>
          <div className="wiz-card-body flex flex-col gap-2">
            {CONDITIONS.map((cond) => {
              const checked = activeCharacter.conditions[cond.key];
              return (
                <label
                  key={cond.key}
                  className={`flex items-start gap-2.5 p-2 rounded-lg cursor-pointer transition border ${
                    checked ? 'border-rose-500/40 bg-rose-900/10' : 'border-transparent'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCondition(cond.key)}
                    className="mt-0.5 w-4 h-4 accent-[#841f1f] shrink-0"
                  />
                  <span className="text-xs sm:text-sm leading-snug">
                    <strong>{bi(cond.name)}</strong>{' '}
                    <span style={{ color: 'var(--ink-secondary)' }}>{bi(cond.effect)}</span>
                  </span>
                </label>
              );
            })}

            <p className="text-[11px] m-0 pt-1" style={{ color: 'var(--ink-muted)' }}>
              {t.sheet.conditionsClearTip}
            </p>
            <p className="text-[11px] m-0 font-semibold" style={{ color: 'var(--accent-wax)' }}>
              {t.sheet.conditionsExitRule}
            </p>
            <div className="pt-1">
              <label className="wiz-label">{t.sheet.scars}</label>
              <input
                className="wiz-input"
                value={activeCharacter.scars}
                onChange={(e) => setField('scars', e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* LUCK, EXPERIENCE & ADVANCEMENT */}
        <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-1">
          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.sheet.luck}</h3>
            </div>
            <div className="wiz-card-body">
              <div className="flex gap-2.5 mb-2.5">
                {([0, 1, 2] as const).map((i) => (
                  <button
                    key={i}
                    type="button"
                    className={`wiz-btn flex-1 ${activeCharacter.luck[i] ? 'wiz-btn-gold' : ''}`}
                    onClick={() => toggleLuck(i)}
                    aria-pressed={activeCharacter.luck[i]}
                    aria-label={`Luck ${i + 1}`}
                  >
                    <Star size={18} fill={activeCharacter.luck[i] ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
              <p className="text-xs m-0" style={{ color: 'var(--ink-secondary)' }}>
                {t.sheet.luckRule}
              </p>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.sheet.experience}</h3>
            </div>
            <div className="wiz-card-body">
              <div className="grid grid-cols-4 gap-2 mb-2.5">
                {([0, 1, 2, 3] as const).map((i) => (
                  <button
                    key={i}
                    type="button"
                    className={`wiz-btn font-bold text-base ${activeCharacter.experience[i] ? 'wiz-btn-primary' : ''}`}
                    onClick={() => toggleXp(i)}
                    aria-pressed={activeCharacter.experience[i]}
                    aria-label={`Experience ${i + 1}`}
                  >
                    ◆
                  </button>
                ))}
              </div>
              <p className="text-xs m-0" style={{ color: 'var(--ink-secondary)' }}>
                {t.sheet.xpRule}
              </p>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.sheet.advancement}</h3>
            </div>
            <div className="wiz-card-body flex flex-col gap-2 text-xs">
              <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>{t.sheet.advancementRule}</p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeCharacter.advancements.upgradeTrait1}
                  onChange={(e) =>
                    setField('advancements', { ...activeCharacter.advancements, upgradeTrait1: e.target.checked })
                  }
                />
                <span>{t.sheet.advUpgradeTrait1}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeCharacter.advancements.upgradeTrait2}
                  onChange={(e) =>
                    setField('advancements', { ...activeCharacter.advancements, upgradeTrait2: e.target.checked })
                  }
                />
                <span>{t.sheet.advUpgradeTrait2}</span>
              </label>
              <div className="flex justify-between items-center gap-2 pt-1">
                <span>∞ {t.sheet.advLearnSpell}</span>
                <input
                  type="number"
                  min={0}
                  className="wiz-input w-16 text-center"
                  value={activeCharacter.advancements.learnSpellCount}
                  onChange={(e) =>
                    setField('advancements', {
                      ...activeCharacter.advancements,
                      learnSpellCount: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex justify-between items-center gap-2">
                <span>∞ {t.sheet.advAcquireObject}</span>
                <input
                  type="number"
                  min={0}
                  className="wiz-input w-16 text-center"
                  value={activeCharacter.advancements.acquireObjectCount}
                  onChange={(e) =>
                    setField('advancements', {
                      ...activeCharacter.advancements,
                      acquireObjectCount: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
              <div className="flex justify-between items-center gap-2">
                <span>∞ {t.sheet.advRegainLuck}</span>
                <input
                  type="number"
                  min={0}
                  className="wiz-input w-16 text-center"
                  value={activeCharacter.advancements.regainLuckCount}
                  onChange={(e) =>
                    setField('advancements', {
                      ...activeCharacter.advancements,
                      regainLuckCount: Number(e.target.value) || 0,
                    })
                  }
                />
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.sheet.friendsAndRivals}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-3">
            <div>
              <label className="wiz-label">{t.sheet.friend1}</label>
              <input
                className="wiz-input"
                value={activeCharacter.friends[0]}
                onChange={(e) => setField('friends', [e.target.value, activeCharacter.friends[1]])}
              />
            </div>
            <div>
              <label className="wiz-label">{t.sheet.friend2}</label>
              <input
                className="wiz-input"
                value={activeCharacter.friends[1]}
                onChange={(e) => setField('friends', [activeCharacter.friends[0], e.target.value])}
              />
            </div>
            <div>
              <label className="wiz-label">{t.sheet.rival}</label>
              <input
                className="wiz-input"
                value={activeCharacter.rival}
                onChange={(e) => setField('rival', e.target.value)}
              />
            </div>
            <p className="text-xs m-0" style={{ color: 'var(--ink-secondary)' }}>{t.sheet.friendsRule}</p>

            <div className="border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="wiz-label mb-2">{t.sheet.pet}</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="wiz-label">{t.sheet.petKind}</label>
                  <input
                    className="wiz-input"
                    value={activeCharacter.pet.kind}
                    onChange={(e) => setField('pet', { ...activeCharacter.pet, kind: e.target.value })}
                    placeholder={t.sheet.petKindExample}
                  />
                </div>
                <div>
                  <label className="wiz-label">{t.sheet.petName}</label>
                  <input
                    className="wiz-input"
                    value={activeCharacter.pet.name}
                    onChange={(e) => setField('pet', { ...activeCharacter.pet, name: e.target.value })}
                  />
                </div>
              </div>
              <p className="text-xs m-0 pt-2" style={{ color: 'var(--ink-secondary)' }}>{t.sheet.petRule}</p>
            </div>
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.sheet.magicalObjects}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-3">
            <div>
              <div className="wiz-label mb-2">{t.sheet.magicalObjects}</div>
              <form onSubmit={handleAddObject} className="flex gap-2 mb-2">
                <input
                  className="wiz-input"
                  value={newObject}
                  onChange={(e) => setNewObject(e.target.value)}
                  placeholder={t.sheet.addObjectPlaceholder}
                />
                <button type="submit" className="wiz-btn wiz-btn-sm wiz-btn-primary shrink-0">
                  {t.common.add}
                </button>
              </form>
              <div className="flex flex-wrap gap-1.5">
                {activeCharacter.magicalObjects.map((obj, idx) => (
                  <span key={`${obj}-${idx}`} className="wiz-pill">
                    <span>{obj}</span>
                    <button
                      type="button"
                      className="ml-1 font-bold opacity-70 hover:opacity-100 cursor-pointer"
                      onClick={() =>
                        setField(
                          'magicalObjects',
                          activeCharacter.magicalObjects.filter((_, i) => i !== idx)
                        )
                      }
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="wiz-card md:col-span-2 lg:col-span-1">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.sheet.knownSpells} ({knownSpellObjects.length})</h3>
            <Link to="/spells" className="text-xs font-semibold no-underline hover:underline" style={{ color: 'var(--accent-gold)' }}>
              {t.sheet.manageSpells} →
            </Link>
          </div>
          <div className="wiz-card-body flex flex-col gap-3">
            <div className="flex flex-wrap gap-1.5">
              {knownSpellObjects.map((sp) => (
                <span key={sp.id} className="wiz-pill">
                  {sp.name}
                </span>
              ))}
              {knownSpellObjects.length === 0 && (
                <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>—</span>
              )}
            </div>

            <div>
              <label className="wiz-label">{t.common.notes}</label>
              <textarea
                className="wiz-textarea"
                rows={4}
                value={activeCharacter.notes}
                onChange={(e) => setField('notes', e.target.value)}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
