import React, { useCallback, useState } from 'react';
import Modal from './Modal';
import { format, useLanguage } from '../i18n';

// What stays the same in every language: the order of the cards and where each
// link goes. Every text, link labels included, lives in the dictionaries under
// the same ids.
const projects = [
  {
    id: 'portfolio',
    links: [
      { id: 'code', url: 'https://github.com/Hernan-Cifala/Portfolio' }
    ]
  },
  {
    id: 'legacyPortfolio',
    links: [
      { id: 'frontEnd', url: 'https://github.com/Hernan-Cifala/FrontEnd' },
      { id: 'backEnd', url: 'https://github.com/Hernan-Cifala/BackEnd' }
    ]
  },
  {
    id: 'salesConversion',
    links: [
      { id: 'presentation', url: 'https://docs.google.com/presentation/d/e/2PACX-1vQi6UNHhQQOpr8hEIs0VIBx-JvT4fJ1dt4d8nBA8lBNjbRpzId4eUqAbQQ3cLXSaw/pub?start=false&loop=false&delayms=3000' }
    ]
  },
];

const Projects = () => {
  const { t } = useLanguage();
  // The id and not the texts: the dialog keeps showing the right project in the
  // current language if the language changes while it is open.
  const [currentId, setCurrentId] = useState(null);
  // The card button that opened the dialog, so focus can be handed back on close.
  const [trigger, setTrigger] = useState(null);

  // The trigger is captured from the event rather than read off document.activeElement:
  // a pointer click does not necessarily focus the button first, and then focus would
  // be handed back to <body> on close instead of to the card the user came from.
  const openModal = (projectId, button) => {
    setTrigger(button);
    setCurrentId(projectId);
  };

  const closeModal = useCallback(() => setCurrentId(null), []);

  const current = projects.find((project) => project.id === currentId);
  const currentText = current && t.projects.items[current.id];

  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">{t.projects.heading}</h2>
      <div className="projects-grid">
        {projects.map(({ id }) => {
          const text = t.projects.items[id];
          return (
            <div key={id} className="project-column">
              <h3>{text.title}</h3>
              <p>{text.shortDescription}</p>
              {/* role="list" because list-style: none makes Safari stop announcing
                  a <ul> as a list. */}
              {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
              <ul role="list">
                {text.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {/* Every card renders the same visible label, so the accessible name
                  carries the project title to keep the buttons distinguishable. */}
              <button
                onClick={(e) => openModal(id, e.currentTarget)}
                className="btn btn-primary read-more-button"
                aria-label={format(t.projects.readMoreLabel, { title: text.title })}
              >
                {t.projects.readMore}
              </button>
            </div>
          );
        })}
      </div>

      {current && (
        <Modal
          title={currentText.title}
          subtitle={currentText.shortDescription}
          links={current.links.map((link) => ({ url: link.url, text: currentText.links[link.id] }))}
          onClose={closeModal}
          returnFocusTo={trigger}
        >
          <p className="modal-paragraph">{currentText.description}</p>
          <h4 className="modal-list-title">{t.projects.accomplishments}</h4>
          {/* role="list" for the same reason as the cards' lists. */}
          {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
          <ul className="modal-list" role="list">
            {currentText.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Modal>
      )}
    </section>
  );
};

export default Projects;
