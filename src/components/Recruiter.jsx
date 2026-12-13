import { recordResume } from '../analytics';
import data from '../data.json';
import { caseUrl, role, introduction, shortResume, email, linkedIn, flagshipProjects, flagshipOutcomes } from '../portfolio';

export default function Recruiter() {
  return <main className="recruiter-view" id="main">
    <a className="paper-link recruiter-back" href="/">← Full portfolio</a>
    <header>
      <h1>Parth Dhage</h1>
      <p className="hero-role">{role}</p>
      <p>Pune, India · {introduction}</p>
      <div className="project-actions">
        <a className="primary-button" href={shortResume} download onClick={() => recordResume('short', 'recruiter')}>Download one-page résumé</a>
        <a className="subtle-button" href={'mailto:' + email}>{email}</a>
        <a className="subtle-button" href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </header>
    <section><h2>Selected work</h2><ul>
      {flagshipProjects.map(project => <li key={project.id}><a href={caseUrl(project.id)}>{project.title}</a><p>{flagshipOutcomes[project.id]}</p></li>)}
    </ul><a href="/#all-projects">Browse the project archive</a></section>
    <section><h2>Technical skills</h2><dl>
      {data.skills.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(', ')}</dd></div>)}
    </dl></section>
    <section><h2>Experience</h2><ul>
      {data.experience.filter(item => item.id !== 'experience-2').map(item => <li key={item.id}>
        <strong>{item.title} · {item.organization}</strong><p>{item.date} · {item.description}</p>
      </li>)}
    </ul></section>
    <section><h2>Education</h2><p>{data.experience[2].title} · {data.experience[2].organization} · {data.experience[2].date}</p></section>
    <section><h2>Research</h2><p>Collaborative publications on eBAJA powertrain simulation and blockchain-based agricultural trade.</p><a href="/#research">Read the publications</a></section>
  </main>;
}
