import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorHalo({ quiet }) {
  const [fine, setFine] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState('');
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 550, damping: 42, mass: .45 });
  const sy = useSpring(y, { stiffness: 550, damping: 42, mass: .45 });
  useEffect(() => {
    const query = matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!fine || quiet) { setVisible(false); return; }
    let started = false;
    const hide = () => { started = false; setVisible(false); setPressed(false); setLabel(''); };
    const move = event => {
      if (event.pointerType !== 'mouse') return hide();
      if (!started) { sx.jump(event.clientX); sy.jump(event.clientY); started = true; }
      x.set(event.clientX); y.set(event.clientY); setVisible(true);
      setInteractive(Boolean(event.target.closest('a, button, summary, input, textarea, select')));
      setLabel(event.target.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || '');
    };
    const down = event => event.pointerType === 'mouse' ? setPressed(true) : hide();
    const up = () => setPressed(false);
    const out = event => { if (!event.relatedTarget) hide(); };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointerout', out, { passive: true });
    document.addEventListener('keydown', hide);
    window.addEventListener('blur', hide);
    return () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up); document.removeEventListener('pointerout', out);
      document.removeEventListener('keydown', hide); window.removeEventListener('blur', hide);
    };
  }, [fine, quiet, sx, sy, x, y]);
  if (!fine || quiet) return null;
  return <motion.div aria-hidden="true" className="cursor-halo" style={{ x: sx, y: sy }} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: .14 }}><motion.span className="cursor-outline" animate={{ scale: pressed ? .8 : label ? 2.6 : interactive ? 1.55 : 1, borderRadius: interactive ? '46% 54% 58% 42% / 44% 46% 54% 56%' : '50%', borderColor: interactive ? 'var(--accent-deep)' : '#537b6866', backgroundColor: label ? 'var(--ink)' : interactive ? '#d0e7931a' : '#d0e79300' }} transition={{ type: 'spring', stiffness: 380, damping: 28 }} />{label && <span className="cursor-label">{label}</span>}<span className={`cursor-point ${interactive ? 'opacity-0' : ''}`} /></motion.div>;
}
