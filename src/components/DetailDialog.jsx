import { useEffect, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function DetailDialog({ open, onClose, onClosed, title, children, quiet, wide = false }) {
  const ref = useRef(null);
  const closeButton = useRef(null);
  const previousFocus = useRef(null);
  const previousOverflow = useRef('');

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      previousFocus.current = document.activeElement;
      previousOverflow.current = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }, [open]);
  useLayoutEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open, title]);
  useEffect(() => () => {
    document.body.style.overflow = previousOverflow.current;
  }, []);

  function finishClose() {
    if (open) return;
    ref.current.close();
    document.body.style.overflow = previousOverflow.current;
    if (previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
    onClosed?.();
  }

  function keepFocus(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const controls = [...ref.current.querySelectorAll('a[href], button, input, textarea, select, summary, [tabindex]')]
      .filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length > 0);
    if (!controls.length) return;
    const index = controls.indexOf(document.activeElement);
    if (event.shiftKey ? index <= 0 : index === controls.length - 1) {
      event.preventDefault();
      (event.shiftKey ? controls.at(-1) : controls[0]).focus();
    }
  }

  return <dialog ref={ref} className={'detail-dialog' + (wide ? ' is-wide' : '')}
    aria-labelledby="detail-dialog-title" onKeyDown={keepFocus}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <AnimatePresence onExitComplete={finishClose}>
      {open && <motion.section key="detail-content" initial={quiet ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: quiet ? 0 : 10 }}
        transition={{ duration: quiet ? 0 : .18 }} className="dialog-content overflow-hidden rounded-2xl border border-edge bg-panel shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-edge bg-panel px-6 py-5 sm:px-8">
          <h2 id="detail-dialog-title" className="font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl">{title}</h2>
          <button ref={closeButton} type="button" className="icon-button shrink-0" aria-label="Close details" onClick={onClose}><X size={20}/></button>
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
      </motion.section>}
    </AnimatePresence>
  </dialog>;
}
