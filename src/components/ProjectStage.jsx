import { useRef, useState } from 'react';
import ProjectArtwork from './ProjectArtwork';
import { caseUrl } from '../portfolio';

export default function ProjectStage({ projects, all, quiet, onOpen }) {
  const [choice, choose] = useState(null);
  const panel = useRef(null);
  const list = useRef(null);
  const project = projects.find(item => item.id === choice) || projects[0];
  if (!project) return null;

  function select(id) {
    choose(id);
    if (matchMedia('(max-width: 850px)').matches) {
      requestAnimationFrame(() => {
        panel.current?.focus({ preventScroll: true });
        panel.current?.scrollIntoView({ block: 'start' });
      });
    }
  }

  return <div className="project-browser">
    <div className="project-index" ref={list} role="group" aria-label="Choose a project">
      {projects.map(item => <button key={item.id} type="button" aria-pressed={item === project}
        aria-controls="project-preview" onClick={() => select(item.id)}>
        <span className="index-number">{String(all.indexOf(item)+1).padStart(2,'0')}</span>
        <span>{item.title}<small>{item.indexLabel}</small></span>
        <span aria-hidden="true">{item === project ? '↘' : '↗'}</span>
      </button>)}
    </div>
    <article key={project.id} id="project-preview" ref={panel} tabIndex={-1} aria-labelledby="preview-title" data-project={project.id}>
      <div className="preview-heading"><h3 id="preview-title">{project.title}</h3><span>{project.status}</span></div>
      <ProjectArtwork key={project.id} project={project} quiet={quiet}/>
      <p className="preview-summary">{project.summary}</p>
      <p className="preview-tools">{project.tags.join('  /  ')}</p>
      <div className="preview-actions">
        <button type="button" className="paper-link" onClick={e=>onOpen(project,e.currentTarget)}>Quick overview ↗</button>
        <a className="paper-link" href={caseUrl(project.id)}>Read case study ↗</a>
        {project.live && <a className="paper-link" href={project.live} target="_blank" rel="noopener noreferrer">{project.id==='axlemetry'?'Try Axlemetry live':'Visit website'} ↗</a>}
        <button type="button" className="back-index" onClick={()=>{
          list.current.querySelector('[aria-pressed=true]').focus({preventScroll:true});
          list.current.scrollIntoView({block:'start'});
        }}>Project index ↑</button>
      </div>
    </article>
  </div>;
}
