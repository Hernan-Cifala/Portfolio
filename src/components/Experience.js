import React from 'react';

// Two positions at the same company, newest first, so the promotion shows.
// An entry without a description shows title, company and dates only.
const positions = [
  {
    title: 'Ssr. LowCode Developer',
    type: 'Part-time Remote',
    dates: 'November 2024 – Present',
    description:
      'In my role as a Semi-Senior LowCode Developer at Metódica, I build dynamic websites with Wix, automate workflows using Make, and develop intelligent chatbots through UChat. My focus is on streamlining processes and enhancing user engagement, helping clients achieve digital transformation efficiently and effectively.'
  },
  {
    title: 'Junior NoCode Developer',
    type: 'Part-time Remote',
    dates: 'November 2023 – November 2024',
    description: ''
  }
];

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <h2>Experience</h2>
      <div className="experience-content">
        {/* A list and not a run of labelled fields: title, company and dates
            read as what they are without a label in front. */}
        <ol className="experience-timeline">
          {positions.map((position) => (
            <li key={position.title} className="experience-item">
              <p className="experience-dates">{position.dates}</p>
              <h3>{position.title}</h3>
              <p className="experience-company">Metódica · {position.type}</p>
              {position.description && <p>{position.description}</p>}
            </li>
          ))}
        </ol>

        {/* Company Image Column */}
        <div className="experience-image">
          {/* The current brand mark, white on transparent: it sits on
              the page background as is, without the white plate the old logo
              needed. 720px wide for a 360px slot, so it stays sharp on a 2x screen. */}
          <img src={`${process.env.PUBLIC_URL}/images/Logo Metodica.webp`} alt="Metódica" width="720" height="122" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Experience;
