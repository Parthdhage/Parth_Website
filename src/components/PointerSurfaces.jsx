import { useEffect } from 'react';

// Bounded, event-driven transforms. No React pointer renders or permanent frame loop.
export default function PointerSurfaces({ quiet }) {
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine)');
    if (quiet || navigator.connection?.saveData) return;
    let active = null, bounds = null, frame = 0, pointerX = 0, pointerY = 0;
    function clear() {
      cancelAnimationFrame(frame); frame = 0;
      if (active) { active.style.removeProperty('--pointer-x'); active.style.removeProperty('--pointer-y'); active.removeAttribute('data-pointer-active'); }
      active = bounds = null;
    }
    function draw() {
      frame = 0;
      if (!active || !bounds) return;
      active.style.setProperty('--pointer-x', Math.max(-1, Math.min(1, (pointerX - bounds.left) / bounds.width * 2 - 1)).toFixed(3));
      active.style.setProperty('--pointer-y', Math.max(-1, Math.min(1, (pointerY - bounds.top) / bounds.height * 2 - 1)).toFixed(3));
    }
    function move(event) {
      if (!media.matches || event.pointerType !== 'mouse' || document.querySelector('dialog[open]')) return clear();
      const target = event.target.closest('[data-pointer-surface], .pill-button');
      if (target !== active) { clear(); if (target) { active = target; bounds = target.getBoundingClientRect(); active.setAttribute('data-pointer-active', 'true'); } }
      if (!active) return;
      pointerX = event.clientX; pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const out = event => { if (!event.relatedTarget) clear(); };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', out, { passive: true });
    document.addEventListener('pointerdown', clear, { passive: true });
    document.addEventListener('keydown', clear); document.addEventListener('visibilitychange', clear);
    window.addEventListener('scroll', clear, { passive: true }); window.addEventListener('resize', clear, { passive: true }); window.addEventListener('blur', clear); media.addEventListener('change', clear);
    return () => { clear(); document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out); document.removeEventListener('pointerdown', clear); document.removeEventListener('keydown', clear); document.removeEventListener('visibilitychange', clear); window.removeEventListener('scroll', clear); window.removeEventListener('resize', clear); window.removeEventListener('blur', clear); media.removeEventListener('change', clear); };
  }, [quiet]);
  return null;
}
