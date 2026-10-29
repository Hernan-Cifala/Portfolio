import React from 'react';
import { useLanguage } from '../i18n';

// Every figure is a floor ("25+"), so it stays true as time passes. The labels
// live in the dictionaries under the same ids.
const stats = [
  { id: 'wixSites', value: '25+' },
  { id: 'automations', value: '2+' },
  { id: 'demos', value: '20+' },
  { id: 'checks', value: '10+' },
];

const Stats = () => {
  const { t } = useLanguage();
  return (
    // Its own block after the hero and not inside it: the hero sticks to the
    // top while the page slides over it, so anything that pushes it past the
    // viewport height would be covered before it could be read.
    <div className="stats-section">
      {/* role="list" because list-style: none makes Safari stop announcing
          a <ul> as a list. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
      <ul className="stats-list" role="list" aria-label={t.stats.label}>
        {stats.map(({ id, value }) => (
          <li key={id} className="stat">
            <span className="stat-value">{value}</span>
            <span className="stat-label">{t.stats.items[id]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Stats;
