// src/components/Contact.js
import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

// Rendered outside <main> as the page footer: a <footer> only counts as the
// contentinfo landmark when it is a direct child of body, not nested in main.
// One primary action, email, and the two profiles as secondary links: three
// equal icons gave no hint of what to do first. The address is the button's
// label, so what reads as the email is also what gets clicked.
const Contact = () => {
  return (
    <footer className="contact" id='contact'>
      <h2>Contact</h2>
      <p className="contact-lead">If something here caught your eye, reach me by email, or find me on LinkedIn. Always up for a conversation about web, automation and AI.</p>
      <div className="contact-actions">
        {/* The mailto drops target="_blank" because it opens a mail client, not
            a tab — some browsers just leave an empty tab behind. */}
        <a className="btn btn-primary contact-email" href="mailto:hernan.cifala@gmail.com" aria-label="Email hernan.cifala@gmail.com (opens your email app)">
          <FaEnvelope aria-hidden="true" focusable="false" />
          hernan.cifala@gmail.com
        </a>
        {/* The accessible names keep the visible word and add where the link
            opens, which sighted users get from the new tab appearing. */}
        <ul className="contact-links" role="list">
          <li>
            <a href="https://www.linkedin.com/in/hernan-cifala/" target="_blank" rel="noopener noreferrer" aria-label="Hernán Cifalá on LinkedIn (opens in a new tab)">
              <FaLinkedin aria-hidden="true" focusable="false" />
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/Hernan-Cifala" target="_blank" rel="noopener noreferrer" aria-label="Hernán Cifalá on GitHub (opens in a new tab)">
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
