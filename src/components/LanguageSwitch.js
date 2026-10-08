import React from 'react';
import { SWITCH_ENABLED, useLanguage } from '../i18n';

// Each option is named in its own language and marked with its own lang, so a
// screen reader says "Español" with a Spanish voice even on the English page.
// The accessible name starts with the visible code (WCAG 2.5.3), so speech input
// can say what the button shows.
const OPTIONS = [
  { code: 'en', short: 'EN', name: 'EN, English' },
  { code: 'es', short: 'ES', name: 'ES, Español' }
];

const LanguageSwitch = () => {
  const { language, setLanguage, t } = useLanguage();
  if (!SWITCH_ENABLED) return null;

  return (
    <div className="language-switch" role="group" aria-label={t.header.language}>
      {OPTIONS.map(({ code, short, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
        >
          {short}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
