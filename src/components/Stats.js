import React from 'react';

// Every figure is a floor ("25+"), so it stays true as time passes.
const stats = [
  { value: '25+', label: 'Wix sites delivered since 2023' },
  { value: '2+', label: 'Years of automations running live' },
  { value: '20+', label: 'Site demos built with an AI pipeline' },
  { value: '10+', label: 'Automated checks for websites and code' },
];

const Stats = () => {
  return (
    // Its own block after the hero and not inside it: the hero sticks to the
    // top while the page slides over it, so anything that pushes it past the
    // viewport height would be covered before it could be read.
    <div className="stats-section">
      {/* role="list" because list-style: none makes Safari stop announcing
          a <ul> as a list. */}
      <ul className="stats-list" role="list" aria-label="In numbers">
        {stats.map(({ value, label }) => (
          <li key={label} className="stat">
            <span className="stat-value">{value}</span>
            <span className="stat-label">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Stats;
