import { useEffect, useRef } from 'react';

/** Native modal dialogs provide focus containment, background inertness and focus return. */
export default function Modal({ open, onClose, labelledBy, children, className = '', drawer = false, dismissible = true }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const dismissibleRef = useRef(dismissible);
  dismissibleRef.current = dismissible;

  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    const desktop = window.matchMedia('(min-width: 1024px)');
    if (drawer && desktop.matches) {
      closeRef.current();
      return undefined;
    }
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    const cancel = (event) => {
      event.preventDefault();
      if (dismissibleRef.current) closeRef.current();
    };
    const resize = () => {
      if (desktop.matches) closeRef.current();
    };
    const trapFocus = (event) => {
      if (event.key !== 'Tab') return;
      const controls = [...dialog.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]')]
        .filter(element => element.tabIndex >= 0 && !element.disabled && element.getClientRects().length);
      const first = controls[0];
      const last = controls.at(-1);
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    dialog.addEventListener('cancel', cancel);
    dialog.addEventListener('keydown', trapFocus);
    if (drawer) desktop.addEventListener('change', resize);
    return () => {
      dialog.removeEventListener('cancel', cancel);
      dialog.removeEventListener('keydown', trapFocus);
      if (drawer) desktop.removeEventListener('change', resize);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [open, drawer]);

  if (!open) return null;
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      className={`${drawer ? 'modal-drawer' : 'modal-panel'} ${className}`}
      onClick={(event) => {
        if (event.target !== event.currentTarget || !dismissible) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
