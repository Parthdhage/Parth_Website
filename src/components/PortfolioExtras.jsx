import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Braces, ChartNoAxesCombined, Code2, Cpu, Database, Play, Terminal } from 'lucide-react';
import data from '../data.json';
import { caseUrl, flagshipIds, profile, shortResume } from '../portfolio';

const roles = ['Python Developer', 'ML Engineer', 'Data Enthusiast'];
const tools = [...new Set(data.projects.flatMap(project => project.tags))];
function toolIcon(tool) {
  if (['XGBoost', 'Scikit-learn', 'TF-IDF', 'Altair'].includes(tool)) return ChartNoAxesCombined;
  if (['SQLite', 'Pandas'].includes(tool)) return Database;
  if (['Embedded C', 'CATIA', 'Proteus', 'Electrical integration'].includes(tool)) return Cpu;
  if (['FastAPI', 'Express', 'Flask'].includes(tool)) return Braces;
  return Code2;
}
const commandLinks = {
  about: [['About Parth', '#about']],
  projects: flagshipIds.map(id => [data.projects.find(project => project.id === id).title, caseUrl(id)]),
  skills: [['Explore the toolkit', '#toolkit']],
  contact: [['Email Parth', 'mailto:dhage.parth82@gmail.com'], ['Contact section', '#contact']],
  resume: [['Download résumé', shortResume]],
  demo: [['Try the emotion classifier', '/projects/emotion#try-it']],
  github: [['GitHub profile', profile]],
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

function Preview({ project, quiet }) {
  const [opened, setOpened] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [opened]);
  useEffect(() => { if (quiet) ref.current?.pause(); }, [quiet]);
  const poster = `/assets/${project.id}-preview.webp`;
  if (opened) return <video ref={ref} className="feature-media" aria-label={project.title + ' preview'}
    src={`/assets/${project.id}-preview.mp4`} controls autoPlay playsInline muted poster={poster}/>;
  return <button className="feature-play" type="button" aria-label={'Play ' + project.title + ' preview'}
    onClick={() => setOpened(true)}>
    <img className="feature-media" src={poster} alt="" loading="lazy" width="960" height="600"/>
    <span><Play size={19} fill="currentColor" aria-hidden="true"/></span>
  </button>;
}

export function FeaturedWork({ quiet }) {
  return <div className="featured-work" aria-labelledby="featured-title">
    <h3 id="featured-title" className="enhance-label">Featured projects</h3>
    <div className="enhance-cards">{flagshipIds.map(id => {
      const project = data.projects.find(item => item.id === id);
      return <article className="enhance-card" key={id}>
        <Preview project={project} quiet={quiet}/>
        <span className="enhance-label">{project.category}</span>
        <h4><strong>{project.title}</strong></h4>
        <span>{project.description}</span>
        <a className="feature-link" href={caseUrl(id)}>Read case study <ArrowUpRight size={17} aria-hidden="true"/></a>
      </article>;
    })}</div>
  </div>;
}

export function Toolkit() {
  const [selected, setSelected] = useState(tools[0]);
  const matches = data.projects.filter(project => project.tags.includes(selected));
  return <div id="toolkit" className="enhance-panel">
    <h3>Find projects by technology</h3>
    <div className="enhance-actions" role="group" aria-label="Technologies">
      {tools.map(tool => {
        const Icon = toolIcon(tool);
        return <button key={tool} type="button" className="subtle-button"
          aria-pressed={selected === tool} onClick={() => setSelected(tool)}><Icon size={16} aria-hidden="true"/>{tool}</button>;
      })}
    </div>
    <ul className="toolkit-results" aria-live="polite" aria-label={`${selected} projects`}>{matches.map(project =>
      <li key={project.id}><a href={caseUrl(project.id)}>{project.title} ↗</a></li>)}</ul>
  </div>;
}

export function DeveloperTerminal() {
  const [input, setInput] = useState('');
  const [command, setCommand] = useState('help');
  const history = useRef([]);
  const cursor = useRef(0);
  function execute(value) {
    const next = value.trim().toLowerCase();
    if (!next) return;
    history.current = [...history.current, next].slice(-40);
    cursor.current = history.current.length;
    setCommand(next);
    setInput('');
  }
  function recall(event) {
    if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    cursor.current = Math.max(0, Math.min(history.current.length, cursor.current + (event.key === 'ArrowUp' ? -1 : 1)));
    setInput(history.current[cursor.current] || '');
  }
  function run(event) {
    event.preventDefault();
    execute(input);
  }
  return <details id="terminal" className="enhance-panel dev-terminal">
    <summary><Terminal size={19} aria-hidden="true"/> Developer terminal</summary>
    <div className="terminal-body">
      <div className="terminal-output" aria-live="polite">
        {command === 'help' && <p>Enter a command or choose one below. Use ↑ and ↓ to recall previous commands.</p>}
        {command === 'about' && <p>I’m Parth, a Computer Engineering graduate in Pune. I build Python applications, ML models and data tools.</p>}
        {command === 'skills' && <p>{tools.join(' · ')}</p>}
        {Object.hasOwn(commandLinks, command) && commandLinks[command].map(([label, href]) =>
          <a key={label} href={href} download={command==='resume'?'Parth_Dhage_Resume.pdf':undefined}>{label} {command==='resume'?'↓':'↗'}</a>)}
        {command && command !== 'help' && command !== 'clear' && !Object.hasOwn(commandLinks, command) &&
          <p>Unknown command. Type help to see the list.</p>}
      </div>
      <form onSubmit={run} className="terminal-form">
        <label htmlFor="terminal-input">parth@portfolio $</label>
        <input id="terminal-input" aria-label="Terminal command" autoComplete="off" spellCheck={false} onKeyDown={recall}
          value={input} maxLength={80} onChange={event => setInput(event.target.value)} />
        <button className="subtle-button" type="submit">Run</button>
      </form>
      <div className="terminal-commands">{[...Object.keys(commandLinks), 'help', 'clear'].map(name =>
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
  return <section className="enhance-panel" aria-labelledby="achievements-title">
    <h3 id="achievements-title">Achievements & credentials</h3>
    <div className="enhance-cards achievements">
      <figure className="enhance-card">
        <img src="/assets/varcas-workshop.jpg" alt="Students working on a prototype frame in the workshop" width="1200" height="900" loading="lazy" decoding="async" />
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
