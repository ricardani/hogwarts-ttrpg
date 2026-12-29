import React from 'react';
import { Select } from '../../components/Select';
import { QUIDDITCH_MOVES, QUIDDITCH_RULES } from '../../data/quidditchAndSetting';
import { HOUSES } from '../../data/traitsAndConditions';
import {
  createDefaultQuidditchState,
  STORAGE_KEYS,
  useLocalStorageState,
} from '../../hooks/useTtrpgStore';
import { useI18n } from '../../i18n/LanguageContext';
import type { HouseId } from '../../types/ttrpg';

export const QuidditchPage: React.FC = () => {
  const { t, bi } = useI18n();
  const [quidditch, setQuidditch] = useLocalStorageState(
    STORAGE_KEYS.quidditch,
    createDefaultQuidditchState
  );

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h2 className="wiz-card-title">{t.quidditch.currentGame}</h2>
            <button
              type="button"
              className="wiz-btn wiz-btn-sm"
              onClick={() =>
                setQuidditch((prev) => ({ ...prev, currentScoreA: 0, currentScoreB: 0 }))
              }
            >
              {t.common.reset}
            </button>
          </div>
          <div className="wiz-card-body grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className="p-3 rounded-xl border flex flex-col gap-2"
              style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
            >
              <input
                className="wiz-input font-semibold"
                value={quidditch.currentTeamA}
                onChange={(e) => setQuidditch((p) => ({ ...p, currentTeamA: e.target.value }))}
              />
              <div className="flex items-stretch gap-2">
                <input
                  type="number"
                  className="wiz-input text-center font-bold"
                  value={quidditch.currentScoreA}
                  onChange={(e) =>
                    setQuidditch((p) => ({ ...p, currentScoreA: Number(e.target.value) || 0 }))
                  }
                />
                <button
                  type="button"
                  className="wiz-btn wiz-btn-sm wiz-btn-primary shrink-0"
                  onClick={() =>
                    setQuidditch((p) => ({ ...p, currentScoreA: p.currentScoreA + 10 }))
                  }
                >
                  +10
                </button>
                <button
                  type="button"
                  className="wiz-btn wiz-btn-sm wiz-btn-gold shrink-0"
                  onClick={() =>
                    setQuidditch((p) => ({ ...p, currentScoreA: p.currentScoreA + 150 }))
                  }
                >
                  +150
                </button>
              </div>
            </div>

            <div
              className="p-3 rounded-xl border flex flex-col gap-2"
              style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
            >
              <input
                className="wiz-input font-semibold"
                value={quidditch.currentTeamB}
                onChange={(e) => setQuidditch((p) => ({ ...p, currentTeamB: e.target.value }))}
              />
              <div className="flex items-stretch gap-2">
                <input
                  type="number"
                  className="wiz-input text-center font-bold"
                  value={quidditch.currentScoreB}
                  onChange={(e) =>
                    setQuidditch((p) => ({ ...p, currentScoreB: Number(e.target.value) || 0 }))
                  }
                />
                <button
                  type="button"
                  className="wiz-btn wiz-btn-sm wiz-btn-primary shrink-0"
                  onClick={() =>
                    setQuidditch((p) => ({ ...p, currentScoreB: p.currentScoreB + 10 }))
                  }
                >
                  +10
                </button>
                <button
                  type="button"
                  className="wiz-btn wiz-btn-sm wiz-btn-gold shrink-0"
                  onClick={() =>
                    setQuidditch((p) => ({ ...p, currentScoreB: p.currentScoreB + 150 }))
                  }
                >
                  +150
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h2 className="wiz-card-title">{t.quidditch.totals}</h2>
          </div>
          <div className="wiz-card-body flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HOUSES.map((h) => (
                <div key={h.id} className="flex items-center justify-between gap-2">
                  <strong className="font-display text-sm">{h.id}</strong>
                  <input
                    type="number"
                    className="wiz-input w-24 text-center"
                    value={quidditch.totals[h.id]}
                    onChange={(e) =>
                      setQuidditch((p) => ({
                        ...p,
                        totals: { ...p.totals, [h.id]: Number(e.target.value) || 0 },
                      }))
                    }
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="wiz-label">{t.quidditch.lastYearsWinner}</label>
              <Select
                value={quidditch.lastYearsWinner}
                onValueChange={(v) => setQuidditch((p) => ({ ...p, lastYearsWinner: v as HouseId | '' }))}
                options={[{ value: '', label: '—' }, ...HOUSES.map((h) => ({ value: h.id, label: h.id }))]}
              />
            </div>
          </div>
        </section>
      </div>

      <section className="wiz-card">
        <div className="wiz-card-header">
          <h3 className="wiz-card-title">{t.quidditch.season}</h3>
        </div>
        <div className="wiz-card-body grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quidditch.season.map((m, idx) => (
            <div
              key={m.id}
              className="p-3 rounded-xl border flex flex-col gap-2"
              style={{ backgroundColor: 'var(--bg-surface-muted)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex justify-between items-center gap-2">
                <strong className="font-display text-xs sm:text-sm">
                  {m.home} vs {m.away}
                </strong>
                <label className="text-xs flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={m.completed}
                    onChange={(e) =>
                      setQuidditch((p) => {
                        const next = [...p.season];
                        next[idx] = { ...m, completed: e.target.checked };
                        return { ...p, season: next };
                      })
                    }
                  />
                  {t.quidditch.completed}
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="wiz-input text-center"
                  value={m.homeScore}
                  onChange={(e) =>
                    setQuidditch((p) => {
                      const next = [...p.season];
                      next[idx] = { ...m, homeScore: Number(e.target.value) || 0 };
                      return { ...p, season: next };
                    })
                  }
                />
                <span>–</span>
                <input
                  type="number"
                  className="wiz-input text-center"
                  value={m.awayScore}
                  onChange={(e) =>
                    setQuidditch((p) => {
                      const next = [...p.season];
                      next[idx] = { ...m, awayScore: Number(e.target.value) || 0 };
                      return { ...p, season: next };
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.quidditch.rules}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-3 text-sm">
            <p className="m-0">{bi(QUIDDITCH_RULES.intro)}</p>
            <div>
              <strong>{t.quidditch.balls}</strong>
              <ul className="mt-1 mb-0 pl-5 list-disc space-y-1">
                {QUIDDITCH_RULES.balls.map((b, i) => (
                  <li key={i}>
                    <strong>{bi(b.name)}:</strong> {bi(b.desc)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <strong>{t.quidditch.positions}</strong>
              <ul className="mt-1 mb-0 pl-5 list-disc space-y-1">
                {QUIDDITCH_RULES.positions.map((p, i) => (
                  <li key={i}>
                    <strong>{bi(p.name)}:</strong> {bi(p.desc)}
                  </li>
                ))}
              </ul>
            </div>
            {QUIDDITCH_RULES.pitchAndCup.map((para, i) => (
              <p key={i} className="m-0">{bi(para)}</p>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-4">
          {QUIDDITCH_MOVES.map((mv) => (
            <section key={mv.id} className="wiz-card">
              <div className="wiz-card-header">
                <h3 className="wiz-card-title">{bi(mv.name)}</h3>
              </div>
              <div className="wiz-card-body flex flex-col gap-2.5 text-sm">
                <p className="m-0">{bi(mv.intro)}</p>
                <ul className="m-0 pl-5 list-disc space-y-0.5">
                  {mv.traits.map((tr, i) => (
                    <li key={i}>{bi(tr)}</li>
                  ))}
                </ul>
                <p className="m-0"><strong>{bi(mv.hit10Plus)}</strong></p>
                <div>
                  <strong>{bi(mv.hit7To9.summary)}</strong>
                  {mv.hit7To9.choices.length > 0 && (
                    <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
                      {mv.hit7To9.choices.map((c, i) => (
                        <li key={i}>{bi(c)}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <p className="m-0 font-medium" style={{ color: 'var(--accent-wax)' }}>
                  {bi(mv.miss6Minus)}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
