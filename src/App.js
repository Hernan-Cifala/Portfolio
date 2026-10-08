// src/App.js
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Tools from './components/Tools';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { LanguageProvider, useLanguage } from './i18n';
import './App.css';  // Imported globally in App.js

function Page() {
  const { t } = useLanguage();
  return (
    <div>
      {/* First focusable element in the DOM on purpose: it lets keyboard users
          jump past the nav. The target needs tabIndex -1 so the jump moves the
          focus and not just the scroll position. */}
      <a className="skip-link" href="#main-content">{t.skipLink}</a>
      <Header />
      {/* Everything below the header is the page content: without a main
          landmark, screen reader users have no way to skip the navigation. */}
      {/* The work comes right after the experience, so a reader reaches the
          projects without scrolling past sections that say less about them. */}
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Tools />
        <Education />
      </main>
      {/* Outside <main> on purpose: Contact renders the page <footer>, and a
          footer nested inside main is not the contentinfo landmark. */}
      <Contact />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}

export default App;
