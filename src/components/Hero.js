import React from 'react';
import { useLanguage } from '../i18n';

const Hero = () => {
  const { t } = useLanguage();
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* The LinkedIn headline, split across the hero in its three parts:
            the role is the eyebrow, the proposition is the title, and the stack
            goes in the chips. The whole headline in the eyebrow was wider than
            the title on desktop and ran to 5-7 lines on mobile.
            ⚠️ The meta description and og:description in public/index.html
            carry their own wording — changing the copy here leaves them behind. */}
        <p className="hero-eyebrow">{t.hero.eyebrow}</p>
        <h1 className="hero-title">{t.hero.title}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        {/* role="list" because list-style: none makes Safari stop announcing
            a <ul> as a list. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul className="hero-chips" role="list" aria-label={t.hero.chipsLabel}>
          <li><span className="hero-chip">Wix Studio</span></li>
          <li><span className="hero-chip">Make</span></li>
          <li><span className="hero-chip">Claude Code</span></li>
        </ul>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">{t.hero.primaryAction}</a>
          <a className="btn btn-secondary" href="#contact">{t.hero.secondaryAction}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
