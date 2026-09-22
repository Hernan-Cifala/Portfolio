import React from 'react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* The four pieces of the hero: eyebrow, claim, one line of support,
            and two calls to action. The claim also lives in the meta description
            and og:description: changing it here leaves those two behind. */}
        <p className="hero-eyebrow">Low-code · Automation · AI</p>
        <h1 className="hero-title">
          Hernán Cifalá builds systems that run themselves.
        </h1>
        <p className="hero-subtitle">
          Wix Studio, Make and LLM agents — put together so a small team works like a bigger one.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">See the work</a>
          <a className="btn btn-secondary" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
