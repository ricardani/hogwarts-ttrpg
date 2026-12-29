import React from 'react';
import { BASIC_MOVES, MAGIC_MOVES, type MoveDefinition } from '../../data/moves';
import { useI18n } from '../../i18n/LanguageContext';

const MoveCard: React.FC<{ move: MoveDefinition }> = ({ move }) => {
  const { bi } = useI18n();
  return (
    <article className="wiz-card">
      <div className="wiz-card-header">
        <h3 className="wiz-card-title">{bi(move.name)}</h3>
      </div>
      <div className="wiz-card-body flex flex-col gap-3 text-sm leading-relaxed">
        <p className="m-0 font-medium">{bi(move.trigger)}</p>
        {move.note && (
          <p className="m-0 text-xs italic" style={{ color: 'var(--ink-secondary)' }}>
            {bi(move.note)}
          </p>
        )}

        <div>
          <strong>{bi(move.outcomes.hit10Plus.summary)}</strong>
          {move.outcomes.hit10Plus.choices && (
            <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
              {move.outcomes.hit10Plus.choices.map((c, i) => (
                <li key={i}>{bi(c)}</li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <strong>{bi(move.outcomes.hit7To9.summary)}</strong>
          {move.outcomes.hit7To9.choices && (
            <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
              {move.outcomes.hit7To9.choices.map((c, i) => (
                <li key={i}>{bi(c)}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="font-medium" style={{ color: 'var(--accent-wax)' }}>
          {bi(move.outcomes.miss6Minus)}
        </div>

        {move.extraSections?.map((sec, idx) => (
          <div
            key={idx}
            className="mt-1 pt-3 border-t flex flex-col gap-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <strong className="font-display">{bi(sec.title)}</strong>
            {sec.body && <p className="m-0">{bi(sec.body)}</p>}
            {sec.hit10Plus && <p className="m-0">{bi(sec.hit10Plus.summary)}</p>}
            {sec.hit7To9 && (
              <div>
                <strong>{bi(sec.hit7To9.summary)}</strong>
                {sec.hit7To9.choices && (
                  <ul className="mt-1 mb-0 pl-5 list-disc space-y-0.5">
                    {sec.hit7To9.choices.map((c, i) => (
                      <li key={i}>{bi(c)}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {sec.miss6Minus && (
              <p className="m-0" style={{ color: 'var(--accent-wax)' }}>
                {bi(sec.miss6Minus)}
              </p>
            )}
          </div>
        ))}
      </div>
    </article>
  );
};

export const MovesPage: React.FC = () => {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-6">
      <section>
        <h2 className="font-display text-lg sm:text-xl font-bold mb-3">{t.moves.basicMoves}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {BASIC_MOVES.map((m) => (
            <MoveCard key={m.id} move={m} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg sm:text-xl font-bold mb-3">{t.moves.magicMoves}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {MAGIC_MOVES.map((m) => (
            <MoveCard key={m.id} move={m} />
          ))}
        </div>
      </section>
    </div>
  );
};
