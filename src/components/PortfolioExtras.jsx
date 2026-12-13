import { recordResume } from '../analytics';
import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import data from '../data.json';
import { caseUrl, flagshipProjects, flagshipOutcomes, profile } from '../portfolio';
import { focusDestination } from '../navigation';
import { commands, commandSuggestions, findCommand, suggestCommand } from '../commands';
import ProjectActions from './ProjectActions';
import EvidenceImage from './EvidenceImage';

const tools = [...new Set(data.projects.flatMap(project => project.tags))];

export function FeaturedWork() {
  return <div className="featured-work">
    <div className="enhance-cards featured-cards">{flagshipProjects.map((project, index) =>
      <article className="enhance-card featured-card" key={project.id} style={{ '--feature-index': index }}>
        <EvidenceImage id={project.id} compact fallback={project}/>
        <div className="featured-copy">
          <h3>{project.title}</h3>
          <p className="section-meta">{project.status}</p>
          <p>{flagshipOutcomes[project.id]}</p>
          <ul className="featured-technologies" aria-label="Technologies">
            {project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <ProjectActions project={project} placement="featured"/>
        </div>
      </article>
    )}</div>
    <a className="paper-link browse-all" href="#all-projects">Browse all {data.projects.length} projects <span aria-hidden="true">↘</span></a>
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

function RecentWork() {
  const [open, setOpen] = useState(false);
  const [commits, setCommits] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!open || commits) return;
    const controller = new AbortController();
    setFailed(false);
    fetch('https://api.github.com/repos/Parthdhage/AI-based-data-analyst/commits?per_page=3', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Unavailable');
        return response.json();
      })
      .then(rows => {
        if (!rows.length) throw new Error('Empty history');
        setCommits(rows.map(({ sha, html_url, commit }) => ({
          sha, url: html_url, date: commit.committer.date.slice(0, 10), title: commit.message.split('\n')[0],
        })));
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [open, commits]);
  return <details className="recent-work" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Latest development updates</summary>
    {commits ? <ul>{commits.map(item => <li key={item.sha}>
      <time dateTime={item.date}>{item.date}</time><a href={item.url}>{item.title} ↗</a>
    </li>)}</ul> : failed
      ? <a href={profile + '/AI-based-data-analyst/commits'}>Read the latest commits on GitHub ↗</a>
      : <p role="status">Loading recent commits…</p>}
  </details>;
}

export function BuildingNow() {
  return <section className="enhance-panel" aria-labelledby="building-title">
    <p className="enhance-label">Currently building</p>
    <h3 id="building-title">AI-Based Data Analyst</h3>
    <p>CSV upload, missing-value profiling and analytical functions are implemented. The repository includes 20 authored tests for API and analysis behavior.</p>
    <p><strong>Next</strong> Validate how the LLM selects analytical functions and handles ambiguous requests.</p>
    <a className="paper-link" href={caseUrl('analyst')}>Read the case study ↗</a>
    <RecentWork/>
  </section>;
}

export function Achievements() {
  return <details className="enhance-panel disclosure-panel" aria-labelledby="achievements-title">
    <summary id="achievements-title">View all six credentials</summary>
    <ul className="credential-badges">{data.credentials.map(item => <li key={item.id}>
      <a href={item.href} target="_blank" rel="noreferrer"><span>{item.issuer} · {item.date} · {item.direct ? 'Verify credential' : 'LinkedIn'}</span>{item.title} ↗</a>
    </li>)}</ul>
  </details>;
}

export function GitHubActivity({ quiet }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => { if (quiet) setPlaying(false); }, [quiet]);
  return <section className="enhance-panel github-activity" aria-labelledby="activity-title">
    <h3 id="activity-title">GitHub activity</h3>
    <a href={profile}><img src={`https://raw.githubusercontent.com/Parthdhage/Parthdhage/main/assets/activity.svg`}
      alt="Public GitHub repositories by primary language, recent updates and contribution streaks" width="760" height="392" loading="lazy" /></a>
    <button type="button" className="subtle-button snake-toggle" aria-expanded={playing}
      onClick={() => setPlaying(value => !value)}>{playing ? 'Stop contribution snake' : 'Play contribution snake'}</button>
    {playing && <img src="https://raw.githubusercontent.com/Parthdhage/Parthdhage/main/assets/contribution-snake.svg"
      alt="Animated snake following Parth’s GitHub contributions"/>}
    <a className="paper-link" href={profile}>View contribution graph and repositories ↗</a>
  </section>;
}
