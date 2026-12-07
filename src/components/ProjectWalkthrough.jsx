import { useState } from 'react';
import { motion } from 'framer-motion';
import ChoiceTabs from './ChoiceTabs';
import { motionEase, motionTime } from '../motion';

const labels = {
  emotion: ['Training', 'Serving & evaluation'],
  analyst: ['Data API', 'Tests & LLM work'],
  agri: ['Trading workflow', 'Storage & contracts'],
  gpa: ['Features', 'Serving predictions'],
  axlemetry: ['Connected calculators', 'My contribution'],
  ebaja: ['Electrical controls', 'Simulation & layout'],
};
export default function ProjectWalkthrough({ project, quiet }) {
  const [selected, setSelected] = useState(0);
  if (project.details.length < 2) return <p>{project.details[0]}</p>;
  const items = project.details.map((text, index) => ({ text, label: labels[project.id]?.[index] || `Step ${index + 1}` }));
  return <div className="project-walkthrough"><ChoiceTabs items={items} selected={selected} onSelect={setSelected} prefix={`build-${project.id}`} label={`${project.title} implementation`} /><div className="walkthrough-progress" aria-hidden="true"><motion.span animate={{ scaleX: (selected + 1) / items.length }} transition={{ duration: quiet ? 0 : motionTime.content, ease: motionEase }} /></div><motion.div className="walkthrough-panel" key={selected} role="tabpanel" id={`build-${project.id}-panel-${selected}`} aria-labelledby={`build-${project.id}-tab-${selected}`} tabIndex={0} initial={quiet ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: quiet ? 0 : motionTime.content, ease: motionEase }}><span className="walkthrough-index">{String(selected + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span><p>{items[selected].text}</p></motion.div></div>;
}
