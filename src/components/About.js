import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { useLanguage } from '../i18n';

const About = () => {
  const { t } = useLanguage();
  return (
    <section className="about-me" id='about'>
      <h2>{t.about.heading}</h2>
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
          <p className="about-me-name">{t.about.name}</p>
          {/* The icons are the whole link content, so each one needs an explicit
              accessible name: an <svg> alone leaves the link unnamed. */}
          <div className="about-me-icons">
            {/* The accessible name says where the link goes because these open
                away from the page: sighted users get that from the new tab
                appearing, and without it in the name nobody else does. The
                mailto says "email app" and not "new tab", which is what it
                actually does. */}
            <a href="mailto:hernan.cifala@gmail.com" aria-label={t.about.emailLabel}><FaEnvelope aria-hidden="true" focusable="false" /></a>
            <a href="https://www.linkedin.com/in/hernan-cifala/" target="_blank" rel="noopener noreferrer" aria-label={t.about.linkedinLabel}><FaLinkedin aria-hidden="true" focusable="false" /></a>
            <a href="https://github.com/Hernan-Cifala" target="_blank" rel="noopener noreferrer" aria-label={t.about.githubLabel}><FaGithub aria-hidden="true" focusable="false" /></a>
          </div>
        </div>

        {/* Text Column */}
        <div className="about-me-text">
          <h3>{t.about.subheading}</h3>

          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
