// src/App.js
import React, { useEffect } from 'react';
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

// The sections only exist once React renders them, after the browser has already
// tried to jump to the #fragment in the address and found nothing. So the jump
// is redone here, and again on load, because images above the target can push
// it down while they arrive. A visitor who starts scrolling first keeps control.
// 'instant' and not 'auto': the CSS asks for smooth scrolling, and an animated
// trip down the whole page on arrival is not what a link should do.
function useJumpToFragment() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    const jump = () => {
      const target = document.getElementById(id);
      if (target && typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    };
    jump();
    if (document.readyState === 'complete') return undefined;
    const userEvents = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    const stop = () => {
      window.removeEventListener('load', jump);
      userEvents.forEach((type) => window.removeEventListener(type, stop));
    };
    window.addEventListener('load', jump, { once: true });
    userEvents.forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
    return stop;
  }, []);
}

function Page() {
  const { t } = useLanguage();
  useJumpToFragment();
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
