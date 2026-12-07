import { useEffect, useRef } from 'react';
import ClipReveal from './ClipReveal';

export default function HeroIdentity({ quiet }) {
  const surface = useRef(null);
  const ink = useRef(null);
  useEffect(() => {
    const host = surface.current, layer = ink.current;
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    // Save-data and touch devices get the same readable identity without the pointer effect.
    if (quiet || navigator.connection?.saveData || !CSS.supports('clip-path', 'ellipse(50px 50px at 50px 50px)')) return;
    let frame = 0, bounds = null, visible = false;
    let x = 0, y = 0, targetX = 0, targetY = 0, lastTime = 0;
    function draw(time) {
      frame = 0;
      if (!visible) return;
      const dt = Math.min(32, time - (lastTime || time)); lastTime = time;
      const ease = 1 - Math.exp(-dt / 45);
      const dx = targetX - x, dy = targetY - y;
      x += dx * ease; y += dy * ease;
      // Bounded velocity deformation; no SVG filters, canvas, or full-page mask.
      const rx = 76 + Math.min(23, Math.abs(dx) * .16);
      const ry = 76 + Math.min(20, Math.abs(dy) * .16);
      layer.style.clipPath = `ellipse(${rx.toFixed(1)}px ${ry.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
      layer.style.opacity = '1';
      if (Math.abs(dx) + Math.abs(dy) > .3) frame = requestAnimationFrame(draw);
      else { layer.style.clipPath = `ellipse(76px 76px at ${targetX.toFixed(1)}px ${targetY.toFixed(1)}px)`; lastTime = 0; }
    }
    function hide() {
      visible = false; bounds = null; lastTime = 0;
      cancelAnimationFrame(frame); frame = 0;
      layer.style.opacity = '0'; layer.style.clipPath = 'ellipse(0px 0px at 0px 0px)';
      host.removeAttribute('data-liquid-active');
    }
    function move(event) {
      if (event.pointerType !== 'mouse' || !pointer.matches || document.querySelector('dialog[open]')) return hide();
      // Cache layout once on entry, never on every pointer event/frame.
      bounds ||= host.getBoundingClientRect();
      targetX = event.clientX - bounds.left; targetY = event.clientY - bounds.top;
      if (!visible) { x = targetX; y = targetY; visible = true; }
      host.setAttribute('data-liquid-active', 'true');
      if (!frame) frame = requestAnimationFrame(draw);
    }
    host.addEventListener('pointermove', move, { passive: true });
    host.addEventListener('pointerleave', hide, { passive: true });
    document.addEventListener('keydown', hide);
    document.addEventListener('visibilitychange', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', hide, { passive: true });
    window.addEventListener('resize', hide, { passive: true });
    pointer.addEventListener('change', hide);
    return () => {
      hide(); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', hide);
      document.removeEventListener('keydown', hide); document.removeEventListener('visibilitychange', hide);
      window.removeEventListener('blur', hide); window.removeEventListener('scroll', hide); window.removeEventListener('resize', hide); pointer.removeEventListener('change', hide);
    };
  }, [quiet]);
  return <ClipReveal quiet={quiet}><div className="identity-surface" ref={surface}>
    <h1 id="hero-title" className="identity-type">Parth<br />Dhage<span>.</span></h1>
    <div ref={ink} className="identity-ink" aria-hidden="true"><div className="identity-type">Parth<br />Dhage<span>.</span></div></div>
  </div></ClipReveal>;
}
