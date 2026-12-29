import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Select } from '../../components/Select';
import {
  FRIENDS_RIVALS_QUESTIONS,
  HERITAGE_OPTIONS,
  PET_OPTIONS,
  TRAIT_ARRAY,
  YEARS,
} from '../../data/creationTables';
import { HOUSES, TRAITS } from '../../data/traitsAndConditions';
import { createEmptyCharacter, useCharactersStore } from '../../hooks/useTtrpgStore';
import { useI18n } from '../../i18n/LanguageContext';
import type { CharacterSheet, HouseId, TraitKey } from '../../types/ttrpg';

export const CharacterCreatorPage: React.FC = () => {
  const { t, bi } = useI18n();
  const navigate = useNavigate();
  const { addCharacter } = useCharactersStore();

  const [draft, setDraft] = useState<CharacterSheet>(() => ({
    ...createEmptyCharacter(),
    traits: { bravery: 1, cunning: 0, intellect: 1, loyalty: -1, magic: 2 },
  }));

  const handleApply = () => {
    const finalChar: CharacterSheet = {
      ...draft,
      id: crypto.randomUUID(),
      updatedAt: new Date().toISOString(),
    };
    if (finalChar.house) {
      const houseObj = HOUSES.find((h) => h.id === finalChar.house);
      if (houseObj) {
        finalChar.traits = {
          ...finalChar.traits,
          [houseObj.trait]: Math.min(3, finalChar.traits[houseObj.trait] + 1),
        };
      }
    }
    addCharacter(finalChar);
    navigate('/');
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <section className="wiz-card">
        <div className="wiz-card-header flex-wrap">
          <h2 className="wiz-card-title">{t.create.title}</h2>
          <button type="button" className="wiz-btn wiz-btn-sm wiz-btn-gold w-full sm:w-auto" onClick={handleApply}>
            <Sparkles size={14} /> {t.create.applyToSheet}
          </button>
        </div>
        <div className="wiz-card-body">
          <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>{t.create.subtitle}</p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step1}</h3>
          </div>
          <div className="wiz-card-body">
            <Select
              value={draft.year}
              onValueChange={(v) => setDraft((p) => ({ ...p, year: v }))}
              options={YEARS.map((y) => ({ value: y.en, label: bi(y) }))}
            />
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step4}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2">
            {HERITAGE_OPTIONS.map((h) => (
              <label key={h.value} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="heritage"
                  checked={draft.heritage === h.value}
                  onChange={() =>
                    setDraft((p) => ({
                      ...p,
                      heritage: h.value,
                      experience: [h.xp >= 1, h.xp >= 2, h.xp >= 3, h.xp >= 4],
                    }))
                  }
                />
                <span><strong>{h.rolls}:</strong> {bi(h.label)}</span>
              </label>
            ))}
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step6}</h3>
          </div>
          <div className="wiz-card-body">
            <p className="m-0 text-sm" style={{ color: 'var(--ink-secondary)' }}>{t.create.step6Note}</p>
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step7}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2.5">
            <p className="m-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>{t.create.step7Note}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TRAITS.map((tr) => (
                <div key={tr.key} className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{bi(tr.name)}</span>
                  <Select
                    className="w-24"
                    value={String(draft.traits[tr.key])}
                    onValueChange={(v) =>
                      setDraft((p) => ({
                        ...p,
                        traits: { ...p.traits, [tr.key as TraitKey]: Number(v) },
                      }))
                    }
                    options={Array.from(new Set(TRAIT_ARRAY)).map((val) => ({
                      value: String(val),
                      label: val >= 0 ? `+${val}` : String(val),
                    }))}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step8}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-3">
            <input
              className="wiz-input"
              value={draft.name}
              onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
              placeholder={t.sheet.name}
            />
            <div>
              <div className="wiz-label">{t.create.step9}</div>
              <Select
                value={draft.pet.kind}
                onValueChange={(v) => setDraft((p) => ({ ...p, pet: { ...p.pet, kind: v } }))}
                options={[
                  { value: '', label: '—' },
                  ...PET_OPTIONS.map((pet) => ({
                    value: bi(pet.kind),
                    label: `${pet.rolls}. ${bi(pet.kind)} (${bi(pet.note)})`,
                  })),
                ]}
              />
            </div>
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.create.step10}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2.5">
            <Select
              value={draft.house}
              onValueChange={(v) => setDraft((p) => ({ ...p, house: v as HouseId | '' }))}
              placeholder={t.sheet.selectHouse}
              options={HOUSES.map((h) => ({ value: h.id, label: `${h.id} (${bi(h.bonusLabel)})` }))}
            />
            <p className="m-0 text-xs" style={{ color: 'var(--ink-secondary)' }}>{t.create.step10Note}</p>
            <div className="wiz-label">{t.create.step12}</div>
            <input
              className="wiz-input"
              value={draft.patronus}
              onChange={(e) => setDraft((p) => ({ ...p, patronus: e.target.value }))}
              placeholder={t.sheet.patronus}
            />
          </div>
        </section>
      </div>

      <section className="wiz-card">
        <div className="wiz-card-header">
          <h3 className="wiz-card-title">{t.create.step11}</h3>
        </div>
        <div className="wiz-card-body grid grid-cols-1 md:grid-cols-2 gap-3">
          {HOUSES.map((h) => (
            <div
              key={h.id}
              className="p-3 rounded-xl border"
              style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
            >
              <strong className="font-display text-sm">{h.id}</strong>
              <ol className="m-0 mt-1.5 pl-5 text-xs sm:text-sm space-y-1">
                {FRIENDS_RIVALS_QUESTIONS[h.id].map((q) => (
                  <li key={q.roll}>
                    {bi(q.text)} <strong>({q.type})</strong>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
