import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';
import en from './i18n/en';
import es from './i18n/es';
import { format, languageFromPath, missingKeys, pathForLanguage, unexpectedKeys } from './i18n';

afterEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = 'en';
  window.history.replaceState(null, '', '/');
});

describe('Dictionaries', () => {
  test('Spanish has no key that English lacks, and no key of the wrong kind', () => {
    // A misspelt key would sit unused while the English text keeps showing.
    expect(unexpectedKeys(en, es)).toEqual([]);
  });

  test('the shape checks catch what they are meant to catch', () => {
    const reference = { a: 'x', group: { b: 'y' }, list: ['p'] };
    expect(missingKeys(reference, { a: 'x' })).toEqual(['group.b', 'list']);
    expect(unexpectedKeys(reference, { typo: 'x', group: 'flat', list: 'not a list' }))
      .toEqual(['typo', 'group', 'list']);
  });

  test('format fills placeholders and leaves unknown ones visible', () => {
    expect(format('{title} certificate', { title: 'Codo a Codo' })).toBe('Codo a Codo certificate');
    expect(format('{title}, {year}', { title: 'X' })).toBe('X, {year}');
  });
});

describe('Language switch', () => {
  test('starts in English, with html lang to match', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /^EN, English$/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /^ES, Español$/ })).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.lang).toBe('en');
  });

  test('switching to Spanish sets html lang and remembers the choice', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^ES, Español$/ }));
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByRole('button', { name: /^ES, Español$/ })).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('portfolio-language')).toBe('es');
  });

  test('a stored choice is applied on load', () => {
    window.localStorage.setItem('portfolio-language', 'es');
    render(<App />);
    expect(document.documentElement.lang).toBe('es');
  });

  test('each option is marked with its own language', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /^ES, Español$/ })).toHaveAttribute('lang', 'es');
    expect(screen.getByRole('button', { name: /^EN, English$/ })).toHaveAttribute('lang', 'en');
  });

  test('the /es/ address opens in Spanish, ahead of a stored choice', () => {
    window.localStorage.setItem('portfolio-language', 'en');
    window.history.replaceState(null, '', '/es/');
    render(<App />);
    expect(document.documentElement.lang).toBe('es');
  });

  test('the address follows the language, keeping the section', () => {
    window.history.replaceState(null, '', '/#projects');
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^ES, Español$/ }));
    expect(window.location.pathname + window.location.hash).toBe('/es/#projects');
    fireEvent.click(screen.getByRole('button', { name: /^EN, English$/ }));
    expect(window.location.pathname + window.location.hash).toBe('/#projects');
  });

  test('maps addresses and languages both ways', () => {
    expect(languageFromPath('/es/')).toBe('es');
    expect(languageFromPath('/es')).toBe('es');
    expect(languageFromPath('/')).toBe('en');
    expect(languageFromPath('/escape/')).toBe('en');
    expect(pathForLanguage('es')).toBe('/es/');
    expect(pathForLanguage('en')).toBe('/');
  });

  test('public/index.html carries the English title and description of the dictionary', () => {
    // The root page is plain HTML, read before any script runs: if it drifted
    // from en.js, search results would say something the site no longer does.
    const html = require('fs').readFileSync(require('path').join(__dirname, '..', 'public', 'index.html'), 'utf8');
    const attr = (pattern) => html.match(pattern)?.[1];
    expect(attr(/<title>([^<]*)<\/title>/)).toBe(en.meta.title);
    expect(attr(/property="og:title" content="([^"]*)"/)).toBe(en.meta.title);
    expect(attr(/name="description"\s+content="([^"]*)"/)).toBe(en.meta.description);
    expect(attr(/property="og:description"\s+content="([^"]*)"/)).toBe(en.meta.description);
  });
});

describe('App shell', () => {
  test('has exactly one h1, and it is the hero claim', () => {
    // The site name in the header used to be a second <h1>.
    const { container } = render(<App />);
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveClass('hero-title');
  });

  test('every navigation link points to a section that exists', () => {
    const { container } = render(<App />);
    // The site has no router: navigation is anchors, so these ids are the
    // contract. Read from the nav itself, so a new link cannot go untested.
    const links = within(screen.getByRole('navigation')).getAllByRole('link');
    expect(links.map((a) => a.textContent)).toEqual(['About', 'Experience', 'Projects', 'Contact']);
    links.forEach((a) => {
      expect(container.querySelector(a.getAttribute('href'))).toBeInTheDocument();
    });
  });

  test('exposes a single main landmark', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  test('Escape closes the menu and returns focus to its button', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  test('the menu closes when focus leaves it, and not while it moves inside', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    const [first, second] = within(screen.getByRole('navigation')).getAllByRole('link');
    fireEvent.blur(toggle, { relatedTarget: first });
    fireEvent.blur(first, { relatedTarget: second });
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    fireEvent.blur(second, { relatedTarget: screen.getByRole('main') });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Education credentials', () => {
  const badgeName = /Wix Velo Certification\. Wix, 2024\. Open details/i;

  test('renders one badge per credential', () => {
    render(<App />);
    const track = screen.getByRole('list', { name: 'Certifications' });
    expect(within(track).getAllByRole('button')).toHaveLength(19);
  });

  test('has no category menu', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.category-menu')).not.toBeInTheDocument();
  });

  test('the automatic carousel can be paused and resumed', () => {
    render(<App />);
    // WCAG 2.2.2 is level A: anything that moves on its own needs a pause.
    const toggle = screen.getByRole('button', { name: /Pause the certifications carousel/i });
    fireEvent.click(toggle);
    expect(
      screen.getByRole('button', { name: /Resume the certifications carousel/i })
    ).toBeInTheDocument();
  });

  test('opens the certificate in a labelled dialog and returns focus on close', () => {
    render(<App />);
    const badge = screen.getByRole('button', { name: badgeName });
    fireEvent.click(badge);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: 'Wix Velo Certification' })).toBeInTheDocument();
    expect(within(dialog).getByAltText('Wix Velo Certification certificate')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(badge).toHaveFocus();
  });

  test('ChatGPT Prompt Engineering carries the year LinkedIn publishes', () => {
    render(<App />);
    // Its certificate has no date, so the badge takes 2023, the year LinkedIn
    // already publishes, and both agree.
    const badge = screen.getByRole('button', {
      name: /^ChatGPT Prompt Engineering for Developers\. DeepLearning\.AI, 2023\. Open details$/i
    });
    fireEvent.click(badge);
    expect(within(screen.getByRole('dialog')).getByText('DeepLearning.AI · 2023')).toBeInTheDocument();
  });

  test('the official issuer badge is shown only where one exists', () => {
    render(<App />);
    // Wix Velo has one; Codo a Codo does not. The badge belongs inside the
    // dialog, where the issuer's logo is permitted use.
    fireEvent.click(screen.getByRole('button', { name: /Wix Velo Certification\. Wix, 2024/i }));
    expect(
      within(screen.getByRole('dialog')).getByAltText(/Wix official badge for Wix Velo Certification/i)
    ).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });

    fireEvent.click(screen.getByRole('button', { name: /Codo a Codo 4\.0\. GCBA, 2024/i }));
    expect(
      within(screen.getByRole('dialog')).queryByAltText(/official badge/i)
    ).not.toBeInTheDocument();
  });
});

describe('Projects modal', () => {
  const openFirstModal = () => {
    render(<App />);
    fireEvent.click(
      screen.getByRole('button', { name: /Read more about Portfolio/i })
    );
    return screen.getByRole('dialog');
  };

  test('is not rendered until a project is opened', () => {
    render(<App />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('opens as a labelled modal dialog', () => {
    const dialog = openFirstModal();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    // The accessible name comes from the title, not from a hardcoded string.
    expect(within(dialog).getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument();
  });

  test('closes on Escape', () => {
    openFirstModal();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  test('closes with the Close button', () => {
    const dialog = openFirstModal();
    fireEvent.click(within(dialog).getByRole('button', { name: /close/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  // On <html>, not <body>: html sets overflow-x, so html is what scrolls the
  // page. A lock on body left the page scrolling behind the dialog.
  test('locks background scrolling while open and restores it on close', () => {
    openFirstModal();
    expect(document.documentElement.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.documentElement.style.overflow).not.toBe('hidden');
  });

  // Every section is sticky with a z-index, so a dialog rendered inside one is
  // painted under the sections after it.
  test('renders outside every section, directly under body', () => {
    const dialog = openFirstModal();
    expect(dialog.closest('section')).toBeNull();
    expect(dialog.closest('.modal-overlay').parentElement).toBe(document.body);
  });

  test('returns focus to the button that opened it', () => {
    render(<App />);
    const trigger = screen.getByRole('button', { name: /Read more about Portfolio/i });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveFocus();
  });

  test('each project card has a distinguishable trigger', () => {
    render(<App />);
    ['Portfolio', 'Legacy Portfolio', 'Sales Conversion Optimization'].forEach((title) => {
      expect(
        screen.getByRole('button', { name: `Read more about ${title}` })
      ).toBeInTheDocument();
    });
  });
});
