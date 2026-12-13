import { recordResume } from '../analytics';
import { useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import data from '../data.json';
import { caseUrl, flagshipProjects, flagshipOutcomes } from '../portfolio';
import { focusDestination } from '../navigation';
import { commands, commandSuggestions, findCommand, suggestCommand } from '../commands';
import ProjectActions from './ProjectActions';
import EvidenceImage from './EvidenceImage';

const tools = [...new Set(data.projects.flatMap(project => project.tags))];

export function FeaturedProject({ project, priority = false, index = 0 }) {
  return <article className="enhance-card featured-card" style={{ '--feature-index': index }}>
    <div className="featured-copy">
      <h3>{project.title}</h3>
      <p>{flagshipOutcomes[project.id]}</p>
      <ul className="featured-technologies" aria-label="Technologies">
        {project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      <ProjectActions project={project} placement="featured"/>
    </div>
    <a className="featured-evidence" href={caseUrl(project.id)} aria-label={project.title + ' case study'} tabIndex={-1}>
      <EvidenceImage id={project.id} compact fallback={project} priority={priority}/>
    </a>
  </article>;
}

export function FeaturedWork() {
  return <div className="featured-work">
    <div className="enhance-cards featured-cards">{flagshipProjects.slice(1).map((project, index) =>
      <FeaturedProject key={project.id} project={project} index={index}/>)}</div>
    <a className="paper-link browse-all" href="#all-projects">Browse project archive</a>
  </div>;
}

export function Toolkit() {
  const [selected, setSelected] = useState(tools[0]);
  const matches = data.projects.filter(project => project.tags.includes(selected));
  return <details id="toolkit" className="enhance-panel disclosure-panel">
    <summary>Find projects by technology</summary>
    <div className="enhance-actions" role="group" aria-label="Technologies">
      {tools.map(tool => {
        return <button key={tool} type="button" className="subtle-button"
          aria-pressed={selected === tool} onClick={() => setSelected(tool)}>{tool}</button>;
      })}
    </div>
    <ul className="toolkit-results" aria-live="polite" aria-label={`${selected} projects`}>{matches.map(project =>
      <li key={project.id}><a href={caseUrl(project.id)}>{project.title} ↗</a></li>)}</ul>
  </details>;
}

export function DeveloperTerminal() {
  const [input, setInput] = useState('');
  const [command, setCommand] = useState('help');
  const history = useRef([]);
  const cursor = useRef(0);
  const field = useRef(null);
  const current = findCommand(command);
  const prefix = input.trim().toLowerCase();
  const suggestions = prefix ? commandSuggestions(prefix).slice(0, 4) : [];

  function execute(value) {
    const next = value.trim().toLowerCase();
    if (!next) return;
    history.current = [...history.current, next].slice(-40);
    cursor.current = history.current.length;
    setCommand(next);
    setInput('');
  }

  function complete(name) {
    setInput(name);
    field.current?.focus();
  }

  function recall(event) {
    if (event.key === 'ArrowRight' && suggestions.length && event.target.selectionStart === input.length) {
      event.preventDefault();
      complete(suggestions[0].name);
    }
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    cursor.current = Math.max(0, Math.min(history.current.length, cursor.current + (event.key === 'ArrowUp' ? -1 : 1)));
    setInput(history.current[cursor.current] || '');
  }

  return <details id="terminal" className="enhance-panel dev-terminal">
    <summary><Terminal size={19} aria-hidden="true"/> Developer terminal</summary>
    <div className="terminal-body">
      <div className="terminal-output" aria-live="polite">
        {command === 'help' && <p>Choose a command or type one. Use ↑ and ↓ to recall it and → to complete a suggestion.</p>}
        {current?.links.map(([label, href]) => <a key={label} href={href} download={current.name === 'resume' || undefined}
          target={href.startsWith('https://') ? '_blank' : undefined} rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}
          onClick={current.name === 'resume' ? () => recordResume('short', 'terminal') : href.startsWith('#') ? () => focusDestination(href) : undefined}>{label} {current.name === 'resume' ? '↓' : '↗'}</a>)}
        {command !== 'help' && command !== 'clear' && !current &&
          <p>Unknown command “{command}”. Try <button type="button" onClick={() => complete(suggestCommand(command))}>{suggestCommand(command)}</button>.</p>}
      </div>
      <form onSubmit={event => { event.preventDefault(); execute(input); }} className="terminal-form">
        <label htmlFor="terminal-input">parth@portfolio $</label>
        <input ref={field} id="terminal-input" aria-label="Terminal command" autoComplete="off" spellCheck={false} onKeyDown={recall}
          value={input} maxLength={80} onChange={event => setInput(event.target.value)}/>
        <button className="subtle-button" type="submit">Run</button>
      </form>
      {!!suggestions.length && <div className="terminal-commands" aria-label="Command suggestions">
        {suggestions.map(({ name }) => <button type="button" key={name} onClick={() => complete(name)}>{name}</button>)}
      </div>}
      <div className="terminal-commands" aria-label="Available commands">{[...commands.map(({ name }) => name), 'help', 'clear'].map(name =>
        <button type="button" key={name} onClick={() => execute(name)}>{name}</button>)}</div>
    </div>
  </details>;
}

export function Achievements() {
  return <details className="enhance-panel disclosure-panel" aria-labelledby="achievements-title">
    <summary id="achievements-title">View credentials</summary>
    <ul className="credential-badges">{data.credentials.map(item => <li key={item.id}>
      <a href={item.href} target="_blank" rel="noreferrer"><span>{item.issuer} · {item.date} · {item.direct ? 'Verify credential' : 'LinkedIn'}</span>{item.title} ↗</a>
    </li>)}</ul>
  </details>;
}
