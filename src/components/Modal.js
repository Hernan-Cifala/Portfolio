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
//   - The page behind is inert while it is open: aria-modal alone left the page
//     in the accessibility tree, so a screen reader's virtual cursor could read
//     past the end of the dialog into the page.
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

      // Tab is always moved by hand, not only at the ends: Safari by default skips
      // links when tabbing, so from the close button Shift+Tab never reached the
      // first element (a link) and the browser moved focus out of the dialog.
      const focusables = [...(dialogRef.current?.querySelectorAll(FOCUSABLE) ?? [])];
      if (focusables.length === 0) return;

      event.preventDefault();
      const current = focusables.indexOf(document.activeElement);
      const step = event.shiftKey ? -1 : 1;
      const next = current === -1
        ? (event.shiftKey ? focusables.length - 1 : 0)
        : (current + step + focusables.length) % focusables.length;
      focusables[next].focus();
    };

    document.addEventListener('keydown', onKeyDown);
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    // Only what this effect made inert is restored: anything already inert stays so.
    const behind = [...document.body.children]
      .filter((el) => !el.contains(dialogRef.current) && !el.inert);
    behind.forEach((el) => { el.inert = true; });
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      root.style.overflow = previousOverflow;
      behind.forEach((el) => { el.inert = false; });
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
