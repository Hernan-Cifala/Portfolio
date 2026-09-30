import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* The four pieces of the hero: eyebrow, claim, one line of support,
            and two calls to action. The claim also lives in the meta description
            and og:description: changing it here leaves those two behind. */}
        {/* The headline, split across the hero in its three parts: the role is
            the eyebrow, the proposition belongs in the title, and the stack goes
            in the chips. The whole headline would not fit the eyebrow: wider than
            the title on desktop, 5-7 lines on mobile. */}
        <p className="hero-eyebrow">LowCode Web Developer</p>
        <h1 className="hero-title">
          Hernán Cifalá builds systems that run themselves.
        </h1>
        <p className="hero-subtitle">
          Wix Studio, Make and LLM agents — put together so a small team works like a bigger one.
        </p>
        {/* role="list" because list-style: none makes Safari stop announcing
            a <ul> as a list. */}
        <ul className="hero-chips" role="list" aria-label="Main stack">
          <li><span className="hero-chip">Wix Studio</span></li>
          <li><span className="hero-chip">Make</span></li>
          <li><span className="hero-chip">Claude Code</span></li>
        </ul>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">See the work</a>
          <a className="btn btn-secondary" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
