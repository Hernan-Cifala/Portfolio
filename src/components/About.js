import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const About = () => {
  return (
    <section className="about-me" id='about'>
      <h2>About</h2>
      <div className="about-me-content">
        {/* Profile Image Column */}
        <div className="about-me-image">
          {/* Intrinsic dimensions declared so the browser reserves the space
              before the file arrives: without them the text below shifts when
              the image lands (CLS). The CSS still controls the rendered size. */}
          {/* 500x500 for a 250px slot: the previous file was 288px and looked
              soft on a 2x screen. Same shot LinkedIn uses, so both surfaces show
              the same face. */}
          {/* PUBLIC_URL and not a relative path: "images/..." resolves against the
              address bar, so at /Portfolio without the trailing slash it asked for
              /images/ and got the HTML page back. Production hid it because GitHub
              Pages adds the slash; the dev server does not. */}
          <img src={`${process.env.PUBLIC_URL}/images/Foto-Perfil.jpg`} alt="Hernán Cifalá" width="500" height="500" loading="lazy" />
          <p className="about-me-name">Hernán Cifalá | Developer</p>
          {/* The icons are the whole link content, so each one needs an explicit
              accessible name: an <svg> alone leaves the link unnamed. */}
          <div className="about-me-icons">
            {/* The accessible name says where the link goes because these open
                away from the page: sighted users get that from the new tab
                appearing, and without it in the name nobody else does. The
                mailto says "email app" and not "new tab", which is what it
                actually does. */}
            <a href="mailto:hernan.cifala@gmail.com" aria-label="Email Hernán Cifalá (opens your email app)"><FaEnvelope /></a>
            <a href="https://www.linkedin.com/in/hernan-cifala/" target="_blank" rel="noopener noreferrer" aria-label="Hernán Cifalá on LinkedIn (opens in a new tab)"><FaLinkedin /></a>
            <a href="https://github.com/Hernan-Cifala" target="_blank" rel="noopener noreferrer" aria-label="Hernán Cifalá on GitHub (opens in a new tab)"><FaGithub /></a>
          </div>
        </div>

        {/* Text Column */}
        <div className="about-me-text">
          <h3>How I work</h3>

          <p>I build websites, automations and the AI tooling behind them. Since 2023 I've worked remotely at a close-knit tech company, where projects ship to production and then have to be maintained.</p>

          <p>Before building, I measure what's already there: more than once, the real job was fixing what existed. After building, I check: I wrote accessibility, performance and responsive layout checks, and ran them on work that was already live.</p>

          <p>And I write it down: reports on what was built, how and why, for anyone to follow. AI speeds up drafting, but I check the facts and get the tone right before it goes out.</p>
        </div>
      </div>
    </section>
  );
};

export default About;
