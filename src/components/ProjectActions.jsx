import { recordEvent } from '../analytics';
import { projectActions } from '../portfolio';

export default function ProjectActions({ project, placement = 'index' }) {
  return <div className="project-actions">
    {projectActions(project, placement).map(({ label, href, outbound }, index) =>
      <a key={href} className={index === 0 ? 'primary-button' : 'subtle-button'} href={href}
        target={outbound ? '_blank' : undefined} rel={outbound ? 'noopener noreferrer' : undefined}
        onClick={outbound ? () => recordEvent('project_outbound', { projectId: project.id, destination: outbound }) : undefined}>
        {label}
      </a>
    )}
  </div>;
}
