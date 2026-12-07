import { motion } from 'framer-motion';
import { motionEase, motionTime } from '../motion';

export default function MotionReveal({ children, quiet, delay = 0, className = '', as = 'div', ...props }) {
  const Tag = motion[as];
  return <Tag {...props} className={`motion-reveal ${className}`} initial={quiet ? false : { opacity: 0 }} animate={quiet ? { opacity: 1 } : undefined} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .12 }} transition={{ duration: quiet ? 0 : motionTime.reveal, delay: quiet ? 0 : delay, ease: motionEase }}>{children}</Tag>;
}
