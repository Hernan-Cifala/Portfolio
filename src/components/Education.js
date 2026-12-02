// src/components/Education.js
import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Modal from './Modal';
import { format, useLanguage } from '../i18n';

// One badge per credential: the disc shows the issuer curved on top, the name in
// the middle and the year curved below. The certificate, the issuer's official
// badge where one exists, and the longer description live in the dialog.
//
// Title and issuer are the credential's official names and stay the same in every
// language; the description lives in the dictionaries under the credential's id.
//
// Ordered newest first. Every year is the issue date on record — printed on the
// certificate, or kept by the issuing platform when the certificate prints none
// (the Anthropic certificates, the Wix Studio and Make badges, ChatGPT Prompt
// Engineering). A year is never estimated.
//
// img and badge are relative to public/ and get PUBLIC_URL prepended where they
// are rendered: a bare relative path broke at /Portfolio without the trailing slash.
// A credential issued as a badge only has no img: the dialog shows the badge alone.
//
// w/h are the file's intrinsic dimensions, not the rendered size: they let the
// browser reserve the slot before the image arrives, so the dialog does not jump
// (CLS). The CSS keeps controlling how big it actually looks.
const credentials = [
  {
    id: 'claudeCodeInAction',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Claude Code in Action Certificate.png',
    w: 1488,
    h: 1128
  },
  {
    id: 'modelContextProtocol',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Introduction to Model Context Protocol Certificate.png',
    w: 1488,
    h: 1128
  },
  {
    id: 'anthropicApi',
    title: 'Claude with the Anthropic API',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Claude with the Anthropic API Certificate.png',
    w: 1488,
    h: 1128
  },
  {
    id: 'agentSkills',
    title: 'Introduction to agent skills',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Introduction to agent skills Certificate.png',
    w: 1488,
    h: 1128
  },
  {
    id: 'googlePrompting',
    title: 'Google Prompting Essentials',
    issuer: 'Google',
    year: '2025',
    img: 'images/Google Prompting Essentials Certificate.jpg',
    w: 1650,
    h: 1275,
    badge: 'images/badges/Google Prompting Essentials Badge.png',
    badgeW: 580,
    badgeH: 580
  },
  {
    id: 'wixStudio',
    title: 'Wix Studio Certified Developer',
    issuer: 'Wix',
    year: '2025',
    img: 'images/Wix Studio Certified Developer Certificate.png',
    w: 2106,
    h: 1166,
    badge: 'images/badges/Wix Studio Badge.png',
    badgeW: 451,
    badgeH: 451
  },
  {
    id: 'makeIntermediate',
    title: 'Make Intermediate',
    issuer: 'Make',
    year: '2025',
    badge: 'images/badges/Make Intermediate Badge.png',
    badgeW: 600,
    badgeH: 600
  },
  {
    id: 'wixVelo',
    title: 'Wix Velo Certification',
    issuer: 'Wix',
    year: '2024',
    img: 'images/Wix Velo Certification.png',
    w: 1358,
    h: 1080,
    badge: 'images/badges/Wix Velo Badge.png',
    badgeW: 1080,
    badgeH: 1080
  },
  {
    id: 'wixAccessibility',
    title: 'Wix Accessibility Certification',
    issuer: 'Wix',
    year: '2024',
    img: 'images/Wix Accessibility Certification.png',
    w: 1358,
    h: 1080,
    badge: 'images/badges/Wix Accessibility Badge.png',
    badgeW: 1080,
    badgeH: 1080
  },
  {
    id: 'codoACodo',
    title: 'Codo a Codo 4.0',
    issuer: 'GCBA',
    year: '2024',
    img: 'images/Codo a Codo Certificate.jpg',
    w: 1754,
    h: 1240
  },
  {
    // The certificate itself carries no date. 2023 is the one LinkedIn already
    // publishes (2023-11), taken as-is so both surfaces agree.
    id: 'chatgptPrompting',
    title: 'ChatGPT Prompt Engineering for Developers',
    issuer: 'DeepLearning.AI',
    year: '2023',
    img: 'images/ChatGPT Prompt Engineering for Developers Certificate.jpg',
    w: 1351,
    h: 558
  },
  {
    id: 'fccJavascript',
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp JavaScript Algorithms and Data Structures Certificate.jpg',
    w: 1069,
    h: 720
  },
  {
    id: 'fccResponsive',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp Responsive Web Design Certificate.jpg',
    w: 1069,
    h: 720
  },
  {
    id: 'argentinaPrograma',
    title: 'Argentina Programa 4.0: #YoProgramo',
    issuer: 'INTI',
    year: '2023',
    img: 'images/Argentina Programa Certificate.jpg',
    w: 1949,
    h: 1241
  },
  {
    id: 'unityExpert',
    title: 'Experto Universitario en Programación de Video Juegos con Unity',
    issuer: 'UTN FRBA',
    year: '2022',
    img: 'images/Unity Experto Universitario Certificate.jpg',
    w: 1754,
    h: 1241
  },
  {
    id: 'unityIntro',
    title: 'Programación de Video Juegos con Unity: Nivel Inicial',
    issuer: 'UTN FRBA',
    year: '2022',
    img: 'images/Unity Nivel Inicial Certificate.jpg',
    w: 1754,
    h: 1241
  },
  {
    id: 'seProgramar',
    title: 'Argentina Programa: #SéProgramar',
    issuer: 'INTI · CESSI',
    year: '2022',
    img: 'images/Argentina Programa SeProgramar Certificate.jpg',
    w: 1240,
    h: 875
  },
  {
    id: 'googleDataAnalytics',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    year: '2022',
    img: 'images/Google Data Analytics Professional Certificate.jpg',
    w: 1650,
    h: 1275,
    badge: 'images/badges/Google Data Analytics Badge.png',
    badgeW: 1000,
    badgeH: 1000
  },
  {
    id: 'cambridgeFce',
    title: 'First Certificate in English',
    issuer: 'Cambridge',
    year: '2016',
    img: 'images/First Certificate in English.jpg',
    w: 1241,
    h: 709
  }
];

// Past this many characters a name needs five lines or more in the disc and its
// corners run into the curved issuer and year. Those names get a smaller size;
// the threshold sits above the longest name that fits at the regular one (46).
const LONG_NAME = 50;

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
  const { t } = useLanguage();
  const [openCredential, setOpenCredential] = useState(null);
  const [paused, setPaused] = useState(prefersReducedMotion);
  // Pointer over the track or keyboard focus inside it: the automatic advance
  // stops while someone is reading, and resumes when they leave.
  const [interacting, setInteracting] = useState(false);
  const trackRef = useRef(null);
  // The badge that opened the dialog, so focus can be handed back on close.
  const [trigger, setTrigger] = useState(null);
  const arcId = useId();

  // One badge per step, always the same distance, in either direction.
  const step = useCallback((direction) => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
    centreOn(track, centredIndex(track) + direction, behavior);
  }, []);

  // Start centred on the first badge of the real set, before the first paint, so
  // the page never shows the copies' starting edge. Safari can run this before the
  // stylesheet applies: the badges are still stacked, nothing overflows and the
  // scroll is lost, which left the track at its very start. Then it waits for
  // 'load', when the styles are in.
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const start = () => {
      centreOn(track, credentials.length * REAL, 'instant');
      markCentre(track);
    };
    if (track.scrollWidth > track.clientWidth) {
      start();
      return undefined;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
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
          // from the dimmed colours: a visible flicker exactly at the loop point,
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

  const openModal = (credential, button) => {
    setTrigger(button);
    setOpenCredential(credential);
  };

  const closeModal = useCallback(() => setOpenCredential(null), []);

  // Tabbing onto a badge centres it, the way the arrows do. Left to itself the
  // browser does not scroll an element that is already partly in view, so every
  // other badge took focus with only its edge showing, and dimmed. Pointer focus
  // is left alone: a click opens the dialog without moving the track first.
  const centreOnKeyboardFocus = (button, position) => {
    const track = trackRef.current;
    if (!track || !button.matches(':focus-visible')) return;
    centreOn(track, position, prefersReducedMotion() ? 'auto' : 'smooth');
  };

  return (
    <section className="education">
      <h2>{t.education.heading}</h2>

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
          aria-label={t.education.previous}
        >
          <FaChevronLeft aria-hidden="true" focusable="false" />
        </button>
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul
          className="credentials-track"
          ref={trackRef}
          tabIndex={0}
          role="list"
          aria-label={t.education.carouselLabel}
        >
          {Array.from({ length: COPIES }, () => credentials).flat().map((credential, position) => {
            const copy = Math.floor(position / credentials.length);
            const isCopy = copy !== REAL;
            const top = `${arcId}-top-${position}`;
            const bottom = `${arcId}-bottom-${position}`;
            return (
              <li key={`${copy}-${credential.id}`} aria-hidden={isCopy || undefined}>
                <button
                  type="button"
                  className="credential-badge"
                  tabIndex={isCopy ? -1 : undefined}
                  onClick={(event) => openModal(credential, event.currentTarget)}
                  onFocus={(event) => centreOnKeyboardFocus(event.currentTarget, position)}
                  aria-label={format(t.education.badgeLabel, credential)}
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
                    <span
                      className={`credential-name${credential.title.length > LONG_NAME ? ' is-long' : ''}`}
                      aria-hidden="true"
                    >
                      {credential.title}
                    </span>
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
          aria-label={t.education.next}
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
          aria-label={paused ? t.education.resumeLabel : t.education.pauseLabel}
        >
          {paused ? t.education.resume : t.education.pause}
        </button>
      </div>

      {openCredential && (
        <Modal
          title={openCredential.title}
          subtitle={`${openCredential.issuer}${openCredential.year ? ` · ${openCredential.year}` : ''}`}
          onClose={closeModal}
          returnFocusTo={trigger}
        >
          <p className="modal-paragraph credential-description">{t.education.descriptions[openCredential.id]}</p>
          {/* The issuer's own badge, where it exists: inside the certificate
              its logo is permitted use, which is why it lives here and not on
              the disc outside. */}
          {openCredential.badge && (
            <img
              className={`credential-official-badge${openCredential.img ? '' : ' is-alone'}`}
              src={`${process.env.PUBLIC_URL}/${openCredential.badge}`}
              alt={format(t.education.officialBadgeAlt, openCredential)}
              width={openCredential.badgeW}
              height={openCredential.badgeH}
              loading="lazy"
            />
          )}
          {openCredential.img && (
            <img
              className="credential-certificate"
              src={`${process.env.PUBLIC_URL}/${openCredential.img}`}
              alt={format(t.education.certificateAlt, openCredential)}
              width={openCredential.w}
              height={openCredential.h}
              loading="lazy"
            />
          )}
        </Modal>
      )}
    </section>
  );
};

export default Education;
