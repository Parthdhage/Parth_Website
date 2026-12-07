import { Fragment } from 'react';

export default function ProjectArtwork({ project }) {
  if (!project.visual) return <div className={`project-art art-${project.id}`} aria-label={`${project.title} project photograph`}>
    <img src={project.id === 'ebaja' ? '/assets/varcas-vehicle-v1.webp' : '/assets/varcas-team-v1.webp'} alt={project.id === 'ebaja' ? 'Team VARCAS electric all-terrain vehicle' : 'Team VARCAS members with their vehicle'} loading="lazy" decoding="async" width="1200" height="800" />
    <div className="photo-caption"><span>{project.category}</span><strong>{project.id === 'ebaja' ? 'Team VARCAS / Electrical systems' : 'Team VARCAS / Team website'}</strong></div>
  </div>;
  return <div className={`project-art art-${project.id}`} aria-label={`${project.title} illustrative workflow`}>
    <div className="art-top"><span>PROJECT WORKFLOW</span><span aria-hidden="true">↗</span></div>
    <div className="art-headline">{project.visual.headline}</div>
    <div className="art-workflow" aria-hidden="true">{project.visual.workflow.map((step, index) => <Fragment key={step}>{index > 0 && <span className="workflow-arrow">→</span>}<span>{step}</span></Fragment>)}</div>
    <p className="art-caption">{project.visual.caption}</p>
  </div>;
}
