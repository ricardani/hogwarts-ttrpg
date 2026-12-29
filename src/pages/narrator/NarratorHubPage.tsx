import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Select } from '../../components/Select';
import {
  HOGWARTS_PRINCIPLES,
  HOUSE_POINTS_GUIDE,
  HOW_TO_PLAY_SECTIONS,
  NARRATOR_MOVES,
  NARRATOR_PRINCIPLES,
  NON_PLAYER_POINTS_TABLE,
  SERIOUS_CONSEQUENCES,
} from '../../data/narratorData';
import { GROUP_AGENDA } from '../../data/quidditchAndSetting';
import { HOUSES } from '../../data/traitsAndConditions';
import {
  createDefaultNarratorState,
  STORAGE_KEYS,
  useLocalStorageState,
} from '../../hooks/useTtrpgStore';
import { useI18n } from '../../i18n/LanguageContext';
import type { BilingualList, BilingualText, HouseId } from '../../types/ttrpg';

export const NarratorHubPage: React.FC = () => {
  const { t, bi, lang } = useI18n();
  const [tab, setTab] = useState<'notes' | 'reference' | 'howtoplay'>('notes');
  const [notes, setNotes] = useLocalStorageState(STORAGE_KEYS.narrator, createDefaultNarratorState);
  const [newMystery, setNewMystery] = useState('');

  const addMystery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMystery.trim()) return;
    setNotes((p) => ({
      ...p,
      mysteries: [
        ...p.mysteries,
        { id: crypto.randomUUID(), question: newMystery.trim(), solved: false, answer: '' },
      ],
      updatedAt: new Date().toISOString(),
    }));
    setNewMystery('');
  };

  const addNpc = () => {
    setNotes((p) => ({
      ...p,
      narratorCharacters: [
        ...p.narratorCharacters,
        { id: crypto.randomUUID(), name: '', role: '', feature: '' },
      ],
    }));
  };

  const addThreat = () => {
    setNotes((p) => ({
      ...p,
      threats: [
        ...p.threats,
        { id: crypto.randomUUID(), title: '', whosInvolved: '', whatsAtStake: '', nextStep: '' },
      ],
    }));
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="sticky top-14 sm:top-16 z-30 -mx-3 sm:-mx-6 px-3 sm:px-6 py-2 backdrop-blur-md border-b" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}>
        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:gap-2">
          {(
            [
              ['notes', t.narrator.tabNotes],
              ['reference', t.narrator.tabReference],
              ['howtoplay', t.narrator.tabHowToPlay],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`wiz-btn wiz-btn-sm min-w-0 px-1 sm:px-3 text-[0.78rem] sm:text-[0.85rem] truncate ${tab === key ? 'wiz-btn-primary' : ''}`}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="wiz-card" style={{ borderTop: '3px solid var(--accent-wax)' }}>
        <div className="wiz-card-header flex-wrap">
          <h2 className="wiz-card-title">{t.narrator.title}</h2>
          <span className="text-xs font-semibold" style={{ color: 'var(--accent-gold)' }}>
            {t.narrator.subtitle}
          </span>
        </div>
      </section>

      {tab === 'notes' && (
        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            <section className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{t.narrator.storyYear} & {t.narrator.mainCharacters}</h3>
              </div>
              <div className="wiz-card-body flex flex-col gap-3">
                <div>
                  <label className="wiz-label">{t.narrator.storyYear}</label>
                  <input
                    className="wiz-input"
                    value={notes.year}
                    onChange={(e) => setNotes((p) => ({ ...p, year: e.target.value }))}
                    placeholder={t.narrator.storyYearExample}
                  />
                </div>
                {notes.mainCharacters.map((mc, idx) => (
                  <div key={mc.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      className="wiz-input"
                      placeholder={t.sheet.name}
                      value={mc.name}
                      onChange={(e) =>
                        setNotes((p) => {
                          const next = [...p.mainCharacters];
                          next[idx] = { ...mc, name: e.target.value };
                          return { ...p, mainCharacters: next };
                        })
                      }
                    />
                    <input
                      className="wiz-input"
                      placeholder={t.sheet.house}
                      value={mc.house}
                      onChange={(e) =>
                        setNotes((p) => {
                          const next = [...p.mainCharacters];
                          next[idx] = { ...mc, house: e.target.value };
                          return { ...p, mainCharacters: next };
                        })
                      }
                    />
                    <input
                      className="wiz-input"
                      placeholder={t.sheet.year}
                      value={mc.year}
                      onChange={(e) =>
                        setNotes((p) => {
                          const next = [...p.mainCharacters];
                          next[idx] = { ...mc, year: e.target.value };
                          return { ...p, mainCharacters: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{t.narrator.housePoints}</h3>
              </div>
              <div className="wiz-card-body flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {HOUSES.map((h) => (
                    <div key={h.id} className="flex justify-between items-center gap-2">
                      <strong className="font-display text-sm">{h.id}</strong>
                      <input
                        type="number"
                        className="wiz-input w-24 text-center"
                        value={notes.housePoints[h.id]}
                        onChange={(e) =>
                          setNotes((p) => ({
                            ...p,
                            housePoints: { ...p.housePoints, [h.id]: Number(e.target.value) || 0 },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="wiz-label">{t.narrator.nonPlayerPoints}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {NON_PLAYER_POINTS_TABLE.map((row) => (
                      <span key={row.roll} className="wiz-pill">
                        {row.roll}: {row.points}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="wiz-label">{t.quidditch.lastYearsWinner}</label>
                  <Select
                    value={notes.lastYearsWinner}
                    onValueChange={(v) => setNotes((p) => ({ ...p, lastYearsWinner: v as HouseId | '' }))}
                    options={[{ value: '', label: '—' }, ...HOUSES.map((h) => ({ value: h.id, label: h.id }))]}
                  />
                </div>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            <section className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{t.narrator.mysteries}</h3>
              </div>
              <div className="wiz-card-body flex flex-col gap-2.5">
                <form onSubmit={addMystery} className="flex gap-2">
                  <input
                    className="wiz-input"
                    placeholder={t.narrator.addMystery}
                    value={newMystery}
                    onChange={(e) => setNewMystery(e.target.value)}
                  />
                  <button type="submit" className="wiz-btn wiz-btn-sm wiz-btn-primary shrink-0">
                    {t.common.add}
                  </button>
                </form>
                {notes.mysteries.map((m, idx) => (
                  <div
                    key={m.id}
                    className="p-2.5 rounded-xl border flex justify-between items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
                  >
                    <label className="flex items-center gap-2 flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={m.solved}
                        onChange={(e) =>
                          setNotes((p) => {
                            const next = [...p.mysteries];
                            next[idx] = { ...m, solved: e.target.checked };
                            return { ...p, mysteries: next };
                          })
                        }
                      />
                      <span className={`text-sm font-medium ${m.solved ? 'line-through opacity-60' : ''}`}>
                        {m.question}
                      </span>
                    </label>
                    <button
                      type="button"
                      className="wiz-btn wiz-btn-sm"
                      onClick={() =>
                        setNotes((p) => ({
                          ...p,
                          mysteries: p.mysteries.filter((item) => item.id !== m.id),
                        }))
                      }
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{t.narrator.narratorCharacters}</h3>
                <button type="button" className="wiz-btn wiz-btn-sm wiz-btn-gold" onClick={addNpc}>
                  <Plus size={14} /> {t.common.add}
                </button>
              </div>
              <div className="wiz-card-body flex flex-col gap-2.5">
                {notes.narratorCharacters.map((npc, idx) => (
                  <div key={npc.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center">
                    <input
                      className="wiz-input"
                      placeholder={t.sheet.name}
                      value={npc.name}
                      onChange={(e) =>
                        setNotes((p) => {
                          const next = [...p.narratorCharacters];
                          next[idx] = { ...npc, name: e.target.value };
                          return { ...p, narratorCharacters: next };
                        })
                      }
                    />
                    <input
                      className="wiz-input"
                      placeholder={t.narrator.npcRole}
                      value={npc.role}
                      onChange={(e) =>
                        setNotes((p) => {
                          const next = [...p.narratorCharacters];
                          next[idx] = { ...npc, role: e.target.value };
                          return { ...p, narratorCharacters: next };
                        })
                      }
                    />
                    <div className="flex gap-1.5">
                      <input
                        className="wiz-input"
                        placeholder={t.narrator.npcFeature}
                        value={npc.feature}
                        onChange={(e) =>
                          setNotes((p) => {
                            const next = [...p.narratorCharacters];
                            next[idx] = { ...npc, feature: e.target.value };
                            return { ...p, narratorCharacters: next };
                          })
                        }
                      />
                      <button
                        type="button"
                        className="wiz-btn wiz-btn-sm shrink-0"
                        onClick={() =>
                          setNotes((p) => ({
                            ...p,
                            narratorCharacters: p.narratorCharacters.filter((x) => x.id !== npc.id),
                          }))
                        }
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.threats}</h3>
              <button type="button" className="wiz-btn wiz-btn-sm wiz-btn-gold" onClick={addThreat}>
                <Plus size={14} /> {t.common.add}
              </button>
            </div>
            <div className="wiz-card-body grid grid-cols-1 md:grid-cols-2 gap-3">
              {notes.threats.map((th, idx) => (
                <div
                  key={th.id}
                  className="p-3 rounded-xl border flex flex-col gap-2"
                  style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
                >
                  <input
                    className="wiz-input"
                    placeholder={t.narrator.threatTitle}
                    value={th.title}
                    onChange={(e) =>
                      setNotes((p) => {
                        const next = [...p.threats];
                        next[idx] = { ...th, title: e.target.value };
                        return { ...p, threats: next };
                      })
                    }
                  />
                  <input
                    className="wiz-input"
                    placeholder={t.narrator.whosInvolved}
                    value={th.whosInvolved}
                    onChange={(e) =>
                      setNotes((p) => {
                        const next = [...p.threats];
                        next[idx] = { ...th, whosInvolved: e.target.value };
                        return { ...p, threats: next };
                      })
                    }
                  />
                  <input
                    className="wiz-input"
                    placeholder={t.narrator.whatsAtStake}
                    value={th.whatsAtStake}
                    onChange={(e) =>
                      setNotes((p) => {
                        const next = [...p.threats];
                        next[idx] = { ...th, whatsAtStake: e.target.value };
                        return { ...p, threats: next };
                      })
                    }
                  />
                  <input
                    className="wiz-input"
                    placeholder={t.narrator.nextStep}
                    value={th.nextStep}
                    onChange={(e) =>
                      setNotes((p) => {
                        const next = [...p.threats];
                        next[idx] = { ...th, nextStep: e.target.value };
                        return { ...p, threats: next };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.sessionNotes}</h3>
            </div>
            <div className="wiz-card-body">
              <textarea
                className="wiz-textarea"
                rows={5}
                value={notes.sessionNotes}
                onChange={(e) => setNotes((p) => ({ ...p, sessionNotes: e.target.value }))}
              />
            </div>
          </section>
        </div>
      )}

      {tab === 'reference' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.narratorPrinciples}</h3>
            </div>
            <div className="wiz-card-body">
              <ul className="m-0 pl-5 list-disc text-sm space-y-1">
                {NARRATOR_PRINCIPLES.map((p, i) => (
                  <li key={i}>{bi(p)}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.hogwartsPrinciples}</h3>
            </div>
            <div className="wiz-card-body">
              <ul className="m-0 pl-5 list-disc text-sm space-y-1">
                {HOGWARTS_PRINCIPLES.map((p, i) => (
                  <li key={i}>{bi(p)}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.narratorMoves}</h3>
            </div>
            <div className="wiz-card-body flex flex-col gap-3 text-sm">
              <div>
                <strong>{t.narrator.generalMoves}</strong>
                <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
                  {NARRATOR_MOVES.general.map((m, i) => <li key={i}>{bi(m)}</li>)}
                </ul>
              </div>
              <div>
                <strong>{t.narrator.characterMoves}</strong>
                <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
                  {NARRATOR_MOVES.character.map((m, i) => <li key={i}>{bi(m)}</li>)}
                </ul>
              </div>
              <div>
                <strong>{t.narrator.storyMoves}</strong>
                <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
                  {NARRATOR_MOVES.story.map((m, i) => <li key={i}>{bi(m)}</li>)}
                </ul>
              </div>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.narrator.seriousConsequences}</h3>
            </div>
            <div className="wiz-card-body flex flex-col gap-3 text-sm">
              <ul className="m-0 pl-5 list-disc space-y-1">
                {SERIOUS_CONSEQUENCES.map((c, i) => <li key={i}>{bi(c)}</li>)}
              </ul>
              <div className="border-t pt-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                <strong>{t.narrator.housePointsGuide}</strong>
                {HOUSE_POINTS_GUIDE.map((tier, i) => (
                  <div key={i} className="mt-1.5">
                    <em>{bi(tier.tier)}</em>
                    <ul className="mt-0.5 mb-0 pl-5 list-disc">
                      {tier.examples.map((ex, j) => <li key={j}>{bi(ex)}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="border-t pt-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                <strong>{t.narrator.exitingStory}</strong>
                <p className="m-0 mt-1">{t.narrator.exitingStoryBody}</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {tab === 'howtoplay' && (
        <div className="flex flex-col gap-4">
          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.reference.groupAgenda}</h3>
            </div>
            <div className="wiz-card-body grid grid-cols-1 md:grid-cols-3 gap-3">
              {GROUP_AGENDA.map((item, i) => (
                <div key={i}>
                  <strong>{bi(item.title)}</strong>
                  <p className="m-0 mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>{bi(item.desc)}</p>
                </div>
              ))}
            </div>
          </section>
          {HOW_TO_PLAY_SECTIONS.map((sec, idx) => (
            <section key={idx} className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{bi(sec.title)}</h3>
              </div>
              <div className="wiz-card-body flex flex-col gap-2 text-sm">
                {sec.paragraphs.map((p, j) =>
                  Array.isArray(p[lang]) ? (
                    <ul key={j} className="m-0 pl-5 list-disc flex flex-col gap-1.5">
                      {(p as BilingualList)[lang].map((item, k) => (
                        <li key={k}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j} className="m-0">{bi(p as BilingualText)}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
