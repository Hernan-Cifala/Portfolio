// src/components/Contact.js
import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import { format, useLanguage } from '../i18n';

const EMAIL = 'hernan.cifala@gmail.com';

// Rendered outside <main> as the page footer: a <footer> only counts as the
// contentinfo landmark when it is a direct child of body, not nested in main.
// One primary action, email, and the two profiles as secondary links: three
// equal icons gave no hint of what to do first. The address is the button's
// label, so what reads as the email is also what gets clicked.
const Contact = () => {
  const { t } = useLanguage();
  return (
    <footer className="contact" id='contact'>
      <h2>{t.contact.heading}</h2>
      <p className="contact-lead">{t.contact.lead}</p>
      <div className="contact-actions">
        {/* The mailto drops target="_blank" because it opens a mail client, not
            a tab — some browsers just leave an empty tab behind. */}
        <a className="btn btn-primary contact-email" href={`mailto:${EMAIL}`} aria-label={format(t.contact.emailLabel, { email: EMAIL })}>
          <FaEnvelope aria-hidden="true" focusable="false" />
          {EMAIL}
        </a>
        {/* The accessible names keep the visible word and add where the link
            opens, which sighted users get from the new tab appearing. */}
        {/* role="list" because list-style: none makes Safari stop announcing
            a <ul> as a list. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul className="contact-links" role="list">
          <li>
            <a href="https://www.linkedin.com/in/hernan-cifala/" target="_blank" rel="noopener noreferrer" aria-label={t.contact.linkedinLabel}>
              <FaLinkedin aria-hidden="true" focusable="false" />
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/Hernan-Cifala" target="_blank" rel="noopener noreferrer" aria-label={t.contact.githubLabel}>
              <FaGithub aria-hidden="true" focusable="false" />
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Contact;
