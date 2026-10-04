import React from 'react';

// Every position at the same company, newest first. One entry per title: the
// site used to show a single entry that paired the latest title with the first
// start date, which hid the promotions. A description is a list of paragraphs.
const positions = [
  {
    title: 'AI Automation Developer',
    type: 'Part-time Remote',
    dates: 'November 2026 – Present',
    description: [
      'Automations and development with AI at the core, built entirely with Claude Code.'
    ]
  },
  {
    title: 'Ssr. LowCode Developer',
    type: 'Part-time Remote',
    dates: 'November 2024 – October 2026',
    description: [
      'Wix Studio and Velo sites, Make automations including an AI invoice pipeline, and AI-augmented development with Claude Code since June 2026.'
    ]
  },
  {
    title: 'Junior NoCode Developer',
    type: 'Part-time Remote',
    dates: 'November 2023 – October 2024',
    description: [
      'Wix sites built from Figma, Make automations across Notion and third-party APIs, and UChat flows for WhatsApp messaging and error reporting, still in use.'
    ]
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
              {position.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </li>
          ))}
        </ol>

        {/* Company Image Column */}
        <div className="experience-image">
          {/* The current brand mark, white on transparent: it sits on
              the page background as is, without the white plate the old logo
              needed. 720px wide: sharp at 1x, and at 1.5x of its 480px slot. */}
          <img src={`${process.env.PUBLIC_URL}/images/Logo Metodica.webp`} alt="Metódica" width="720" height="122" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Experience;
