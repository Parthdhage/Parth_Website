import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ChoiceTabs from './ChoiceTabs';
import ProjectArtwork from './ProjectArtwork';

const views = [{ label: 'Overview' }, { label: 'Build' }, { label: 'Results' }];
export default function ProjectStage({ project, quiet }) {
  const [selected, setSelected] = useState(0);
  return <div className={`project-stage stage-${project.id}`}>
    <div className="project-stage-view">
      <AnimatePresence mode="wait" initial={false}><motion.div key={selected} role="tabpanel" id={`stage-${project.id}-panel-${selected}`} aria-labelledby={`stage-${project.id}-tab-${selected}`} tabIndex={0} initial={quiet ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{opacity:0}} transition={{ duration: quiet ? 0 : .28, ease: [.16,1,.3,1] }}>
        {selected === 0 ? <ProjectArtwork project={project} /> : selected === 1 ? <div className="stage-notes"><span className="micro">IMPLEMENTATION NOTES</span>{project.details.map((detail,index) => <p key={index}><span className="note-number">0{index+1}</span>{detail}</p>)}</div> : <div className="stage-results"><span className="micro">{project.id === 'analyst' ? 'TESTING & CURRENT STATUS' : project.id === 'axlemetry' ? 'DOCUMENTED CHECK RESULTS' : 'RESULTS & CURRENT STATUS'}</span>{project.evaluation?.length ? <div className="stage-metrics">{project.evaluation.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span><p>{item.context}</p></div>)}</div> : <strong className="stage-status">{project.status}</strong>}<p>{project.statusDetail}</p></div>}
      </motion.div></AnimatePresence>
    </div>
    <ChoiceTabs items={views} selected={selected} onSelect={index=>{if(index===selected)return;if(!quiet)window.dispatchEvent(new CustomEvent('portfolio:disperse',{detail:project.id}));setSelected(index);}} prefix={`stage-${project.id}`} label={`${project.title} preview`} className="media-strip" />
  </div>;
}
