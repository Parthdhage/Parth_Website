import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { motionEase, motionTime } from '../motion';

// A finite reveal on a small surface. Content stays visible without clip-path support.
export default function ClipReveal({ children, quiet, className = '' }) {
  const ref = useRef(null);
  // Observe an unclipped parent so an initially clipped child cannot block its own reveal.
  const seen = useInView(ref, { once: true, amount: .15 });
  return <div ref={ref} className={className}><motion.div className="clip-reveal" initial={quiet ? false : { clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: quiet || seen ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }} transition={{ duration: quiet ? 0 : motionTime.reveal, ease: motionEase }}>{children}</motion.div></div>;
}
