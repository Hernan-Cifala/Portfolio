import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* The LinkedIn headline, split across the hero in its three parts:
            the role is the eyebrow, the proposition is the title, and the stack
            goes in the chips. The whole headline in the eyebrow was wider than
            the title on desktop and ran to 5-7 lines on mobile.
            ⚠️ The meta description and og:description in public/index.html
            carry their own wording — changing the copy here leaves them behind. */}
        <p className="hero-eyebrow">LowCode Web Developer</p>
        <h1 className="hero-title">Building systems that work for you.</h1>
        <p className="hero-subtitle">
          Remote since 2023, managing my own time. I look for the real problem
          and check my work before it goes live.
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
