import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function DetailDialog({ open, onClose, title, children, quiet, wide = false, full = false }) {
  const ref = useRef(null);
  const previousFocus = useRef(null);
  const previousOverflow = useRef('');
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      previousFocus.current = document.activeElement;
      previousOverflow.current = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    }
  }, [open]);
  useEffect(() => () => {
    document.body.style.overflow = previousOverflow.current;
  }, []);
  function finishClose() {
    if (!open) {
      ref.current.close();
      document.body.style.overflow = previousOverflow.current;
      if (previousFocus.current?.isConnected) previousFocus.current.focus({ preventScroll: true });
    }
  }
  function keepFocus(event) {
    if (event.key !== 'Tab') return;
    const controls = [...ref.current.querySelectorAll('a[href], button, input, textarea, select, summary, [tabindex]')].filter(element => !element.disabled && element.tabIndex >= 0 && element.getClientRects().length > 0);
    event.preventDefault();
    if (!controls.length) return;
    const current = controls.indexOf(document.activeElement);
    const next = current < 0 ? (event.shiftKey ? controls.length - 1 : 0) : (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
    controls[next].focus();
  }
  return <dialog ref={ref} className={`detail-dialog ${wide ? 'is-wide' : ''} ${full ? 'is-full' : ''}`} aria-labelledby="detail-dialog-title" onKeyDown={keepFocus} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <AnimatePresence onExitComplete={finishClose}>
      {open && <motion.section key="detail-content" initial={quiet ? false : full ? { clipPath: 'inset(0 0 100% 0)', opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)' }} exit={quiet ? { opacity: 0 } : full ? { clipPath: 'inset(0 0 100% 0)', opacity: 1 } : { opacity: 0, y: 12, scale: .99 }} transition={quiet ? { duration: 0 } : { duration: full ? .4 : .22, ease: [.22, 1, .36, 1] }} className="dialog-content overflow-hidden rounded-2xl border border-edge bg-panel shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-6 border-b border-edge bg-panel px-6 py-5 sm:px-8"><h2 id="detail-dialog-title" className="font-display text-3xl font-normal leading-tight tracking-tight text-white sm:text-4xl">{title}</h2><button type="button" className="icon-button shrink-0" aria-label="Close details" onClick={onClose}><X size={20} /></button></div>
        <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
      </motion.section>}
    </AnimatePresence>
  </dialog>;
}
