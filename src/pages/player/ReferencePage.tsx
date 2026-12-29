import React, { useState } from 'react';
import { NAME_TABLES, SUBJECTS } from '../../data/creationTables';
import {
  GROUP_AGENDA,
  LOCATIONS,
  MAGICAL_CREATURES,
  MAGICAL_OBJECTS,
  YEARLY_EVENTS,
} from '../../data/quidditchAndSetting';
import { useI18n } from '../../i18n/LanguageContext';

export const ReferencePage: React.FC = () => {
  const { t, bi } = useI18n();
  const [objectSearch, setObjectSearch] = useState('');

  const filteredObjects = MAGICAL_OBJECTS.filter(
    (obj) =>
      obj.name.toLowerCase().includes(objectSearch.toLowerCase()) ||
      bi(obj.desc).toLowerCase().includes(objectSearch.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <section className="wiz-card">
        <div className="wiz-card-header">
          <h2 className="wiz-card-title">{t.reference.groupAgenda}</h2>
        </div>
        <div className="wiz-card-body grid grid-cols-1 md:grid-cols-3 gap-3">
          {GROUP_AGENDA.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl border"
              style={{
                backgroundColor: 'var(--bg-surface-muted)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <strong className="font-display text-sm">{bi(item.title)}</strong>
              <p className="m-0 mt-1 text-xs sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {bi(item.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="wiz-card">
        <div className="wiz-card-header">
          <h2 className="wiz-card-title">{t.reference.magicalObjects}</h2>
          <span className="wiz-pill">{filteredObjects.length}</span>
        </div>
        <div className="wiz-card-body flex flex-col gap-3">
          <input
            className="wiz-input"
            placeholder={t.common.search}
            value={objectSearch}
            onChange={(e) => setObjectSearch(e.target.value)}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm">
            {filteredObjects.map((obj) => (
              <div key={obj.name}>
                <strong>{obj.name}</strong> —{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>{bi(obj.desc)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.reference.locations}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-3 text-sm">
            <div>
              <strong className="font-display">Hogwarts & Grounds</strong>
              <p className="m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
                {LOCATIONS.hogwarts.join(' • ')}
              </p>
            </div>
            <div>
              <strong className="font-display">Hogsmeade</strong>
              <p className="m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
                {LOCATIONS.hogsmeade.join(' • ')}
              </p>
            </div>
            <div>
              <strong className="font-display">Diagon Alley, London</strong>
              <p className="m-0 mt-1" style={{ color: 'var(--ink-secondary)' }}>
                {LOCATIONS.diagonAlley.join(' • ')}
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-4 sm:gap-5">
          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.reference.yearlyEvents}</h3>
            </div>
            <div className="wiz-card-body">
              <ul className="m-0 pl-5 list-disc text-sm space-y-0.5">
                {YEARLY_EVENTS.map((ev, i) => (
                  <li key={i}>{bi(ev)}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="wiz-card">
            <div className="wiz-card-header">
              <h3 className="wiz-card-title">{t.reference.classes}</h3>
            </div>
            <div className="wiz-card-body grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <strong>{t.reference.coreClasses}</strong>
                <ul className="m-0 mt-1 pl-5 list-disc space-y-0.5">
                  {SUBJECTS.core.map((s) => (
                    <li key={s.roll}>{bi(s.name)}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>{t.reference.electives}</strong>
                <ul className="m-0 mt-1 pl-5 list-disc space-y-0.5">
                  {SUBJECTS.electives.map((s) => (
                    <li key={s.roll}>{bi(s.name)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.reference.magicalCreatures}</h3>
          </div>
          <div className="wiz-card-body text-sm" style={{ color: 'var(--ink-secondary)' }}>
            {MAGICAL_CREATURES.join(' • ')}
          </div>
        </section>

        <section className="wiz-card">
          <div className="wiz-card-header">
            <h3 className="wiz-card-title">{t.reference.names}</h3>
          </div>
          <div className="wiz-card-body flex flex-col gap-2 text-xs sm:text-sm">
            <div>
              <strong>Muggle Given Names:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>{NAME_TABLES.muggleGiven.join(', ')}</span>
            </div>
            <div>
              <strong>Wizard Given Names:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>{NAME_TABLES.wizardGiven.join(', ')}</span>
            </div>
            <div>
              <strong>Surnames:</strong>{' '}
              <span style={{ color: 'var(--ink-secondary)' }}>{NAME_TABLES.surnames.join(', ')}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
