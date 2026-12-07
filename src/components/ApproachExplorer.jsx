import { useState } from 'react';
import { motion } from 'framer-motion';
import ChoiceTabs from './ChoiceTabs';
import { motionEase, motionTime } from '../motion';

const approaches = [
  { label: 'What I build', text: 'Python tools, predictive models, data applications, and web software that connect an interface to useful services.', href: '#work', link: 'Explore the projects' },
  { label: 'What I’m working on', text: 'An AI-based data analyst with CSV profiling, analytical functions, and LLM tool selection using FastAPI and Pandas. The core data functions are implemented; LLM function selection is still in development.', href: '#work', link: 'See the current work' },
  { label: 'What matters to me', text: 'Clear inputs, useful outputs, and knowing how the pieces fit together. My work with Team VARCAS also taught me to look at system integration and testing alongside the software.', href: '#experience', link: 'Explore my experience' },
];
export default function ApproachExplorer({ quiet }) {
  const [selected, setSelected] = useState(0);
  const item = approaches[selected];
  return <div className="intro-columns approach-explorer"><ChoiceTabs items={approaches} selected={selected} onSelect={setSelected} prefix="approach" label="How I work" orientation="vertical" /><motion.div className="approach-panel" role="tabpanel" id={`approach-panel-${selected}`} aria-labelledby={`approach-tab-${selected}`} tabIndex={0} key={selected} initial={quiet ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: quiet ? 0 : motionTime.content, ease: motionEase }}><p>{item.text}</p><a className="inline-link" href={item.href}>{item.link} ↗</a></motion.div></div>;
}
