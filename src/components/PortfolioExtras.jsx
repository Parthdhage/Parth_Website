import { useEffect, useState } from 'react';
import { ArrowUpRight, Braces, ChartNoAxesCombined, Code2, Cpu, Database, Terminal } from 'lucide-react';
import data from '../data.json';
import { caseUrl, flagshipIds, profile, shortResume } from '../portfolio';

const roles = ['Python Developer', 'ML Engineer', 'Data Enthusiast'];
const tools = [
  ['Python', Code2], ['XGBoost', ChartNoAxesCombined], ['FastAPI', Braces],
  ['Pandas', Database], ['Streamlit', ChartNoAxesCombined], ['React', Code2],
  ['SQLite', Database], ['Embedded C', Cpu],
];
const commandLinks = {
  about: [['About Parth', '#about']],
  projects: flagshipIds.map(id => [data.projects.find(project => project.id === id).title, caseUrl(id)]),
  skills: [['Explore the toolkit', '#toolkit']],
  contact: [['Email Parth', 'mailto:dhage.parth82@gmail.com'], ['Contact section', '#contact']],
  resume: [['One-page résumé', shortResume]],
};

export function TypingIntro({ quiet }) {
  const [role, setRole] = useState(0);
  const [letters, setLetters] = useState(roles[0].length);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    if (quiet) return;
    const length = roles[role].length;
    const delay = deleting ? 32 : letters === length ? 1900 : 60;
    const timer = setTimeout(() => {
      if (!deleting && letters === length) setDeleting(true);
      else if (deleting && letters === 0) {
        setRole(index => (index + 1) % roles.length);
        setDeleting(false);
      } else setLetters(count => count + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [role, letters, deleting, quiet]);

  return <p className="typing-intro">
    <span className="sr-only">Python Developer, ML Engineer and Data Enthusiast</span>
    <span aria-hidden="true">{quiet ? roles[0] : roles[role].slice(0, letters)}<span className="typing-cursor">▍</span></span>
  </p>;
}

export function FeaturedWork() {
  return <div className="featured-work" aria-labelledby="featured-title">
    <h3 id="featured-title" className="enhance-label">Featured projects</h3>
    <div className="enhance-cards">{flagshipIds.map(id => {
      const project = data.projects.find(item => item.id === id);
      return <a className="enhance-card" key={id} href={caseUrl(id)}>
        <span className="enhance-label">{project.category}</span>
        <strong>{project.title} <ArrowUpRight size={17} aria-hidden="true"/></strong>
        <span>{project.description}</span>
      </a>;
    })}</div>
  </div>;
}

export function Toolkit() {
  const [selected, setSelected] = useState(tools[0][0]);
  const matches = data.projects.filter(project => project.tags.includes(selected));
  return <div id="toolkit" className="enhance-panel">
    <h3>Find projects by technology</h3>
    <div className="enhance-actions" role="group" aria-label="Technologies">
      {tools.map(([tool, Icon]) => <button key={tool} type="button" className="subtle-button"
        aria-pressed={selected === tool} onClick={() => setSelected(tool)}><Icon size={16} aria-hidden="true"/>{tool}</button>)}
    </div>
    <ul className="toolkit-results" aria-label={`${selected} projects`}>{matches.map(project =>
      <li key={project.id}><a href={caseUrl(project.id)}>{project.title} ↗</a></li>)}</ul>
  </div>;
}

export function DeveloperTerminal() {
  const [input, setInput] = useState('');
  const [command, setCommand] = useState('help');
  function run(event) {
    event.preventDefault();
    setCommand(input.trim().toLowerCase());
    setInput('');
  }
  return <details className="enhance-panel dev-terminal">
    <summary><Terminal size={19} aria-hidden="true"/> Developer terminal</summary>
    <div className="terminal-body">
      <div className="terminal-output" aria-live="polite">
        {command === 'help' && <p>Commands: about, projects, skills, contact, resume, clear</p>}
        {Object.hasOwn(commandLinks, command) && commandLinks[command].map(([label, href]) =>
          <a key={label} href={href}>{label} ↗</a>)}
        {command && command !== 'help' && command !== 'clear' && !Object.hasOwn(commandLinks, command) &&
          <p>Unknown command. Type help to see the list.</p>}
      </div>
      <form onSubmit={run} className="terminal-form">
        <label htmlFor="terminal-input">parth@portfolio $</label>
        <input id="terminal-input" aria-label="Terminal command" autoComplete="off" spellCheck={false}
          value={input} maxLength={80} onChange={event => setInput(event.target.value)} />
        <button className="subtle-button" type="submit">Run</button>
      </form>
    </div>
  </details>;
}

export function BuildingNow() {
  return <section className="enhance-panel" aria-labelledby="building-title">
    <p className="enhance-label">Currently building</p>
    <h3 id="building-title">AI-Based Data Analyst</h3>
    <p>CSV upload, missing-value profiling and analytical functions are implemented. The repository includes 20 authored tests for API and analysis behavior.</p>
    <p><strong>Next</strong> Validate how the LLM selects analytical functions and handles ambiguous requests.</p>
    <a className="paper-link" href={caseUrl('analyst')}>Read the case study ↗</a>
  </section>;
}

export function Achievements() {
  return <section className="enhance-panel" aria-labelledby="achievements-title">
    <h3 id="achievements-title">Achievements & credentials</h3>
    <div className="enhance-cards achievements">
      <figure className="enhance-card">
        <img src="/assets/varcas-workshop.jpg" alt="Students working on a prototype frame in the workshop" loading="lazy" />
        <figcaption><strong>Team VARCAS</strong><p>Electrical integration and validation for the eBAJA vehicle, 2025–2026.</p></figcaption>
      </figure>
      <div className="enhance-card"><strong>Avishkar Zonal Level Competition</strong><p>Represented my college at the research and innovation event.</p></div>
      <div className="enhance-card"><strong>Software Development Internship</strong><p>Built and tested web components and APIs during the AICTE and EY Global Delivery Services program, Jan–Feb 2025.</p></div>
    </div>
    <ul className="credential-badges">{data.credentials.map(item => <li key={item.id}>
      <a href={item.href} target="_blank" rel="noreferrer"><span>{item.issuer} · {item.date}</span>{item.title} ↗</a>
    </li>)}</ul>
  </section>;
}

export function GitHubActivity() {
  return <section className="enhance-panel github-activity" aria-labelledby="activity-title">
    <h3 id="activity-title">GitHub activity</h3>
    <a href={profile}><img src={`https://raw.githubusercontent.com/Parthdhage/Parthdhage/main/assets/activity.svg`}
      alt="Public GitHub repositories by primary language, recent updates and contribution streaks" loading="lazy" /></a>
    <a className="paper-link" href={profile}>View contribution graph and repositories ↗</a>
  </section>;
}
