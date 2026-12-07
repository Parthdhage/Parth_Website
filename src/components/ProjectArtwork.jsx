import { Fragment } from 'react';

export default function ProjectArtwork({ project }) {
  if (project.id === 'ebaja') return <div className={`project-art art-${project.id}`} aria-label={`${project.title} project photograph`}>
    <img src="/assets/varcas-vehicle-v1.webp" alt="Team VARCAS electric all-terrain vehicle" loading="lazy" decoding="async" width="1200" height="800" />
    <div className="shader-illustration vehicle-material" data-shader-project="ebaja" aria-hidden="true"><svg className="pipeline-diagram" viewBox="0 0 200 140" fill="none"><circle cx="100" cy="70" r="44" stroke="currentColor"/><circle cx="100" cy="70" r="28" stroke="currentColor"/><path d="M25 70H175M100 10V130" stroke="currentColor"/></svg></div>
    <div className="photo-caption"><span>{project.category}</span><strong>Team VARCAS / Electrical systems</strong></div>
  </div>;
  return <div className={`project-art art-${project.id}`} aria-label={`${project.title} illustrative workflow`}>
    <div className="art-top"><span>ILLUSTRATIVE WORKFLOW</span></div>
    <div className="art-headline">{project.visual.headline}</div>
    <div className="shader-illustration" data-shader-project={project.id} aria-hidden="true"><svg className="pipeline-diagram" viewBox="0 0 400 180" fill="none" aria-hidden="true"><path d="M25 135C100 135 80 45 155 45S235 135 310 135L375 45" stroke="currentColor" strokeWidth="1.2"/>{project.visual.workflow.map((step,index) => { const x=25+index*(350/(project.visual.workflow.length-1)),y=index%2?45:135;return <g key={step}><circle cx={x} cy={y} r="18" fill="var(--ink)" stroke="currentColor"/><circle cx={x} cy={y} r="3" fill="currentColor"/><text x={x} y={y+(index%2?-29:36)} fill="currentColor" fontSize="9" fontFamily="monospace" textAnchor="middle">{String(index+1).padStart(2,'0')}</text></g>;})}</svg></div>
    <div className="art-workflow" aria-hidden="true">{project.visual.workflow.map((step, index) => <Fragment key={step}>{index > 0 && <span className="workflow-arrow">→</span>}<span style={{ '--step-index': index }}>{step}</span></Fragment>)}</div>
    <p className="art-caption">{project.visual.caption}</p>
  </div>;
}
