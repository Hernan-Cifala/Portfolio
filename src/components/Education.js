// src/components/Education.js
import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Modal from './Modal';

// One badge per credential: the disc shows the issuer curved on top, the name in
// the middle and the year curved below. The certificate, the issuer's official
// badge where one exists, and the longer description live in the dialog.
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
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Claude Code in Action Certificate.png',
    w: 1488,
    h: 1128,
    desc: "Anthropic's course on developing with Claude Code, the agentic coding tool behind my AI tooling and site pipelines."
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Introduction to Model Context Protocol Certificate.png',
    w: 1488,
    h: 1128,
    desc: "Anthropic's introduction to MCP, the open protocol that connects AI models to external tools and data."
  },
  {
    title: 'Claude with the Anthropic API',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Claude with the Anthropic API Certificate.png',
    w: 1488,
    h: 1128,
    desc: "Anthropic's course on building with the Claude API, calling the model directly from code."
  },
  {
    title: 'Introduction to agent skills',
    issuer: 'Anthropic',
    year: '2026',
    img: 'images/Introduction to agent skills Certificate.png',
    w: 1488,
    h: 1128,
    desc: "Anthropic's introduction to agent skills: packaged instructions and resources that Claude loads for specific tasks."
  },
  {
    title: 'Google Prompting Essentials',
    issuer: 'Google',
    year: '2025',
    img: 'images/Google Prompting Essentials Certificate.jpg',
    w: 1650,
    h: 1275,
    badge: 'images/badges/Google Prompting Essentials Badge.png',
    badgeW: 600,
    badgeH: 600,
    desc: "Google's course on writing effective prompts for everyday work with generative AI."
  },
  {
    title: 'Wix Studio Certified Developer',
    issuer: 'Wix',
    year: '2025',
    badge: 'images/badges/Wix Studio Badge.png',
    badgeW: 451,
    badgeH: 451,
    desc: "Wix's developer certification for Wix Studio, the platform I build client sites on."
  },
  {
    title: 'Make Academy — Intermediate',
    issuer: 'Make',
    year: '2025',
    badge: 'images/badges/Make Intermediate Badge.png',
    badgeW: 600,
    badgeH: 600,
    desc: "Make's intermediate certification in building automation scenarios, the tool behind my production automations."
  },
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
    desc: "Wix's certification in Velo, the JavaScript layer for custom code, CMS logic and APIs on Wix sites."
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
    desc: "Wix's certification in building accessible websites, a standard I now also check automatically."
  },
  {
    title: 'Codo a Codo',
    issuer: 'GCBA',
    year: '2024',
    img: 'images/Codo a Codo Certificate.jpg',
    w: 1754,
    h: 1240,
    desc: '208-hour web development program by the City of Buenos Aires, focused on JavaScript and Node.js.'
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
    desc: 'Short course on prompting language models from code to summarize, extract and transform text.'
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp JavaScript Algorithms and Data Structures Certificate.jpg',
    w: 1069,
    h: 720,
    desc: '300-hour certification in JavaScript fundamentals, algorithms and data structures, built through projects.'
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    year: '2023',
    img: 'images/Freecodecamp Responsive Web Design Certificate.jpg',
    w: 1069,
    h: 720,
    desc: '300-hour certification in HTML and CSS: responsive layouts built through hands-on projects.'
  },
  {
    title: 'Argentina Programa',
    issuer: 'INTI',
    year: '2023',
    img: 'images/Argentina Programa Certificate.jpg',
    w: 1949,
    h: 1241,
    desc: "Argentina's national programming program, on its junior web development track."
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
    desc: "Google's 8-course data analysis program; the ad campaign case study in Projects came from it."
  },
  {
    title: 'First Certificate Exam in English',
    issuer: 'Cambridge',
    year: '2016',
    img: 'images/First Certificate Exam in English.jpg',
    w: 1241,
    h: 709,
    desc: 'Cambridge English exam at CEFR level B2, passed at Grade B with a score of 176.'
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
        <Modal
          title={openCredential.title}
          subtitle={`${openCredential.issuer}${openCredential.year ? ` · ${openCredential.year}` : ''}`}
          onClose={closeModal}
          returnFocusTo={trigger}
        >
          <p className="modal-paragraph">{openCredential.desc}</p>
          {/* The issuer's own badge, where it exists: inside the certificate
              its logo is permitted use, which is why it lives here and not on
              the disc outside. */}
          {openCredential.badge && (
            <img
              className={`credential-official-badge${openCredential.img ? '' : ' is-alone'}`}
              src={`${process.env.PUBLIC_URL}/${openCredential.badge}`}
              alt={`${openCredential.issuer} official badge for ${openCredential.title}`}
              width={openCredential.badgeW}
              height={openCredential.badgeH}
              loading="lazy"
            />
          )}
          {openCredential.img && (
            <img
              className="credential-certificate"
              src={`${process.env.PUBLIC_URL}/${openCredential.img}`}
              alt={`${openCredential.title} certificate`}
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
