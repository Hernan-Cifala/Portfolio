// src/components/Header.js
import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // The links are the only navigation the site has, so on mobile they collapse
  // into this menu instead of being hidden.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      {/* A <p> and not an <h1>: the page heading is the claim in the
          hero, and a second <h1> here left the document with two. */}
      <div className="header-left">
        <p className="site-name">Hernán Cifalá | Developer</p>
      </div>
      <div className="header-right">
        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <nav id="main-nav">
          <ul className={menuOpen ? 'open' : ''}>
            {/* Each link names the section it leads to. */}
            <li><a href="#about" onClick={closeMenu}>About</a></li>
            <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
