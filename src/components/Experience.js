import React from 'react';
import { useLanguage } from '../i18n';

// Every position at the same company, newest first. One entry per title: the
// site used to show a single entry that paired the latest title with the first
// start date, which hid the promotions. Title, type, dates and description live
// in the dictionaries under these ids; a description is a list of paragraphs.
const positionIds = ['aiAutomation', 'ssrLowCode', 'juniorNoCode'];

const Experience = () => {
  const { t } = useLanguage();
  return (
    <section className="experience-section" id="experience">
      <h2>{t.experience.heading}</h2>
      <div className="experience-content">
        {/* A list and not a run of labelled fields: title, company and dates
            read as what they are without a label in front. */}
        <ol className="experience-timeline">
          {positionIds.map((id) => {
            const position = t.experience.positions[id];
            return (
              <li key={id} className="experience-item">
                <p className="experience-dates">{position.dates}</p>
                <h3>{position.title}</h3>
                <p className="experience-company">Metódica · {position.type}</p>
                {position.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </li>
            );
          })}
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
