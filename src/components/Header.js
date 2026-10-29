// src/components/Header.js
import React, { useEffect, useRef, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useLanguage } from '../i18n';
import LanguageSwitch from './LanguageSwitch';

const Header = () => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  // The links are the only navigation the site has, so on mobile they collapse
  // into this menu instead of being hidden.
  const closeMenu = () => setMenuOpen(false);
  const toggleRef = useRef(null);
  const navRef = useRef(null);

  // Focus that moves from the menu to anything outside it closes it: left open,
  // the panel stayed over the page while the keyboard moved on. A blur with no
  // new target (the window itself losing focus) leaves it as it is.
  const closeOnFocusOut = (event) => {
    const next = event.relatedTarget;
    if (!next || next === toggleRef.current || navRef.current?.contains(next)) return;
    setMenuOpen(false);
  };

  // Escape closes the open menu and hands focus back to the button that opened
  // it, so a keyboard user is not left inside a list that just disappeared.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header">
      {/* A <p> and not an <h1>: the page heading is the claim in the
          hero, and a second <h1> here left the document with two. */}
      <div className="header-left">
        <p className="site-name">{t.header.siteName}</p>
      </div>
      <div className="header-right">
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          onBlur={closeOnFocusOut}
        >
          {menuOpen
            ? <FaTimes aria-hidden="true" focusable="false" />
            : <FaBars aria-hidden="true" focusable="false" />}
        </button>
        <nav id="main-nav" ref={navRef} onBlur={closeOnFocusOut}>
          <ul className={menuOpen ? 'open' : ''}>
            {/* Each link names the section it leads to: a generic label did not
                say which section it opened. */}
            <li><a href="#about" onClick={closeMenu}>{t.header.nav.about}</a></li>
            <li><a href="#experience" onClick={closeMenu}>{t.header.nav.experience}</a></li>
            <li><a href="#projects" onClick={closeMenu}>{t.header.nav.projects}</a></li>
            <li><a href="#contact" onClick={closeMenu}>{t.header.nav.contact}</a></li>
          </ul>
        </nav>
        {/* After the nav in the DOM, so the tab order matches what is seen: at the
            right end on desktop, next to the menu button on mobile. */}
        <LanguageSwitch />
      </div>
    </header>
  );
};

export default Header;
