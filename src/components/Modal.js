import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { format, useLanguage } from '../i18n';

const FOCUSABLE = 'a[href], button, [tabindex]:not([tabindex="-1"])';

// The one dialog of the site, shared by Projects and Education so both have the
// same frame, header and footer, and the same behaviour:
//   - Rendered into <body> through a portal. Every section is position: sticky
//     with a z-index, which makes it a stacking context: a dialog rendered inside
//     one was painted under every section that comes after it.
//   - The page behind does not scroll. The lock goes on <html>, not <body>: html
//     sets overflow-x, so it is html and not body that scrolls the page.
//   - Escape closes, Tab cycles inside, and focus goes back to the element that
//     opened it (passed in, because a pointer click does not always focus it).
const Modal = ({ title, subtitle, links = [], onClose, returnFocusTo, children }) => {
  const { t } = useLanguage();
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = dialogRef.current?.querySelectorAll(FOCUSABLE);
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
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      returnFocusTo?.focus();
    };
  }, [onClose, returnFocusTo]);

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <h3 className="modal-title" id={titleId}>{title}</h3>
        <div className="modal-border"></div>
        {subtitle && <p className="modal-subtitle">{subtitle}</p>}
        {children}
        <div className="modal-footer">
          {links.map((link) => (
            // aria-label repeats the visible text on purpose: it overrides the
            // link's name, so dropping it would lose the text and leave only the
            // warning.
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="modal-link"
               aria-label={format(t.modal.externalLinkLabel, { text: link.text })}>
              {link.text}
            </a>
          ))}
          <button type="button" onClick={onClose} className="btn btn-secondary close-modal">{t.modal.close}</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
