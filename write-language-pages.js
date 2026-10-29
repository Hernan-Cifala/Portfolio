// Runs after `npm run build` (the postbuild script). Writes build/es/index.html,
// the Spanish page: the same app, with the Spanish lang, title, description and
// link preview in the HTML itself, which is what search engines and link
// previews read. Both pages then point at each other with hreflang.
//
// Only once the Spanish dictionary has every key: until then the app does not
// offer Spanish in production either (src/i18n/index.js), and a /es/ page would
// show English under a Spanish address.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const buildDir = path.join(root, 'build');
const homepage = require('./package.json').homepage.replace(/\/$/, '');

// The dictionaries are plain object literals exported as ES modules; read them
// without a bundler by turning the export into a return value.
const loadDictionary = (file, name) => {
  const source = fs.readFileSync(path.join(root, 'src', 'i18n', file), 'utf8')
    .replace(new RegExp(`export default ${name};?\\s*$`), `return ${name};`);
  return new Function(source)();
};

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const missingKeys = (reference, other, prefix = '') =>
  Object.keys(reference).flatMap((key) => {
    const keyPath = prefix ? `${prefix}.${key}` : key;
    const value = other?.[key];
    if (isObject(reference[key])) return missingKeys(reference[key], isObject(value) ? value : undefined, keyPath);
    return value === undefined ? [keyPath] : [];
  });

const en = loadDictionary('en.js', 'en');
const es = loadDictionary('es.js', 'es');
const missing = missingKeys(en, es);
if (missing.length > 0) {
  console.log(`Language pages: Spanish has ${missing.length} of ${missingKeys(en, {}).length} texts missing, so /es/ is not written.`);
  process.exit(0);
}

const escapeAttribute = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Every replacement has to match exactly once: a page that silently kept an
// English tag would look finished and still preview in English.
const replaceOnce = (html, pattern, replacement, what) => {
  const matches = html.match(new RegExp(pattern.source, 'g')) || [];
  if (matches.length !== 1) {
    throw new Error(`Language pages: expected one ${what} in build/index.html, found ${matches.length}.`);
  }
  return html.replace(pattern, replacement);
};

const urls = { en: `${homepage}/`, es: `${homepage}/es/` };
// One preview image per language, with the hero's own words in it; the alt
// text repeats them.
const images = { en: `${homepage}/og-image.png`, es: `${homepage}/og-image-es.png` };
const imageAlt = (dictionary) => `Hernán Cifalá, ${dictionary.hero.eyebrow}. ${dictionary.hero.title}`;
const alternates =
  `<link rel="alternate" hreflang="en" href="${urls.en}"/>` +
  `<link rel="alternate" hreflang="es" href="${urls.es}"/>` +
  `<link rel="alternate" hreflang="x-default" href="${urls.en}"/>`;

const englishFile = path.join(buildDir, 'index.html');
const english = fs.readFileSync(englishFile, 'utf8');
if (english.includes('hreflang=')) {
  throw new Error('Language pages: build/index.html already has hreflang links; run a fresh build.');
}

const localize = (html, dictionary, language) => {
  const meta = dictionary.meta;
  let out = replaceOnce(html, /<html lang="[^"]*"/, `<html lang="${language}"`, '<html lang>');
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${escapeAttribute(meta.title)}</title>`, '<title>');
  out = replaceOnce(out, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${escapeAttribute(meta.description)}"`, 'meta description');
  out = replaceOnce(out, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escapeAttribute(meta.title)}"`, 'og:title');
  out = replaceOnce(out, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escapeAttribute(meta.description)}"`, 'og:description');
  out = replaceOnce(out, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${urls[language]}"`, 'og:url');
  out = replaceOnce(out, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${images[language]}"`, 'og:image');
  out = replaceOnce(out, /<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${escapeAttribute(imageAlt(dictionary))}"`, 'og:image:alt');
  return replaceOnce(out, /<\/head>/, `${alternates}</head>`, '</head>');
};

const spanish = localize(english, es, 'es');
fs.writeFileSync(englishFile, localize(english, en, 'en'));
fs.mkdirSync(path.join(buildDir, 'es'), { recursive: true });
fs.writeFileSync(path.join(buildDir, 'es', 'index.html'), spanish);
console.log(`Language pages: wrote build/es/index.html and linked both pages (${urls.en}, ${urls.es}).`);
