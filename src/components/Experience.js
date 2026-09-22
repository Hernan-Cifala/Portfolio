import React from 'react';

const Experience = () => {
  return (
    <section className="experience-section" id="growth">
      <h2>Experience</h2>
      <div className="experience-content">
        {/* Text Content Column */}
        <div className="experience-text">
          <h3>Ssr. LowCode Developer</h3>
          <p><strong>Company:</strong> Metódica</p>
          <p><strong>Type:</strong> Part-time Remote</p>
          <p><strong>Duration:</strong> November 2023 – Present</p>
          <p>
            <strong>Description:</strong> In my role as a Semi-Senior LowCode Developer at Metódica, I build dynamic websites with Wix, automate workflows using Make, and develop intelligent chatbots through UChat. My focus is on streamlining processes and enhancing user engagement, helping clients achieve digital transformation efficiently and effectively.
          </p>
        </div>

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
