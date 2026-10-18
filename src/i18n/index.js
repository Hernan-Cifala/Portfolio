import React, { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import en from './en';
import es from './es';

export const LANGUAGES = ['en', 'es'];
const DEFAULT_LANGUAGE = 'en';
const STORAGE_KEY = 'portfolio-language';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// Paths of every text in `reference` that `other` does not have. Arrays count as
// one text each: a translation may need a different number of paragraphs.
export const missingKeys = (reference, other, prefix = '') =>
  Object.keys(reference).flatMap((key) => {
    const path = prefix ? `${prefix}.${key}` : key;
    const value = other?.[key];
    if (isObject(reference[key])) return missingKeys(reference[key], isObject(value) ? value : undefined, path);
    return value === undefined ? [path] : [];
  });

// Keys in a translation that English does not have, or that hold a different
// kind of value: a typo in a key would otherwise sit there unused while the
// English text it was meant to replace keeps showing.
export const unexpectedKeys = (reference, other, prefix = '') =>
  Object.keys(other).flatMap((key) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (!(key in reference)) return [path];
    const expected = reference[key];
    const value = other[key];
    if (isObject(expected)) return isObject(value) ? unexpectedKeys(expected, value, path) : [path];
    if (Array.isArray(expected)) return Array.isArray(value) && value.every((item) => typeof item === 'string') ? [] : [path];
    return typeof value === typeof expected ? [] : [path];
  });

const merge = (reference, other) =>
  Object.fromEntries(
    Object.keys(reference).map((key) => {
      const value = other?.[key];
      if (isObject(reference[key])) return [key, merge(reference[key], isObject(value) ? value : undefined)];
      return [key, value === undefined ? reference[key] : value];
    })
  );

const missingSpanish = missingKeys(en, es);
export const SPANISH_COMPLETE = missingSpanish.length === 0;

// A Spanish page with English holes would also announce that English with a
// Spanish voice, since <html lang> says "es". So a production build only offers
// Spanish once every text has its translation; development and tests always
// do, so the switch can be built and checked before the texts exist.
export const SWITCH_ENABLED = SPANISH_COMPLETE || process.env.NODE_ENV !== 'production';

const dictionaries = { en, es: merge(en, es) };

// Fills {name} placeholders. Plain string replacement: the result is rendered as
// text, never as markup.
export const format = (template, values) =>
  template.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));

// localStorage throws in some privacy modes; the site works the same without it,
// it just forgets the choice.
const readStored = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeStored = (language) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Nothing to do: the choice holds for this visit.
  }
};

// Each language has its own address: English at the root, Spanish under /es/.
// The build writes a second page there with the Spanish title, description and
// link preview, which is what search engines and link previews read, since
// they do not run the script that switches the texts.
const BASE = process.env.PUBLIC_URL || '';

export const languageFromPath = (pathname) =>
  pathname === `${BASE}/es` || pathname.startsWith(`${BASE}/es/`) ? 'es' : DEFAULT_LANGUAGE;

export const pathForLanguage = (language) => `${BASE}/${language === DEFAULT_LANGUAGE ? '' : `${language}/`}`;

// Resolved before the first render, in the state initializer, so the page is
// never painted in one language and then repainted in the other. The address
// comes first: a link to /es/ has to open in Spanish. Then an explicit choice,
// then the browser language, which only counts once the Spanish texts are
// complete: until then a Spanish-language browser would land on a
// half-translated page by default.
const initialLanguage = () => {
  if (!SWITCH_ENABLED) return DEFAULT_LANGUAGE;
  if (languageFromPath(window.location.pathname) !== DEFAULT_LANGUAGE) {
    return languageFromPath(window.location.pathname);
  }
  const stored = readStored();
  if (LANGUAGES.includes(stored)) return stored;
  if (SPANISH_COMPLETE) {
    const browser = (window.navigator.language || '').slice(0, 2).toLowerCase();
    if (LANGUAGES.includes(browser)) return browser;
  }
  return DEFAULT_LANGUAGE;
};

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(initialLanguage);

  // Only an explicit choice is stored: a language picked up from the browser
  // stays a guess, and follows the browser if it changes.
  const setLanguage = useCallback((next) => {
    if (!LANGUAGES.includes(next)) return;
    writeStored(next);
    setLanguageState(next);
  }, []);

  const t = dictionaries[language];

  // <html lang> is what makes a screen reader pick the right voice, so it has to
  // follow the language of the text. The title is the one text React does not
  // render, so it is set here too.
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
  }, [language, t]);

  // The address follows the language, so a reload or a shared link opens in the
  // language on screen. replaceState and not pushState: switching language is not
  // a step the back button should undo. The #section part is kept.
  useLayoutEffect(() => {
    if (!SWITCH_ENABLED) return;
    const target = pathForLanguage(language);
    if (window.location.pathname !== target) {
      window.history.replaceState(window.history.state, '', `${target}${window.location.search}${window.location.hash}`);
    }
  }, [language]);

  // Development only: a missing translation is a fallback to English, and a
  // fallback nobody hears about looks like a finished page.
  useLayoutEffect(() => {
    if (process.env.NODE_ENV !== 'development' || language !== 'es' || SPANISH_COMPLETE) return;
    console.warn(
      `Spanish: ${missingSpanish.length} of ${missingKeys(en, {}).length} texts missing, shown in English.`,
      missingSpanish
    );
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage has to be used inside a LanguageProvider.');
  return context;
};
