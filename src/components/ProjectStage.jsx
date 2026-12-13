import { lazy, memo, Suspense, useRef, useState, useSyncExternalStore } from 'react';
import { projectMedia } from '../projectMedia';
import EvidenceImage from './EvidenceImage';
import ProjectActions from './ProjectActions';

const ProjectArtwork = lazy(() => import('./ProjectArtwork'));
const layout = '(max-width: 850px)';
function subscribe(callback) {
  const query = matchMedia(layout);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function ProjectStage({ projects, all, selection, onSelect, quiet, onOpen }) {
  const mobile = useSyncExternalStore(subscribe, () => matchMedia(layout).matches, () => false);
  const list = useRef(null);
  const [illustrated, setIllustrated] = useState(null);
  const project = projects.find(item => item.id === selection) || (!mobile ? projects[0] : null);
  if (!projects.length) return <p>No projects match this filter.</p>;

  function preview() {
    return <article key={project.id} id={'preview-' + project.id} className="project-preview" aria-labelledby="preview-title" data-project={project.id}>
      <div className="preview-heading"><h3 id="preview-title">{project.title}</h3><span>{project.status}</span></div>
      <p className="preview-summary">{project.summary}</p>
      <ProjectActions project={project}/>
      <button type="button" className="paper-link" onClick={event => onOpen(project, event.currentTarget)}>Quick overview</button>
      {projectMedia[project.id] && <EvidenceImage id={project.id} compact/>}
      <details className="preview-illustration" onToggle={event => setIllustrated(event.currentTarget.open ? project.id : null)}>
        <summary>Project illustration</summary>
        {illustrated === project.id && <Suspense fallback={<p role="status">Loading illustration…</p>}><ProjectArtwork project={project} quiet={quiet}/></Suspense>}
      </details>
    </article>;
  }

  function move(event, index) {
    const { key } = event;
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    const next = key === 'Home' ? 0 : key === 'End' ? projects.length - 1
      : (index + (key === 'ArrowDown' ? 1 : -1) + projects.length) % projects.length;
    list.current.querySelectorAll('.project-row')[next].focus();
  }

  return <div className="project-browser portfolio-browser">
    <div className="project-index" ref={list} role="group" aria-label="Choose a project">
      {projects.map((item, index) => {
        const expanded = item === project;
        return <div className="project-index-item" key={item.id}>
          <button type="button" className="project-row" aria-expanded={expanded}
            aria-controls={expanded ? 'preview-' + item.id : undefined}
            onClick={event => {
              setIllustrated(null);
              onSelect(mobile && expanded ? null : item.id);
              if (mobile && !expanded) {
                const row = event.currentTarget;
                requestAnimationFrame(() => {
                  if (row.getBoundingClientRect().bottom > innerHeight - 95) row.scrollIntoView({ block: 'center', behavior: 'instant' });
                });
              }
            }} onKeyDown={event => move(event, index)}>
            <span className="index-number" aria-hidden="true">{String(all.indexOf(item) + 1).padStart(2, '0')}</span>
            <span>{item.title}<small>{item.indexLabel}</small></span>
            <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>
          {mobile && expanded && preview()}
        </div>;
      })}
    </div>
    {!mobile && project && preview()}
  </div>;
}

export default memo(ProjectStage);
