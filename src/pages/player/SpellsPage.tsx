import React, { useMemo, useState } from 'react';
import { SpellCategoryIcon } from '../../components/SpellCategoryIcon';
import { Select } from '../../components/Select';
import { SPELL_CATEGORIES, SPELL_RULES, SPELLS } from '../../data/spells';
import { useCharactersStore } from '../../hooks/useTtrpgStore';
import { useI18n } from '../../i18n/LanguageContext';
import type { SpellCategory } from '../../types/ttrpg';

export const SpellsPage: React.FC = () => {
  const { t, bi } = useI18n();
  const { activeCharacter, updateActiveCharacter } = useCharactersStore();
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [knownOnly, setKnownOnly] = useState(false);

  const toggleSpell = (spellId: string) => {
    updateActiveCharacter((prev) => {
      const exists = prev.knownSpells.includes(spellId);
      return {
        ...prev,
        knownSpells: exists
          ? prev.knownSpells.filter((id) => id !== spellId)
          : [...prev.knownSpells, spellId],
      };
    });
  };

  const years = [1, 2, 3, 4, 5, 6, 7, 'unforgivable'] as const;

  const filteredSpells = useMemo(() => {
    return SPELLS.filter((sp) => {
      if (yearFilter !== 'all' && String(sp.year) !== yearFilter) return false;
      if (categoryFilter !== 'all' && sp.category !== categoryFilter) return false;
      if (knownOnly && !activeCharacter.knownSpells.includes(sp.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return sp.name.toLowerCase().includes(q) || bi(sp.subtitle).toLowerCase().includes(q);
      }
      return true;
    });
  }, [yearFilter, categoryFilter, knownOnly, search, activeCharacter.knownSpells, bi]);

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <section className="wiz-card">
        <div className="wiz-card-header">
          <h2 className="wiz-card-title">{t.spells.title}</h2>
          <span className="wiz-pill">{activeCharacter.name || t.sheet.title}</span>
        </div>
        <div className="wiz-card-body grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] gap-2.5 items-center">
          <input
            className="wiz-input"
            placeholder={t.common.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={yearFilter}
            onValueChange={setYearFilter}
            options={[
              { value: 'all', label: t.common.all },
              ...[1, 2, 3, 4, 5, 6, 7].map((y) => ({ value: String(y), label: `${t.spells.yearLabel} ${y}` })),
              { value: 'unforgivable', label: t.spells.unforgivable },
            ]}
          />
          <Select
            value={categoryFilter}
            onValueChange={setCategoryFilter}
            options={[
              { value: 'all', label: t.common.all },
              ...(Object.keys(SPELL_CATEGORIES) as SpellCategory[]).map((cat) => ({
                value: cat,
                label: bi(SPELL_CATEGORIES[cat]),
              })),
            ]}
          />
          <label className="flex items-center gap-2 text-sm font-medium cursor-pointer px-2 py-2">
            <input
              type="checkbox"
              checked={knownOnly}
              onChange={(e) => setKnownOnly(e.target.checked)}
              className="w-4 h-4 accent-[#841f1f]"
            />
            <span>{t.spells.knownOnly}</span>
          </label>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {years.map((yr) => {
          const list = filteredSpells.filter((s) => s.year === yr);
          if (list.length === 0) return null;
          return (
            <section key={String(yr)} className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">
                  {yr === 'unforgivable' ? t.spells.unforgivable : `${t.spells.yearLabel} ${yr}`}
                </h3>
                <span className="wiz-pill">{list.length}</span>
              </div>
              <div className="wiz-card-body flex flex-col gap-1.5">
                {list.map((sp) => {
                  const known = activeCharacter.knownSpells.includes(sp.id);
                  return (
                    <label
                      key={sp.id}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-pointer transition border ${
                        known
                          ? 'border-amber-500/40 bg-amber-500/10'
                          : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={known}
                        onChange={() => toggleSpell(sp.id)}
                        className="w-4 h-4 accent-[#841f1f] shrink-0"
                      />
                      <SpellCategoryIcon category={sp.category} size={15} />
                      <span className="text-sm leading-snug">
                        <strong>{sp.name}</strong>
                        {sp.footnote ?? ''} —{' '}
                        <span style={{ color: 'var(--ink-secondary)' }}>{bi(sp.subtitle)}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.spells.spellsAndConditions}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2 text-xs sm:text-sm">
            {SPELL_RULES.spellsAndConditions.map((rule, idx) => (
              <p key={idx} className="m-0">{bi(rule)}</p>
            ))}
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.spells.learningSpells}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2 text-xs sm:text-sm">
            {SPELL_RULES.learningSpells.map((rule, idx) => (
              <p key={idx} className="m-0">{bi(rule)}</p>
            ))}
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.spells.unforgivable}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2 text-xs sm:text-sm">
            {SPELL_RULES.unforgivableCurses.map((rule, idx) => (
              <p key={idx} className="m-0">{bi(rule)}</p>
            ))}
            <div className="border-t pt-2 flex flex-col gap-1 text-xs" style={{ borderColor: 'var(--border-hairline)', color: 'var(--ink-secondary)' }}>
              <p className="m-0">{bi(SPELL_RULES.footnotes['*'])}</p>
              <p className="m-0">{bi(SPELL_RULES.footnotes['**'])}</p>
              <p className="m-0">{bi(SPELL_RULES.footnotes['***'])}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
