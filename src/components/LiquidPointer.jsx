import { useEffect } from 'react';

// One listener and one settling frame loop for all typographic reveals on the page.
export default function LiquidPointer({ quiet }) {
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine)');
    if (quiet || navigator.connection?.saveData || !CSS.supports('clip-path', 'ellipse(1px 1px at 0 0)')) return;
    let active = null, ink = null, bounds = null, frame = 0, time = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    function clear() {
      cancelAnimationFrame(frame); frame = 0; time = 0;
      if (ink) { ink.style.opacity = '0'; ink.style.clipPath = 'ellipse(0px 0px at 0px 0px)'; }
      active?.removeAttribute('data-liquid-active'); active = ink = bounds = null;
    }
    function draw(now) {
      frame = 0;
      if (!active) return;
      const dt = Math.min(32, now - (time || now)); time = now;
      const dx = tx - x, dy = ty - y, ease = 1 - Math.exp(-dt / 42);
      x += dx * ease; y += dy * ease;
      const r = Math.min(92, Math.max(45, bounds.height * .32));
      ink.style.opacity = '1';
      ink.style.clipPath = `ellipse(${(r + Math.min(24, Math.abs(dx) * .15)).toFixed(1)}px ${(r + Math.min(20, Math.abs(dy) * .15)).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
      if (Math.abs(dx) + Math.abs(dy) > .3) frame = requestAnimationFrame(draw);
      else { ink.style.clipPath = `ellipse(${r}px ${r}px at ${tx.toFixed(1)}px ${ty.toFixed(1)}px)`; time = 0; }
    }
    function move(event) {
      if (event.pointerType !== 'mouse' || !media.matches || document.querySelector('dialog[open]:not(.is-full)')) return clear();
      const target = event.target.closest('[data-liquid-surface]');
      if (!target) return clear();
      if (target !== active) {
        clear(); active = target; ink = target.querySelector('.liquid-ink');
        if (!ink) return clear();
        bounds = target.getBoundingClientRect();
        x = event.clientX - bounds.left; y = event.clientY - bounds.top;
      }
      tx = event.clientX - bounds.left; ty = event.clientY - bounds.top;
      active.setAttribute('data-liquid-active', 'true');
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const out = event => { if (!event.relatedTarget) clear(); };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerout', out, { passive: true });
    document.addEventListener('keydown', clear);
    document.addEventListener('visibilitychange', clear);
    window.addEventListener('scroll', clear, { passive: true });
    window.addEventListener('resize', clear, { passive: true });
    window.addEventListener('blur', clear); media.addEventListener('change', clear);
    return () => {
      clear(); document.removeEventListener('pointermove', move); document.removeEventListener('pointerout', out);
      document.removeEventListener('keydown', clear); document.removeEventListener('visibilitychange', clear);
      window.removeEventListener('scroll', clear); window.removeEventListener('resize', clear); window.removeEventListener('blur', clear); media.removeEventListener('change', clear);
    };
  }, [quiet]);
  return null;
}
