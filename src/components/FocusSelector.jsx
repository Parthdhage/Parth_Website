import { motion } from 'framer-motion';
import ChoiceTabs from './ChoiceTabs';
import { motionEase, motionTime } from '../motion';

export const focusAreas = [
  { label: 'Python', filter: 'all', text: 'I build Python tools that connect data, backend services, and useful interfaces.' },
  { label: 'Machine learning', filter: 'ai', text: 'I build machine learning models for text classification and performance prediction.' },
  { label: 'Full stack', filter: 'web', text: 'I build full-stack applications around APIs, clear workflows, and responsive interfaces.' },
];
export default function FocusSelector({ selected, onSelect, quiet }) {
  return <div className="focus-selector"><ChoiceTabs items={focusAreas} selected={selected} onSelect={onSelect} prefix="focus" label="Explore my focus" /><motion.div className="focus-panel" role="tabpanel" id={`focus-panel-${selected}`} aria-labelledby={`focus-tab-${selected}`} tabIndex={0} key={selected} initial={quiet ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: quiet ? 0 : motionTime.content, ease: motionEase }}><p>{focusAreas[selected].text}</p></motion.div></div>;
}
