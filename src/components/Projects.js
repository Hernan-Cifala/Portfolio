import React, { useCallback, useState } from 'react';
import Modal from './Modal';

const Projects = () => {
  const [currentProject, setCurrentProject] = useState(null);
  // The card button that opened the dialog, so focus can be handed back on close.
  const [trigger, setTrigger] = useState(null);

  const projectDetails = {
    Portfolio: {
      title: "Portfolio",
      short_description: "Built in React, redesigned in 2026",
      description: "The site you're on. I built it in React in 2024 and redesigned it in 2026 with Claude Code, and it's where I keep my work, experience and certifications up to date.",
      item1: "Built in React and live since 2024",
      item2: "Redesigned in 2026 with Claude Code",
      item3: "Deployed on GitHub Pages",
      links: [
        { url: "https://github.com/Hernan-Cifala/Portfolio", text: "View the Code" }
      ]
    },
    LegacyPortfolio: {
      title: "Legacy Portfolio",
      short_description: "My first web app, built with Angular",
      description: "My first web development project: a portfolio app with an Angular front end, its own back end and a database. It's archived now and this site replaced it, but both repositories stay public as a record of where I started.",
      item1: "Front end, back end and database",
      item2: "Archived and still public on GitHub",
      item3: "Replaced by the site you're on",
      links: [
        { url: "https://github.com/Hernan-Cifala/FrontEnd", text: "View the Front-End Code" },
        { url: "https://github.com/Hernan-Cifala/BackEnd", text: "View the Back-End Code" }
      ]
    },
    SalesConversion: {
      title: "Sales Conversion Optimization",
      short_description: "Google Data Analytics case study, 2022",
      description: "My case study for the Google Data Analytics certificate, in 2022: comparing cost per conversion across three ad campaigns, I found that spend and conversions correlate far more strongly within the right audience (r 0.58 → 0.82).",
      item1: "1,143 ads across three campaigns",
      item2: "Analyzed with Excel, SQLite and R",
      item3: "Findings presented in 18 slides",
      links: [
        { url: "https://docs.google.com/presentation/d/e/2PACX-1vQi6UNHhQQOpr8hEIs0VIBx-JvT4fJ1dt4d8nBA8lBNjbRpzId4eUqAbQQ3cLXSaw/pub?start=false&loop=false&delayms=3000", text: "Watch the Presentation" }
      ]
    },
  };

  // The trigger is captured from the event rather than read off document.activeElement:
  // a pointer click does not necessarily focus the button first, and then focus would
  // be handed back to <body> on close instead of to the card the user came from.
  const openModal = (projectKey, button) => {
    setTrigger(button);
    setCurrentProject(projectDetails[projectKey]);
  };

  const closeModal = useCallback(() => setCurrentProject(null), []);

  return (
    <section className="projects-section" id="projects">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-grid">
        {Object.keys(projectDetails).map((projectKey) => (
          <div key={projectKey} className="project-column">
            <h3>{projectDetails[projectKey].title}</h3>
            <p>{projectDetails[projectKey].short_description}</p>
            {/* role="list" because list-style: none makes Safari stop announcing
                a <ul> as a list. */}
            <ul role="list">
              <li>{projectDetails[projectKey].item1}</li>
              <li>{projectDetails[projectKey].item2}</li>
              <li>{projectDetails[projectKey].item3}</li>
            </ul>
            {/* Every card renders the same visible label, so the accessible name
                carries the project title to keep the buttons distinguishable. */}
            <button
              onClick={(e) => openModal(projectKey, e.currentTarget)}
              className="btn btn-primary read-more-button"
              aria-label={`Read more about ${projectDetails[projectKey].title}`}
            >
              Read more...
            </button>
          </div>
        ))}
      </div>

      {currentProject && (
        <Modal
          title={currentProject.title}
          subtitle={currentProject.short_description}
          links={currentProject.links}
          onClose={closeModal}
          returnFocusTo={trigger}
        >
          <p className="modal-paragraph">{currentProject.description}</p>
          <h4 className="modal-list-title">Accomplishments:</h4>
          <ul className="modal-list" role="list">
            <li>{currentProject.item1}</li>
            <li>{currentProject.item2}</li>
            <li>{currentProject.item3}</li>
          </ul>
        </Modal>
      )}
    </section>
  );
};

export default Projects;
