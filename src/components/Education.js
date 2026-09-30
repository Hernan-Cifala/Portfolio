// src/components/Education.js
import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// One badge per credential: the disc shows the issuer curved on top, the name in
// the middle and the year curved below. The certificate, the issuer's official
// badge where one exists, and the longer description live in the dialog.
//
// Ordered newest first, and the years are the ones printed on each certificate:
//   - ChatGPT Prompt Engineering is the exception: its certificate carries no
//     date, so it uses the month LinkedIn already publishes (2023-11).
//   - A credential with year: '' leaves the lower arc out and sorts last; an
//     approximate year is never printed.
//
// img and badge are relative to public/ and get PUBLIC_URL prepended where they
// are rendered: a bare relative path broke at /Portfolio without the trailing slash.
//
// w/h are the file's intrinsic dimensions, not the rendered size: they let the
// browser reserve the slot before the image arrives, so the dialog does not jump
// (CLS). The CSS keeps controlling how big it actually looks.
const credentials = [
  {
    title: 'Wix Velo Certification',
    issuer: 'Wix',
    year: '2024',
    img: 'images/Wix Velo Certification.png',
    w: 1358,
    h: 1080,
    badge: 'images/badges/Wix Velo Badge.png',
    badgeW: 1080,
    badgeH: 1080,
    desc: 'Certification preparing developers to build advanced web applications without traditional coding.'
  },
  {
    title: 'Wix Accessibility Certification',
    issuer: 'Wix',
    year: '2024',
    img: 'images/Wix Accessibility Certification.png',
    w: 1358,
    h: 1080,
    badge: 'images/badges/Wix Accessibility Badge.png',
    badgeW: 1080,
    badgeH: 1080,
    desc: 'Certification covering best practices in creating accessible websites, ensuring content is usable for people with disabilities.'
  },
  {
    title: 'Codo a Codo',
    issuer: 'GCBA',
    year: '2024',
    img: 'images/Codo a Codo Certificate.jpg',
    w: 1754,
    h: 1240,
    desc: 'Foundational training in full-stack development centered around Node.js, time-management and teamwork.'
  },
  {
    // The certificate itself carries no date. 2023 is the one LinkedIn already
    // publishes (2023-11), taken as-is so both surfaces agree.
    title: 'ChatGPT Prompt Engineering for Developers',
    issuer: 'DeepLearning.AI',
    year: '2023',
    img: 'images/ChatGPT Prompt Engineering for Developers Certificate.jpg',
    w: 1351,
    h: 558,
    desc: 'Course focused on mastering prompt engineering with AI language models like ChatGPT.'
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp JavaScript Algorithms and Data Structures Certificate.jpg',
    w: 1069,
    h: 720,
    desc: 'Comprehensive JavaScript-focused program covering algorithms, object-oriented, and functional programming.'
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp Responsive Web Design Certificate.jpg',
    w: 1069,
    h: 720,
    desc: 'Modern responsive web design program focused on developing HTML and CSS techniques.'
  },
  {
    title: 'Argentina Programa',
    issuer: 'INTI',
    year: '2023',
    img: 'images/Argentina Programa Certificate.jpg',
    w: 1949,
    h: 1241,
    desc: 'Foundational training in full-stack development centered around Angular, project management and autonomy.'
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    year: '2022',
    img: 'images/Google Data Analytics Professional Certificate.jpg',
    w: 1650,
    h: 1275,
    badge: 'images/badges/Google Data Analytics Badge.png',
    badgeW: 1000,
    badgeH: 1000,
    desc: 'Advanced Data Analytics program teaching the use of tools for data cleaning, processing, analysis and visualization.'
  },
  {
    title: 'First Certificate Exam in English',
    issuer: 'Cambridge',
    year: '2016',
    img: 'images/First Certificate Exam in English.jpg',
    w: 1241,
    h: 709,
    desc: 'Recognized English qualification for intermediate-advanced users, focusing on real-world application.'
  }
];

const AUTO_ADVANCE_MS = 4000;

// The track renders the list three times: [copy | real | copy]. The real set sits
// in the middle, so there is always a badge on either side of the one centred and
// the carousel never reaches an end. When a move lands on a copy, the scroll jumps
// by one set width to the same badge in the real set, without animation — the
// picture on screen is identical, so the jump does not show. That is what makes the
// loop endless instead of rewinding to the start.
// The copies are hidden from assistive technology and out of the tab order: the
// real set is the only one a screen reader or the keyboard walks through.
const COPIES = 3;
const REAL = 1;
const SETTLE_MS = 150;

// The carousel must not move on its own for someone who asked the system for less
// motion, so the paused state starts true there instead of being switched off later.
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The three track helpers only read and move the DOM, so they live outside the
// component and the hooks do not have to list them as dependencies.
// Everything is measured with getBoundingClientRect against the track's own box,
// never offsetLeft: offsetLeft is relative to the offsetParent, which here is the
// sticky section, and using it makes the carousel stand still on desktop.
const centredIndex = (track) => {
  const box = track.getBoundingClientRect();
  const centre = box.left + box.width / 2;
  let best = 0;
  let bestDistance = Infinity;
  Array.from(track.children).forEach((item, index) => {
    const rect = item.getBoundingClientRect();
    const distance = Math.abs(rect.left + rect.width / 2 - centre);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = index;
    }
  });
  return best;
};

// Flags the centred badge so the CSS can dim the rest. Set on the DOM and not in
// state: it changes on every scroll frame, and a re-render per frame for an
// attribute React does not otherwise touch buys nothing.
const markCentre = (track) => {
  const centred = centredIndex(track);
  Array.from(track.children).forEach((item, index) => {
    item.toggleAttribute('data-centred', index === centred);
  });
};

// Scroll so that the item at `index` sits in the centre of the track.
const centreOn = (track, index, behavior) => {
  const item = track.children[index];
  // jsdom has no element scrollTo; the browsers this ships to all do.
  if (!item || typeof track.scrollTo !== 'function') return;
  const box = track.getBoundingClientRect();
  const rect = item.getBoundingClientRect();
  const delta = rect.left + rect.width / 2 - (box.left + box.width / 2);
  track.scrollTo({ left: track.scrollLeft + delta, behavior });
};

const Education = () => {
  const [openCredential, setOpenCredential] = useState(null);
  const [paused, setPaused] = useState(prefersReducedMotion);
  // Pointer over the track or keyboard focus inside it: the automatic advance
  // stops while someone is reading, and resumes when they leave.
  const [interacting, setInteracting] = useState(false);
  const trackRef = useRef(null);
  const modalRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const arcId = useId();

  // One badge per step, always the same distance, in either direction.
  const step = useCallback((direction) => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    centreOn(track, centredIndex(track) + direction, behavior);
  }, []);

  // Start centred on the first badge of the real set, before the first paint, so
  // the page never shows the copies' starting edge.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    centreOn(track, credentials.length * REAL, 'instant');
    markCentre(track);
  }, []);

  // Once a scroll settles on a copy, move to the same badge in the real set. On a
  // timer after the last scroll event and not on 'scrollend', which Safari does not
  // fire. 'instant' and not 'auto': the CSS asks for smooth scrolling, and 'auto'
  // would follow it and animate the jump.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let settle = null;
    const onScroll = () => {
      markCentre(track);
      clearTimeout(settle);
      settle = setTimeout(() => {
        const n = credentials.length;
        const index = centredIndex(track);
        if (index < n * REAL || index >= n * (REAL + 1)) {
          // The jump swaps which <li> is centred, and the new one would fade in
          // from the dimmed opacity: a visible flicker exactly at the loop point,
          // which reads as the carousel restarting. Transitions are switched off
          // for the jump and back on the next frame.
          track.classList.add('is-looping');
          centreOn(track, n * REAL + (index % n), 'instant');
          markCentre(track);
          requestAnimationFrame(() => track.classList.remove('is-looping'));
        }
      }, SETTLE_MS);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      clearTimeout(settle);
    };
  }, []);

  useEffect(() => {
    if (paused || interacting || openCredential) return undefined;
    const timer = setInterval(() => step(1), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, interacting, openCredential, step]);

  const openModal = (credential, trigger) => {
    lastFocusedRef.current = trigger;
    setOpenCredential(credential);
  };

  const closeModal = useCallback(() => setOpenCredential(null), []);

  // Same contract as the projects dialog: Escape closes, Tab cycles inside, the
  // page behind does not scroll, and focus goes back to the badge that opened it.
  useEffect(() => {
    if (!openCredential) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = modalRef.current?.querySelectorAll(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [openCredential, closeModal]);

  return (
    <section className="education">
      <h2>Education</h2>

      {/* A scrollable region needs to be reachable and labelled: with the arrow
          keys as the only way across, a keyboard user has to be able to land on it.
          The role looks redundant on a <ul> and the linter says so, but Safari
          drops the list semantics from a list styled with list-style: none, and
          this one is. Kept on purpose. */}
      {/* The arrows sit inside the same box as the track, so hovering or focusing
          them pauses the automatic advance like the track itself does. */}
      <div
        className="credentials-carousel"
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)}
        onBlur={() => setInteracting(false)}
      >
        <button
          type="button"
          className="carousel-arrow carousel-arrow-prev"
          onClick={() => step(-1)}
          aria-label="Previous certification"
        >
          <FaChevronLeft aria-hidden="true" focusable="false" />
        </button>
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul
          className="credentials-track"
          ref={trackRef}
          tabIndex={0}
          role="list"
          aria-label="Certifications"
        >
          {Array.from({ length: COPIES }, () => credentials).flat().map((credential, position) => {
            const copy = Math.floor(position / credentials.length);
            const isCopy = copy !== REAL;
            const top = `${arcId}-top-${position}`;
            const bottom = `${arcId}-bottom-${position}`;
            return (
              <li key={`${copy}-${credential.title}`} aria-hidden={isCopy || undefined}>
                <button
                  type="button"
                  className="credential-badge"
                  tabIndex={isCopy ? -1 : undefined}
                  onClick={(event) => openModal(credential, event.currentTarget)}
                  aria-label={`${credential.title}. ${credential.issuer}${credential.year ? `, ${credential.year}` : ''}. Open details`}
                >
                  <span className="credential-disc">
                    {/* The viewBox is fixed and the CSS scales it, so the curved
                        text keeps the same proportion at every disc size. The name
                        in the middle is the only text a screen reader needs from
                        here: the arcs repeat what the accessible name already says. */}
                    <svg className="credential-ring" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
                      <defs>
                        <path id={top} d="M 22,100 A 78,78 0 0 1 178,100" fill="none" />
                        <path id={bottom} d="M 14,100 A 86,86 0 0 0 186,100" fill="none" />
                      </defs>
                      <text>
                        <textPath href={`#${top}`} startOffset="50%" textAnchor="middle">
                          {credential.issuer}
                        </textPath>
                      </text>
                      {credential.year && (
                        <text>
                          <textPath href={`#${bottom}`} startOffset="50%" textAnchor="middle">
                            {credential.year}
                          </textPath>
                        </text>
                      )}
                    </svg>
                    <span className="credential-name" aria-hidden="true">{credential.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-next"
          onClick={() => step(1)}
          aria-label="Next certification"
        >
          <FaChevronRight aria-hidden="true" focusable="false" />
        </button>
      </div>

      <div className="credentials-controls">
        {/* The visible word is part of the accessible name on purpose (WCAG 2.5.3):
            speech input has to be able to say what the button shows. */}
        <button
          type="button"
          className="btn btn-secondary carousel-toggle"
          onClick={() => setPaused((wasPaused) => !wasPaused)}
          aria-label={paused ? 'Resume the certifications carousel' : 'Pause the certifications carousel'}
        >
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      {openCredential && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-modal-title"
            tabIndex={-1}
          >
            <h3 className="modal-title" id="credential-modal-title">{openCredential.title}</h3>
            <div className="modal-border"></div>
            <h4 className="modal-subtitle">
              {openCredential.issuer}{openCredential.year ? ` · ${openCredential.year}` : ''}
            </h4>
            <p className="modal-paragraph">{openCredential.desc}</p>
            {/* The issuer's own badge, where it exists: inside the certificate
                its logo is permitted use, which is why it lives here and not on
                the disc outside. */}
            {openCredential.badge && (
              <img
                className="credential-official-badge"
                src={`${process.env.PUBLIC_URL}/${openCredential.badge}`}
                alt={`${openCredential.issuer} official badge for ${openCredential.title}`}
                width={openCredential.badgeW}
                height={openCredential.badgeH}
                loading="lazy"
              />
            )}
            <img
              className="credential-certificate"
              src={`${process.env.PUBLIC_URL}/${openCredential.img}`}
              alt={`${openCredential.title} certificate`}
              width={openCredential.w}
              height={openCredential.h}
              loading="lazy"
            />
            <div className="modal-footer">
              <button onClick={closeModal} className="btn btn-secondary close-modal">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
